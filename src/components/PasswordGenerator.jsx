import React, { useState, useEffect } from 'react';
import { generatePassword } from '../utils/passwordGenerator';

const PasswordGenerator = () => {
  const [length, setLength] = useState(12);
  const [options, setOptions] = useState({
    upper: true,
    lower: true,
    numbers: true,
    symbols: false,
  });
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const newPassword = generatePassword(length, options);
    setPassword(newPassword);
    setCopied(false);
  };

  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOptionChange = (option) => {
    setOptions((prev) => ({
      ...prev,
      [option]: !prev[option],
    }));
  };

  return (
    <div className="pg-card">
      <h2 className="pg-title">Password Generator</h2>
      
      <div className="pg-output-container">
        <input 
          type="text" 
          value={password} 
          readOnly 
          className="pg-output"
          placeholder="Select options to generate..."
        />
        <button className="pg-copy-btn" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      <div className="pg-controls">
        <div className="pg-length-control">
          <label>Password Length: <span className="pg-length-val">{length}</span></label>
          <input 
            type="range" 
            min="4" 
            max="32" 
            value={length} 
            onChange={(e) => setLength(Number(e.target.value))}
            className="pg-slider"
          />
        </div>

        <div className="pg-options">
          <label className="pg-checkbox-label">
            <input 
              type="checkbox" 
              checked={options.upper} 
              onChange={() => handleOptionChange('upper')}
            />
            <span className="pg-checkmark"></span>
            Uppercase Letters (A-Z)
          </label>
          
          <label className="pg-checkbox-label">
            <input 
              type="checkbox" 
              checked={options.lower} 
              onChange={() => handleOptionChange('lower')}
            />
            <span className="pg-checkmark"></span>
            Lowercase Letters (a-z)
          </label>
          
          <label className="pg-checkbox-label">
            <input 
              type="checkbox" 
              checked={options.numbers} 
              onChange={() => handleOptionChange('numbers')}
            />
            <span className="pg-checkmark"></span>
            Numbers (0-9)
          </label>
          
          <label className="pg-checkbox-label">
            <input 
              type="checkbox" 
              checked={options.symbols} 
              onChange={() => handleOptionChange('symbols')}
            />
            <span className="pg-checkmark"></span>
            Symbols (!@#$...)
          </label>
        </div>

        <button 
          className="pg-generate-btn" 
          onClick={handleGenerate}
          disabled={!options.upper && !options.lower && !options.numbers && !options.symbols}
        >
          Generate Password
        </button>
      </div>
    </div>
  );
};

export default PasswordGenerator;
