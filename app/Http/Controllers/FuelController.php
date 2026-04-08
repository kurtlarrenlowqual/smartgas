<?php

// app/Http/Controllers/FuelController.php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\FuelEntry;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class FuelController extends Controller
{
    // Fetch all entries for authenticated user
    public function index()
    {
        $fuelEntries = FuelEntry::where('user_id', Auth::id())->get();
        return Inertia::render('Dashboard', ['fuelEntries' => $fuelEntries]);
    }

    // Store a new fuel entry
    public function store(Request $request)
    {
        $request->validate([
            'station_name' => 'required|string|max:255',
            'fuel_type' => 'required|in:Diesel,Unleaded,Premium',
            'price_per_liter' => 'required|numeric|min:0.01',
        ]);

        FuelEntry::create([
            'user_id' => Auth::id(),
            'station_name' => $request->station_name,
            'fuel_type' => $request->fuel_type,
            'price_per_liter' => $request->price_per_liter,
        ]);

        return redirect()->back()->with('success', 'Fuel entry added!');
    }

    // Optional: Delete entry
    public function destroy($id)
    {
        FuelEntry::findOrFail($id)->delete();
        return redirect()->back()->with('success', 'Fuel entry deleted!');
    }
}
