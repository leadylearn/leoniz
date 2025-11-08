import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import  LeonizHomepage from "./components/leonizHomepage";
import LeonizAbout from "./components/about";
import LeonizITSolutions from './components/it_solutions'; // Assume this exists or create placeholder
import ManagementSolutions from './components/management_solutions';
import CSRConsulting from './components/csr_consulting';
import LeonizContact from './components/contact'; // Assume this exists or create placeholder

import './App.css'; // Global styles

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LeonizHomepage />} />
          <Route path="/about" element={<LeonizAbout />} />
          <Route path="/it-solutions" element={<LeonizITSolutions />} />
          <Route path="/management-solutions" element={<ManagementSolutions />} />
          <Route path="/csr-consulting" element={<CSRConsulting />} />
          <Route path="/contact" element={<LeonizContact />} />

          
        </Routes>
      </div>
    </Router>
  );
}

export default App;