<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['name_en', 'name_ar', 'is_active'])]
class Company extends Model
{
    use HasUuids;

    public function departments(): HasMany
    {
        return $this->hasMany(Department::class);
    }
}
