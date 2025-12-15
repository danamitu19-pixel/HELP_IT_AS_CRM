import React from 'react';
import SideBar from '../components/sideBar.jsx';
import CaseDisplay from '../components/caseDisplay.jsx';
import '../styles/caseDashboard.css';

function CaseDashboard() {
  return (
    <div className='dashboard-layout'>
      <SideBar />
      <div className='dashboard-content'>
        <div className='case-overview'>
          <h1>Case Overview</h1>
        </div>
        
        <CaseDisplay />
      </div>
    </div>
  );
}
export default CaseDashboard;