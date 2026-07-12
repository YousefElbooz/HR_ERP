<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['name_en', 'name_ar', 'is_active', 'inactive_reason'])]
class RequestTypeGroup extends Model
{
    use HasUuids;

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function requestTypes(): HasMany
    {
        return $this->hasMany(RequestType::class, 'group_id');
    }
}
