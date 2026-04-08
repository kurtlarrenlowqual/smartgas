import React, { useState } from 'react';

export default function FuelEntryForm({ onAddEntry }) {
    const [formData, setFormData] = useState({
        amount: '',
        price_per_unit: '',
        location: '',
        notes: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.amount || !formData.price_per_unit) {
            alert('Please fill in all required fields');
            return;
        }

        onAddEntry(formData);
        setFormData({
            amount: '',
            price_per_unit: '',
            location: '',
            notes: '',
        });
    };

    return (
        <div className="card">
            <h2>Add Fuel Entry</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="amount">Amount of Liters *</label>
                    <input
                        id="amount"
                        type="number"
                        step="0.01"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="Enter amount"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="price_per_unit">Price per Unit *</label>
                    <input
                        id="price_per_unit"
                        type="number"
                        step="0.01"
                        name="price_per_unit"
                        value={formData.price_per_unit}
                        onChange={handleChange}
                        placeholder="Enter price"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="location">Location</label>
                    <input
                        id="location"
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Enter location"
                    />
                </div>

                <div>
                    <label htmlFor="notes">Notes</label>
                    <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Enter notes"
                        rows="3"
                    ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">
                    Add Entry
                </button>
            </form>
        </div>
    );
}
