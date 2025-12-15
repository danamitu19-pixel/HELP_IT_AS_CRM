import React, { useState } from 'react';
import SideBar from '../components/sideBar.jsx';
import '../styles/caseDashboard.css'; 
import '../styles/createCase.css';     

function CreateCase() {
    
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'Open', 
        priority: '3',  
        owner: '',
        customerName: '',
        customerEmail: '',
       
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Example POST logic (replace with your actual endpoint)
        const endpoint = "http://localhost:3000/api/v1/cases"; 
        
        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                alert('Case created successfully!');
            } else {
                const errorData = await response.json();
                alert(`Failed to create case: ${errorData.message || response.statusText}`);
            }
        } catch (error) {
            alert('Error connecting to API: ' + error.message);
        }
    };

    return (
        <div className="dashboard-layout">
            <SideBar />
            
            <div className="dashboard-content">
                <div className="case-header-bar">
                    <h1>Create New Case</h1>
                </div>
                <div className="form-wrapper">
                    <form onSubmit={handleSubmit} className="create-case-form">
                        
                        <div className="form-column">
                            <h2>Case Information</h2>
                            
                            <div className="form-group">
                                <label htmlFor="title">Title</label>
                                <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="description">Description</label>
                                <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows="5" required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="status">Status</label>
                                <select id="status" name="status" value={formData.status} onChange={handleChange}>
                                    <option value="Open">Open</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Closed">Closed</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="priority">Priority</label>
                                <select id="priority" name="priority" value={formData.priority} onChange={handleChange}>
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-column">
                            <h2>Customer Details</h2>
                            <div className="form-group">
                                <label htmlFor="customerName">Customer Name</label>
                                <input type="text" id="customerName" name="customerName" value={formData.customerName} onChange={handleChange} required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="customerEmail">Customer Email</label>
                                <input type="email" id="customerEmail" name="customerEmail" value={formData.customerEmail} onChange={handleChange} required />
                            </div>
                            
                            <hr className="column-divider" />
                            
                            <h2>Assignment</h2>

                            <div className="form-group">
                                <label htmlFor="owner">Case Owner (Assigned To)</label>
                                <input type="text" id="owner" name="owner" value={formData.owner} onChange={handleChange} required />
                            </div>
                            
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="submit-button">Submit Case</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default CreateCase;