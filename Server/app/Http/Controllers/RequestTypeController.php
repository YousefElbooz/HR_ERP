<?php

namespace App\Http\Controllers;

use App\Models\RequestType;
use Illuminate\Http\Request;

class RequestTypeController extends Controller
{
    public function index()
    {
        $types = RequestType::with(['group', 'responsibleDepartment', 'visibleDepartments'])->get();
        return response()->json($types);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name_en' => 'required|string|max:255',
            'name_ar' => 'nullable|string|max:255',
            'code' => 'nullable|string|unique:request_types,code',
            'group_id' => 'nullable|uuid|exists:request_type_groups,id',
            'sla_hours' => 'nullable|integer|min:1',
            'balance_mode' => 'required|in:none,fixed,policy',
            'balance' => 'required_if:balance_mode,fixed|numeric|nullable',
            'unit_type' => 'required_if:balance_mode,fixed|in:day,hour|nullable',
            'resets_every' => 'required_if:balance_mode,fixed|in:month,year,never|nullable',
            'responsible_department_id' => 'nullable|uuid|exists:departments,id',
            'visible_departments' => 'nullable|array',
            'visible_departments.*' => 'uuid|exists:departments,id',
            'effect_type' => 'required|in:none,vacation,permission,work_from_home,leave_salary_deduction,over_time',
            'wage_ratio' => 'nullable|integer|min:0|max:100',
            'is_active' => 'boolean',
            'is_returnable' => 'boolean',
            'required_fields' => 'nullable|array',
        ]);

        $type = RequestType::create($validated);

        if ($request->has('visible_departments')) {
            $type->visibleDepartments()->sync($request->visible_departments);
        }

        return response()->json($type->load(['group', 'visibleDepartments']), 201);
    }

    public function update(Request $request, $id)
    {
        $type = RequestType::findOrFail($id);

        $validated = $request->validate([
            'name_en' => 'required|string|max:255',
            'name_ar' => 'nullable|string|max:255',
            'code' => 'nullable|string|unique:request_types,code,' . $type->id,
            'group_id' => 'nullable|uuid|exists:request_type_groups,id',
            'sla_hours' => 'nullable|integer|min:1',
            'balance_mode' => 'required|in:none,fixed,policy',
            'balance' => 'required_if:balance_mode,fixed|numeric|nullable',
            'unit_type' => 'required_if:balance_mode,fixed|in:day,hour|nullable',
            'resets_every' => 'required_if:balance_mode,fixed|in:month,year,never|nullable',
            'responsible_department_id' => 'nullable|uuid|exists:departments,id',
            'visible_departments' => 'nullable|array',
            'visible_departments.*' => 'uuid|exists:departments,id',
            'effect_type' => 'required|in:none,vacation,permission,work_from_home,leave_salary_deduction,over_time',
            'wage_ratio' => 'nullable|integer|min:0|max:100',
            'is_active' => 'boolean',
            'is_returnable' => 'boolean',
            'required_fields' => 'nullable|array',
        ]);

        $type->update($validated);

        if ($request->has('visible_departments')) {
            $type->visibleDepartments()->sync($request->visible_departments);
        }

        return response()->json($type->load(['group', 'visibleDepartments']));
    }

    public function destroy($id)
    {
        $type = RequestType::findOrFail($id);
        $type->delete();
        return response()->json(['message' => 'Deleted successfully']);
    }
}
