<?php

// routes/web.php
use App\Http\Controllers\FuelController;

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', [FuelController::class, 'index']);
    Route::post('/fuel', [FuelController::class, 'store']);
    Route::delete('/fuel/{id}', [FuelController::class, 'destroy']);
});
