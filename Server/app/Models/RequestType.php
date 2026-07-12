<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable([
    'group_id',
    'name_en', 
    'name_ar',
    'code',
    'sla_hours',
    'balance_mode',
    'balance',
    'unit_type',
    'resets_every',
    'responsible_department_id',
    'effect_type',
    'wage_ratio',
    'is_active',
    'is_returnable',
    'required_fields'
])]
class RequestType extends Model
{
    use HasUuids;

    protected $casts = [
        'is_active' => 'boolean',
        'is_returnable' => 'boolean',
        'required_fields' => 'array',
        'balance' => 'decimal:2',
    ];

    public function group(): BelongsTo
    {
        return $this->belongsTo(RequestTypeGroup::class, 'group_id');
    }

    public function responsibleDepartment(): BelongsTo
    {
        return $this->belongsTo(Department::class, 'responsible_department_id');
    }

    public function visibleDepartments(): BelongsToMany
    {
        return $this->belongsToMany(Department::class, 'request_type_departments', 'request_type_id', 'department_id');
    }
}
