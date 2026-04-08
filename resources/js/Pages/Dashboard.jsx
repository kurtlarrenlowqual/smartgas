import React, { useState, useEffect } from 'react';
import FuelEntryForm from '../Components/FuelEntryForm';
import FuelEntryList from '../Components/FuelEntryList';

export default function Dashboard() {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const fetchEntries = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/fuel-entries');
            const data = await response.json();
            setEntries(data);
        } catch (error) {
            setMessage('Error fetching entries: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEntries();
    }, []);

    const handleAddEntry = async (entry) => {
        try {
            const response = await fetch('/api/fuel-entries', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content,
                },
                body: JSON.stringify(entry),
            });

            if (!response.ok) {
                throw new Error('Failed to add entry');
            }

            const newEntry = await response.json();
            setEntries([...entries, newEntry]);
            setMessage('Entry added successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Error: ' + error.message);
        }
    };

    const handleDeleteEntry = async (id) => {
        if (!confirm('Are you sure?')) return;

        try {
            const response = await fetch(`/api/fuel-entries/${id}`, {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to delete entry');
            }

            setEntries(entries.filter(entry => entry.id !== id));
            setMessage('Entry deleted successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Error: ' + error.message);
        }
    };

    return (
        <div className="container">
            <style>{`
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 20px;
                }
                h1 {
                    margin-bottom: 30px;
                    color: #111827;
                }
                .dashboard-grid {
                    display: grid;
                    grid-template-columns: 1fr 2fr;
                    gap: 20px;
                }
                @media (max-width: 768px) {
                    .dashboard-grid {
                        grid-template-columns: 1fr;
                    }
                }
                .alert {
                    padding: 12px 16px;
                    border-radius: 6px;
                    margin-bottom: 16px;
                    animation: slideIn 0.3s ease;
                }
                .alert-success {
                    background-color: #d1fae5;
                    color: #065f46;
                    border: 1px solid #6ee7b7;
                }
                .alert-error {
                    background-color: #fee2e2;
                    color: #991b1b;
                    border: 1px solid #fca5a5;
                }
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>

            <h1>Smart Gas Manager</h1>

            {message && (
                <div className={`alert alert-${message.includes('Error') ? 'error' : 'success'}`}>
                    {message}
                </div>
            )}

            <div className="dashboard-grid">
                <FuelEntryForm onAddEntry={handleAddEntry} />
                <FuelEntryList
                    entries={entries}
                    loading={loading}
                    onDeleteEntry={handleDeleteEntry}
                    onRefresh={fetchEntries}
                />
            </div>
        </div>
    );
}