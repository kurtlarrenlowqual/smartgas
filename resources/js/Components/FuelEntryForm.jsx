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
            <style>{`
                .card {
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
                    padding: 20px;
                }
                .form-group {
                    margin-bottom: 16px;
                }
                label {
                    display: block;
                    margin-bottom: 6px;
                    font-weight: 500;
                    color: #111827;
                }
                input, textarea {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #e5e7eb;
                    border-radius: 6px;
                    font-size: 14px;
                    font-family: inherit;
                }
                input:focus, textarea:focus {
                    outline: none;
                    border-color: #2563eb;
                    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
                }
                .btn {
                    width: 100%;
                    padding: 10px 16px;
                    background-color: #2563eb;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 500;
                    transition: all 0.2s;
                }
                .btn:hover {
                    background-color: #1d4ed8;
                }
                h2 {
                    margin-bottom: 20px;
                    color: #111827;
                }
            `}</style>

            <h2>Add Fuel Entry</h2>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="amount">Amount *</label>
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

                <div className="form-group">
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

                <div className="form-group">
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

                <div className="form-group">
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

                <button type="submit" className="btn">
                    Add Entry
                </button>
            </form>
        </div>
    );
}
