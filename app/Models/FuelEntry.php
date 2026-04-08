<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FuelEntry extends Model
{
    protected $fillable = [
        'user_id',
        'amount',
        'price_per_unit',
        'location',
        'notes',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
