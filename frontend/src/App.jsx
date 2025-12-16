import React from "react";
import { Routes, Route } from 'react-router-dom' 

import CaseDashboard from "./pages/caseDashboard.jsx";
import CreateCase from "./pages/createCase.jsx";
import UpdateCase from "./pages/updateCase.jsx";
import DeleteCasePage from "./pages/deleteCase.jsx"

function App() {
  
  return (
    <div className="app">
      <Routes>
        //Case Overview
        <Route path="/" element={<CaseDashboard />} />

        //Create Case
        <Route path="/createCase" element={<CreateCase />} />
        <Route path="/updateCase" element={<UpdateCase />} />
        <Route path="/deleteCase" element={<DeleteCasePage />} />




      </Routes>

    </div>
      
  )
}

export default App
