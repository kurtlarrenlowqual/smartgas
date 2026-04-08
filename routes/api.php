<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\FuelController;

// API routes for fuel entries - public for now
Route::get('/fuel-entries', [FuelController::class, 'index']);
Route::post('/fuel-entries', [FuelController::class, 'store']);
Route::delete('/fuel-entries/{id}', [FuelController::class, 'destroy']);
