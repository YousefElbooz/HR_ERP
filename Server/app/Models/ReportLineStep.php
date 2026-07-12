<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['report_line_id', 'approver_user_id', 'step_order'])]
class ReportLineStep extends Model
{
    use HasUuids;

    public function reportLine(): BelongsTo
    {
        return $this->belongsTo(ReportLine::class);
    }

    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approver_user_id');
    }
}
