<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('companies', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name_en');
            $table->string('name_ar')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('departments', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('company_id')->constrained('companies')->onDelete('cascade');
            $table->string('name_en');
            $table->string('name_ar')->nullable();
            $table->timestamps();
        });

        Schema::create('employees', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignUuid('company_id')->constrained('companies')->onDelete('cascade');
            $table->foreignUuid('department_id')->nullable()->constrained('departments')->onDelete('set null');
            $table->foreignUuid('direct_manager_id')->nullable()->constrained('employees')->onDelete('set null');
            $table->timestamps();
        });

        Schema::create('request_type_groups', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name_en');
            $table->string('name_ar')->nullable();
            $table->boolean('is_active')->default(true);
            $table->string('inactive_reason')->nullable();
            $table->timestamps();
        });

        Schema::create('request_types', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('group_id')->nullable()->constrained('request_type_groups')->onDelete('set null');
            $table->string('name_en');
            $table->string('name_ar')->nullable();
            $table->string('code')->unique()->nullable();
            $table->integer('sla_hours')->default(24);
            $table->string('balance_mode')->default('none'); // none, fixed, policy
            $table->decimal('balance', 8, 2)->nullable();
            $table->string('unit_type')->nullable(); // day, hour
            $table->string('resets_every')->nullable(); // month, year, never
            $table->foreignUuid('responsible_department_id')->nullable()->constrained('departments')->onDelete('set null');
            $table->string('effect_type')->default('none'); // vacation, permission, work_from_home, leave_salary_deduction, over_time
            $table->integer('wage_ratio')->nullable(); // 0 to 100
            $table->boolean('is_active')->default(true);
            $table->boolean('is_returnable')->default(false);
            $table->json('required_fields')->nullable(); // JSON array of required fields (e.g. ["start_date", "reason", "number_of_days"])
            $table->timestamps();
        });

        Schema::create('request_type_departments', function (Blueprint $table) {
            $table->foreignUuid('request_type_id')->constrained('request_types')->onDelete('cascade');
            $table->foreignUuid('department_id')->constrained('departments')->onDelete('cascade');
            $table->primary(['request_type_id', 'department_id']);
        });

        Schema::create('report_lines', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('department_id')->constrained('departments')->onDelete('cascade');
            $table->foreignUuid('request_type_id')->constrained('request_types')->onDelete('cascade');
            $table->boolean('active_direct_manager')->default(false);
            $table->timestamps();
        });

        Schema::create('report_line_steps', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('report_line_id')->constrained('report_lines')->onDelete('cascade');
            $table->foreignUuid('approver_user_id')->constrained('users')->onDelete('cascade');
            $table->integer('step_order');
            $table->timestamps();
        });

        Schema::create('employee_requests', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('employee_id')->constrained('employees')->onDelete('cascade');
            $table->foreignUuid('request_type_id')->constrained('request_types')->onDelete('cascade');
            $table->string('status')->default('pending');
            $table->text('description')->nullable();
            $table->text('reason')->nullable();
            $table->date('start_date')->nullable();
            $table->date('end_date')->nullable();
            $table->time('start_time')->nullable();
            $table->time('end_time')->nullable();
            $table->decimal('number_of_days', 8, 2)->nullable();
            $table->date('back_to_work_date')->nullable();
            $table->timestamps();
        });

        Schema::create('request_action_histories', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('request_id')->constrained('employee_requests')->onDelete('cascade');
            $table->foreignUuid('performer_id')->constrained('users')->onDelete('cascade');
            $table->string('action_type');
            $table->string('new_status');
            $table->text('comment')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('request_action_histories');
        Schema::dropIfExists('employee_requests');
        Schema::dropIfExists('report_line_steps');
        Schema::dropIfExists('report_lines');
        Schema::dropIfExists('request_type_departments');
        Schema::dropIfExists('request_types');
        Schema::dropIfExists('request_type_groups');
        Schema::dropIfExists('employees');
        Schema::dropIfExists('departments');
        Schema::dropIfExists('companies');
    }
};
