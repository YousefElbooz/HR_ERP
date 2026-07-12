<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use App\Models\Company;
use App\Models\Employee;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:6',
            'role' => 'required|in:company_admin,hr_manager,employee,performer',
            'company_name' => 'required_if:role,company_admin|string',
            'company_id' => 'required_unless:role,company_admin|uuid|exists:companies,id',
        ]);

        return DB::transaction(function () use ($request) {
            $companyId = null;

            if ($request->role === 'company_admin') {
                $company = Company::create(['name_en' => $request->company_name]);
                $companyId = $company->id;
            } else {
                $companyId = $request->company_id;
            }

            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => $request->role,
                'is_active' => true,
            ]);

            Employee::create([
                'user_id' => $user->id,
                'company_id' => $companyId,
            ]);

            $token = $user->createToken('auth_token')->plainTextToken;

            return response()->json([
                'access_token' => $token,
                'token_type' => 'Bearer',
                'user' => $user->load('employee.department', 'employee.company')
            ]);
        });
    }

    public function getCompanies()
    {
        return response()->json(Company::where('is_active', true)->get());
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user->load('employee.department', 'employee.company')
        ]);
    }

    public function user(Request $request)
    {
        return response()->json($request->user()->load('employee.department', 'employee.company'));
    }
}
