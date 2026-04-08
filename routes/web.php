<?php

use Illuminate\Support\Facades\Route;

// Redirect root to frontend
Route::get('/', function () {
    return response()->json(['message' => 'Smart Gas API is running']);
});
