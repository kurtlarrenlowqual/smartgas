import React from 'react';

export default function FuelEntryList({ entries, loading, onDeleteEntry, onRefresh }) {
    return (
        <div className="card">
            <style>{`
                .card {
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
                    padding: 20px;
                }
                .card-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                }
                h2 {
                    color: #111827;
                    margin: 0;
                }
                .btn {
                    padding: 8px 16px;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 500;
                    transition: all 0.2s;
                }
                .btn-primary {
                    background-color: #2563eb;
                    color: white;
                }
                .btn-primary:hover {
                    background-color: #1d4ed8;
                }
                .btn-danger {
                    background-color: #dc2626;
                    color: white;
                    padding: 6px 12px;
                    font-size: 12px;
                }
                .btn-danger:hover {
                    background-color: #b91c1c;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                }
                th {
                    background-color: #f3f4f6;
                    padding: 12px;
                    text-align: left;
                    font-weight: 600;
                    border-bottom: 2px solid #e5e7eb;
                    color: #111827;
                }
                td {
                    padding: 12px;
                    border-bottom: 1px solid #e5e7eb;
                    color: #4b5563;
                }
                tr:hover {
                    background-color: #f9fafb;
                }
                .empty-state {
                    text-align: center;
                    padding: 40px 20px;
                    color: #9ca3af;
                }
                .loading {
                    text-align: center;
                    padding: 20px;
                    color: #2563eb;
                }
            `}</style>

            <div className="card-header">
                <h2>Fuel Entries</h2>
                <button onClick={onRefresh} className="btn btn-primary">
                    Refresh
                </button>
            </div>

            {loading ? (
                <div className="loading">Loading...</div>
            ) : entries.length === 0 ? (
                <div className="empty-state">
                    <p>No fuel entries yet. Add one using the form on the left.</p>
                </div>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Amount</th>
                            <th>Price/Unit</th>
                            <th>Total</th>
                            <th>Location</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {entries.map(entry => (
                            <tr key={entry.id}>
                                <td>{parseFloat(entry.amount).toFixed(2)}</td>
                                <td>₱{parseFloat(entry.price_per_unit).toFixed(2)}</td>
                                <td>₱{(parseFloat(entry.amount) * parseFloat(entry.price_per_unit)).toFixed(2)}</td>
                                <td>{entry.location || '-'}</td>
                                <td>{new Date(entry.created_at).toLocaleDateString()}</td>
                                <td>
                                    <button
                                        onClick={() => onDeleteEntry(entry.id)}
                                        className="btn btn-danger"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
