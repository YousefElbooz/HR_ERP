<?php

namespace App\Http\Controllers;

use App\Models\RequestTypeGroup;
use Illuminate\Http\Request;

class RequestTypeGroupController extends Controller
{
    public function index()
    {
        $groups = RequestTypeGroup::withCount('requestTypes')->get();
        return response()->json($groups);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name_en' => 'required|string|max:150',
            'name_ar' => 'required|string|max:150',
            'is_active' => 'boolean',
        ]);

        $group = RequestTypeGroup::create($request->all());

        return response()->json($group, 201);
    }

    public function update(Request $request, $id)
    {
        $group = RequestTypeGroup::findOrFail($id);

        $request->validate([
            'name_en' => 'required|string|max:150',
            'name_ar' => 'required|string|max:150',
            'is_active' => 'boolean',
            'inactive_reason' => 'required_if:is_active,false|string|nullable'
        ]);

        // Block deactivation if request types are linked
        if ($request->has('is_active') && !$request->is_active && $group->requestTypes()->exists()) {
            return response()->json(['message' => 'Cannot deactivate group with linked request types'], 400);
        }

        $group->update($request->all());

        return response()->json($group);
    }

    public function destroy($id)
    {
        $group = RequestTypeGroup::findOrFail($id);

        if ($group->requestTypes()->exists()) {
            return response()->json(['message' => 'Cannot delete group with linked request types'], 400);
        }

        $group->delete();

        return response()->json(['message' => 'Deleted successfully']);
    }
}
