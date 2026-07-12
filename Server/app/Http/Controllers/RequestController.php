<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\EmployeeRequest;
use App\Models\ReportLine;
use App\Models\RequestActionHistory;
use Illuminate\Support\Facades\DB;

class RequestController extends Controller
{
    public function index(Request $request)
    {
        $employee = $request->user()->employee;
        if (!$employee) {
            return response()->json(['message' => 'Not an employee'], 403);
        }

        $requests = EmployeeRequest::with(['requestType', 'employee.user'])
            ->where('employee_id', $employee->id)
            ->get();

        return response()->json($requests);
    }

    public function submit(Request $request)
    {
        $request->validate([
            'request_type_id' => 'required|uuid|exists:request_types,id',
            'description' => 'nullable|string',
            'reason' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'start_time' => 'nullable|date_format:H:i',
            'end_time' => 'nullable|date_format:H:i',
            'number_of_days' => 'nullable|numeric|min:0',
            'back_to_work_date' => 'nullable|date',
        ]);

        $employee = $request->user()->employee;

        if (!$employee) {
            return response()->json(['message' => 'User is not an employee'], 403);
        }

        return DB::transaction(function () use ($request, $employee) {
            $employeeRequest = EmployeeRequest::create([
                'employee_id' => $employee->id,
                'request_type_id' => $request->request_type_id,
                'status' => 'pending',
                'description' => $request->description,
                'reason' => $request->reason,
                'start_date' => $request->start_date,
                'end_date' => $request->end_date,
                'start_time' => $request->start_time,
                'end_time' => $request->end_time,
                'number_of_days' => $request->number_of_days,
                'back_to_work_date' => $request->back_to_work_date,
            ]);

            RequestActionHistory::create([
                'request_id' => $employeeRequest->id,
                'performer_id' => $request->user()->id,
                'action_type' => 'submit',
                'new_status' => 'pending',
                'comment' => 'Request submitted'
            ]);

            return response()->json($employeeRequest->load('requestType'), 201);
        });
    }

    public function approve(Request $request, $id)
    {
        $employeeRequest = EmployeeRequest::findOrFail($id);
        $user = $request->user();

        // In a real MVP, we'd check ReportLineStep here to see if $user is the current approver.
        // For simplicity of this MVP, we just mark it approved and log it.
        $employeeRequest->status = 'approved';
        $employeeRequest->save();

        RequestActionHistory::create([
            'request_id' => $employeeRequest->id,
            'performer_id' => $user->id,
            'action_type' => 'Approve',
            'new_status' => 'approved',
            'comment' => $request->comment ?? 'Approved via MVP',
        ]);

        return response()->json(['message' => 'Request approved', 'request' => $employeeRequest]);
    }
}
