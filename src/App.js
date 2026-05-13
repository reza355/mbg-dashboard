import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import DataUpload from './components/DataUpload';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [briefData, setBriefData] = useState(null);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand">
          <h1>Narrative Intelligence Platform</h1>
          <p className="subtitle">Program Makan Bergizi Gratis</p>
        </div>
        <div className="nav-links">
          <button 
            className={`nav-button ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentView('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`nav-button ${currentView === 'upload' ? 'active' : ''}`}
            onClick={() => setCurrentView('upload')}
          >
            Data Upload
          </button>
        </div>
      </nav>

      <div className="container">
        {currentView === 'dashboard' && <Dashboard briefData={briefData} />}
        {currentView === 'upload' && <DataUpload onDataUpload={setBriefData} />}
      </div>
    </div>
  );
}

export default App;
