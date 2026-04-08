<?php

namespace App\Http\Controllers;

use App\Models\FuelEntry;
use Illuminate\Http\Request;

class FuelController extends Controller
{
    public function index()
    {
        return FuelEntry::all();
    }

    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'amount' => 'required|numeric|min:0.01',
                'price_per_unit' => 'required|numeric|min:0.01',
                'location' => 'nullable|string|max:255',
                'notes' => 'nullable|string',
            ]);

            // Create or get default user
            $user = \App\Models\User::firstOrCreate(
                ['email' => 'default@smartgas.local'],
                ['name' => 'Default User', 'password' => bcrypt('password')]
            );

            $entry = FuelEntry::create([
                'user_id' => $user->id,
                ...$validated,
            ]);

            return response()->json($entry, 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['error' => 'Validation failed', 'details' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function destroy($id)
    {
        $entry = FuelEntry::find($id);
        
        if (!$entry) {
            return response()->json(['error' => 'Not found'], 404);
        }

        $entry->delete();
        return response()->json(['success' => true]);
    }
}
