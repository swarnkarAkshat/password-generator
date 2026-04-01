import React from 'react';
import PasswordGenerator from './components/PasswordGenerator';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="background-decorations">
        <div className="glow-circle top-left"></div>
        <div className="glow-circle bottom-right"></div>
      </div>
      <PasswordGenerator />
    </div>
  );
}

export default App;
