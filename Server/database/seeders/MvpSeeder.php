<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Company;
use App\Models\Department;
use App\Models\Employee;
use App\Models\RequestType;
use App\Models\ReportLine;
use App\Models\ReportLineStep;

class MvpSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Create a Company
        $company = Company::create([
            'name_en' => 'Acme Corp',
        ]);

        // 2. Create Departments
        $engineering = Department::create([
            'company_id' => $company->id,
            'name_en' => 'Engineering',
        ]);

        $hr = Department::create([
            'company_id' => $company->id,
            'name_en' => 'Human Resources',
        ]);

        // 3. Create Users
        $adminUser = User::create([
            'name' => 'Admin Boss',
            'email' => 'admin@acme.com',
            'password' => Hash::make('password'),
            'role' => 'admin'
        ]);

        $employeeUser = User::create([
            'name' => 'Jane Developer',
            'email' => 'jane@acme.com',
            'password' => Hash::make('password'),
            'role' => 'employee'
        ]);

        // 4. Create Employees
        $adminEmployee = Employee::create([
            'user_id' => $adminUser->id,
            'company_id' => $company->id,
            'department_id' => $engineering->id,
        ]);

        $regularEmployee = Employee::create([
            'user_id' => $employeeUser->id,
            'company_id' => $company->id,
            'department_id' => $engineering->id,
            'direct_manager_id' => $adminEmployee->id,
        ]);

        // 5. Create Request Type
        $vacationRequest = RequestType::create([
            'name_en' => 'Vacation Request',
        ]);

        // 6. Create Report Line for Engineering -> Vacation Request
        $reportLine = ReportLine::create([
            'department_id' => $engineering->id,
            'request_type_id' => $vacationRequest->id,
            'active_direct_manager' => true,
        ]);

        // 7. Add step: Admin approves it
        ReportLineStep::create([
            'report_line_id' => $reportLine->id,
            'approver_user_id' => $adminUser->id,
            'step_order' => 1,
        ]);
    }
}
