// src/components/sideBar.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import helpitLogo from '../assets/helpitLogo.png';
import '../styles/sideBar.css';

function SideBar({ activePath }) {    
  return (
    <div className="sidebar">
        <img src={helpitLogo} alt="Logo" className="logo" />
        <div className="menu">
            <Link to="/" className={`menu-item ${activePath === '/' ? 'active' : ''}`}>Cases</Link>
            <hr />
            <Link to="/createCase" className={`menu-item ${activePath === '/createCase' ? 'active' : ''}`}>Create Case</Link>
            <hr />
            
            <Link to="/updateCase" className={`menu-item ${activePath === '/updateCase' ? 'active' : ''}`}>Update Case</Link>
            <hr />
            <Link to="/deleteCase" className={`menu-item ${activePath === '/deleteCase' ? 'active' : ''}`}>Delete Case</Link>
            <hr />
        </div>
    </div>
  );
}
export default SideBar;