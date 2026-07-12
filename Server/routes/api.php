<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\RequestController;
use App\Http\Controllers\RequestTypeController;
use App\Http\Controllers\RequestTypeGroupController;

Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/register', [AuthController::class, 'register']);
Route::get('/companies', [AuthController::class, 'getCompanies']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);
    Route::get('/requests', [RequestController::class, 'index']);
    Route::post('/requests', [RequestController::class, 'submit']);
    Route::post('/requests/{id}/approve', [RequestController::class, 'approve']);
    Route::apiResource('request-type-groups', RequestTypeGroupController::class);
    Route::apiResource('admin-request-types', RequestTypeController::class); // full admin CRUD
    Route::get('/request-types', [RequestTypeController::class, 'index']); // For employees to read
});
