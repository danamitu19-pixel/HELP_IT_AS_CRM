// src/pages/UpdateCase.jsx

import React from 'react';
import { useParams } from 'react-router-dom'; // We need this to check for an ID
import SideBar from '../components/sideBar.jsx';
import CaseSelection from '../components/CaseSelection.jsx'; // 👈 New List component
import UpdateCaseForm from '../components/updateCaseForm.jsx'; // 👈 New Form component
import '../styles/caseDashboard.css';

function UpdateCase() {
    // Check URL for case ID (e.g., if we are at /updateCase/4, id will be '4')
    const { id } = useParams(); 

    // Render the appropriate component based on whether an ID is present in the URL
    const content = id ? <UpdateCaseForm /> : <CaseSelection />;

    return (
        <div className='dashboard-layout'>
            <SideBar />
            
            <div className='dashboard-content'>
                <div className='case-header-bar'>
                    <h1>{id ? `Update Case #${id}` : 'Case Update Selection'}</h1>
                </div>
                
                {content}
            </div>
        </div>
    );
}
export default UpdateCase;