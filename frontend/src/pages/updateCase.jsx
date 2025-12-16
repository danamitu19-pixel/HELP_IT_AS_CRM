
import React, { useState, useEffect } from 'react';
import SideBar from '../components/sideBar.jsx';
import CaseUpdateForm from '../components/caseUpdateForm.jsx';
import '../styles/caseDisplay.css'; 
import '../styles/updateCase.css'

const endpoint = "http://localhost:3000/api/v1/cases"; 


function CaseRowForSelection({ caseItem, onClick }) {
   
    return (
        <tr key={caseItem.id} onClick={() => onClick(caseItem.id)} style={{ cursor: 'pointer' }}>
            <td data-label="Case ID">{caseItem.id}</td>
            <td data-label="Title">{caseItem.title}</td>
            <td data-label="Status" className={`status-${caseItem.status ? caseItem.status.toLowerCase().replace(' ', '-') : 'unknown'}`}>
                {caseItem.status}
            </td>
            <td data-label="Priority">{caseItem.priority}</td>
            <td data-label="Owner">{caseItem.owner}</td>
            <td data-label="Customer">{caseItem.customerName}</td>
        </tr>
    );
}

function UpdateCasePage() {
    const activePath = '/updateCase'; 

    const [selectedCaseId, setSelectedCaseId] = useState(null); 
    const [cases, setCases] = useState([]);
    const [listLoading, setListLoading] = useState(true);
    const [listError, setListError] = useState(null);

    const [currentCaseData, setCurrentCaseData] = useState(null);
    const [detailLoading, setDetailLoading] = useState(false);
    const [detailError, setDetailError] = useState(null);

  
    async function fetchCaseList() {
        setListLoading(true);
        setListError(null);
        try {
            
            const response = await fetch(endpoint);
            const result = await response.json();
            
            if (!response.ok || !result.success) { 
                const errorMessage = result.message || 'Failed to fetch cases list.';
                throw new Error(errorMessage);
            }
            
            setCases(result.data); 
        } catch (err) {
            console.error("List API Error:", err);
            setListError(`Error: API returned failure: ${err.message}.`); 
        } finally {
            setListLoading(false);
        }
    }


    async function fetchCaseDetails(caseId) {
        setDetailLoading(true);
        setDetailError(null);
        setCurrentCaseData(null);
        try {
          
            const response = await fetch(`${endpoint}/${caseId}`);
            const result = await response.json();

            if (!response.ok || !result.success) {
                const errorMessage = result.message || 'Failed to load case details.';
                throw new Error(errorMessage);
            }
            
            setCurrentCaseData(result.data); 
        } catch (err) {
            console.error("Detail API Error:", err);
            setDetailError(`Could not retrieve case details for ID ${caseId}.`);
        } finally {
            setDetailLoading(false);
        }
    }

    useEffect(() => {
        
        if (selectedCaseId === null) {
             fetchCaseList();
        }
    }, [selectedCaseId]);
    
   
    function handleSelectCase(caseId) {
        setSelectedCaseId(caseId);
        fetchCaseDetails(caseId);
    }
    
    
    function handleUpdateSuccess(caseId) {
        alert(`Case #${caseId} successfully updated!`);
        setSelectedCaseId(null); // Return to list view
        setCurrentCaseData(null);
    }
    
    
    function handleCancel() {
        setSelectedCaseId(null); // Return to list view
        setCurrentCaseData(null);
    }
    
    
    if (selectedCaseId !== null) {
        return (
            <div className="layout">
                <SideBar activePath={activePath} /> 
                <div className="content">
                    <div className='header-title'>
                        <h1>Update Case</h1>
                    </div>
                    {detailLoading && <p>Loading Case #{selectedCaseId} details...</p>}
                    {detailError && <p className="error-message" style={{ color: 'red' }}>Error: {detailError}</p>}
                    
                    {currentCaseData && !detailLoading && !detailError && (
                        <CaseUpdateForm 
                            caseId={selectedCaseId}
                            initialData={currentCaseData}
                            onUpdateSuccess={handleUpdateSuccess}
                            onCancel={handleCancel}
                        />
                    )}
                </div>
            </div>
        );
    }
    
   
    return (
        <div className="layout">
            <SideBar activePath={activePath} />
            <div className="content">
                <div  className="header-title">
                    <h1>Case Update Selection</h1>
                </div>
                
                {listError && <p className="error-message" style={{ color: 'red', fontWeight: 'bold' }}>{listError}</p>}
                
                {listLoading && <p>Loading Cases...</p>}

                {!listLoading && !listError && (
                    <div className="case-list-container">
                        <h3>Select a Case to Edit:</h3>
                        {cases.length === 0 ? (
                            <p>No open cases found.</p>
                        ) : (
                            <table className="case-table">
                                <thead>
                                    <tr>
                                        <th className="case-id">ID</th>
                                        <th className="case-title">Title</th>
                                        <th className="case-status">Status</th>
                                        <th className="case-priority">Priority</th>
                                        <th className="case-owner">Owner</th>
                                        <th className="customer-name">Customer</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cases.map(caseItem => (
                                        <CaseRowForSelection
                                            key={caseItem.id}
                                            caseItem={caseItem}
                                            onClick={handleSelectCase}
                                        />
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default UpdateCasePage;