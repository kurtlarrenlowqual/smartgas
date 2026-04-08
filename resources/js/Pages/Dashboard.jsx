import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';

export default function Dashboard({ fuelEntries }) {
    const [stationName, setStationName] = useState('');
    const [fuelType, setFuelType] = useState('Diesel');
    const [price, setPrice] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        Inertia.post('/fuel', { station_name: stationName, fuel_type: fuelType, price_per_liter: price });
    };

    return (
        <div className="p-5">
            <h1 className="text-2xl font-bold mb-4">SmartGas Dashboard</h1>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="mb-6">
                <input type="text" placeholder="Station Name" value={stationName} onChange={(e) => setStationName(e.target.value)} className="border p-2 mr-2" />
                <select value={fuelType} onChange={(e) => setFuelType(e.target.value)} className="border p-2 mr-2">
                    <option>Diesel</option>
                    <option>Unleaded</option>
                    <option>Premium</option>
                </select>
                <input type="number" placeholder="Price per Liter" value={price} onChange={(e) => setPrice(e.target.value)} className="border p-2 mr-2" />
                <button type="submit" className="bg-blue-500 text-white px-4 py-2">Add</button>
            </form>

            {/* Fuel Table */}
            <table className="w-full border">
                <thead>
                    <tr>
                        <th className="border px-2">Station</th>
                        <th className="border px-2">Fuel Type</th>
                        <th className="border px-2">Price</th>
                    </tr>
                </thead>
                <tbody>
                    {fuelEntries.map((entry) => (
                        <tr key={entry.id}>
                            <td className="border px-2">{entry.station_name}</td>
                            <td className="border px-2">{entry.fuel_type}</td>
                            <td className={`border px-2 ${entry.price_per_liter > 90 ? 'text-red-600' : 'text-green-600'}`}>
                                {entry.price_per_liter}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}