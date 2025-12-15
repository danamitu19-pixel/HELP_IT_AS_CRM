import React from 'react';
import { Link } from 'react-router-dom';
import helpitLogo from '../assets/helpitLogo.png';
import '../styles/sideBar.css';


function SideBar() {    
  return (
    <div className="sidebar">
        <img src={helpitLogo} alt="Logo" className="logo" />
        <div className="menu">
            <Link to="/" className='menu-item active'>Cases</Link>
            <hr />
            <Link to="/createCase" className='menu-item'>Create Case</Link>
            <hr />
            <Link to="/updateCase" className='menu-item'>Update Case</Link>
            <hr />
            <Link to="/deleteCase" className='menu-item'>Delete Case</Link>
            <hr />


        </div>
    </div>
  );
}
export default SideBar;