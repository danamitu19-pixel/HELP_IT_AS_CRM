

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // Use useParams to get the ID
import '../styles/createCase.css'; // Reuse form styles

const endpoint = "http://localhost:3000/api/v1/cases";

function UpdateCaseForm() {
    // Get the case ID from the URL path (e.g., from /updateCase/4)
    const { id } = useParams(); 
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 1. Fetch case data when component loads
    useEffect(() => {
        const fetchCaseData = async () => {
            try {
                const response = await fetch(`${endpoint}/${id}`);
                const result = await response.json();
                
                if (result.success && result.data) {
                    // Set the form state to the fetched data
                    setFormData(result.data); 
                } else {
                    setError('Case not found.');
                }
            } catch (err) {
                setError('Error fetching case data: ' + err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchCaseData();
    }, [id]); // Re-run effect if ID changes

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value,
        }));
    };

    // 2. Handle PUT request to update the case
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const response = await fetch(`${endpoint}/${id}`, {
                method: 'PUT', // Use PUT or PATCH for updates
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                alert(`Case ${id} updated successfully!`);
                navigate('/'); // Go back to the main case list/dashboard
            } else {
                alert('Failed to update case.');
            }
        } catch (error) {
            alert('Error connecting to API for update: ' + error.message);
        }
    };
    
    if (loading || formData === null) return <div>Loading Case {id} details...</div>;
    if (error) return <div>Error: {error}</div>;


    // Form JSX (Similar to CreateCase.jsx)
    return (
        <div className="form-wrapper">
            <h2>Editing Case #{formData.caseNumber}</h2>
            <form onSubmit={handleSubmit} className="create-case-form">
                
                {/* --- Column 1 --- */}
                <div className="form-column">
                    {/* Display uneditable Case Number and Date */}
                    <div className="form-group">
                        <label>Case Number (Read-Only)</label>
                        <input type="text" value={formData.caseNumber} readOnly disabled />
                    </div>
                    
                    {/* Title */}
                    <div className="form-group">
                        <label htmlFor="title">Title</label>
                        <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required />
                    </div>
                    
                    {/* Status (This is typically the main reason for updating) */}
                    <div className="form-group">
                        <label htmlFor="status">Status</label>
                        <select id="status" name="status" value={formData.status} onChange={handleChange}>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>
                    
                    {/* Priority */}
                    <div className="form-group">
                        <label htmlFor="priority">Priority</label>
                        <select id="priority" name="priority" value={formData.priority} onChange={handleChange}>
                            <option value="1">1 (Highest)</option>
                            <option value="2">2</option>
                            <option value="3">3 (Default)</option>
                            <option value="4">4 (Lowest)</option>
                        </select>
                    </div>
                </div>

                {/* --- Column 2 --- */}
                <div className="form-column">
                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows="10" required />
                    </div>
                    
                    {/* Owner */}
                    <div className="form-group">
                        <label htmlFor="owner">Case Owner</label>
                        <input type="text" id="owner" name="owner" value={formData.owner} onChange={handleChange} required />
                    </div>
                    
                    <div className="form-group">
                        <label>Customer Name (Read-Only)</label>
                        <input type="text" value={formData.customerName} readOnly disabled />
                    </div>
                </div>

                {/* --- Submit Button --- */}
                <div className="form-actions">
                    <button type="submit" className="submit-button">Save Changes</button>
                    <button type="button" onClick={() => navigate('/updateCase')} className="cancel-button">Cancel</button>
                </div>
            </form>
        </div>
    );
}

export default UpdateCaseForm;