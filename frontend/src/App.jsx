import React, { useState } from 'react';
import { FiUpload, FiKey, FiFile, FiDatabase, FiBarChart2, FiAlertCircle, FiCheckCircle, FiGithub, FiTwitter, FiLinkedin } from 'react-icons/fi';
import { FaReact } from 'react-icons/fa';
import './App.css';

function App() {
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('');
  const [apiKey, setApiKey] = useState('fixed-api-key-12345');
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    // Clear previous results when new file is selected
    if (results) {
      setResults(null);
    }
  };

  const handleApiKeyChange = (e) => {
    setApiKey(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setUploadStatus('Please select a file first');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      setIsLoading(true);
      setUploadStatus('Uploading and processing...');
      
      const response = await fetch('http://localhost:8000/api/process-spreadsheet', {
        method: 'POST',
        headers: {
          'X-API-Key': apiKey
        },
        body: formData
      });

      if (response.ok) {
        const data = await response.json();
        setResults(data);
        setUploadStatus('Processing complete!');
      } else if (response.status === 401) {
        setUploadStatus('Authentication failed. Please check your API key.');
      } else if (response.status === 400) {
        setUploadStatus('Invalid file format. Please upload .xlsx, .xls, or .csv files.');
      } else {
        setUploadStatus(`Processing failed: ${response.statusText}`);
      }
    } catch (error) {
      setUploadStatus(`Network error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo-container">
            <FaReact className="react-logo" />
            <h1>Laécio.AI</h1>
          </div>
          <p>Transform your data with AI-powered insights</p>
        </div>
      </header>

      <main className="app-main">
        <div className="glass-card">
          <div className="card-header">
            <FiUpload className="card-icon" />
            <h2>Upload Spreadsheet</h2>
          </div>
          <form onSubmit={handleSubmit} className="upload-form">
            <div className="form-group">
              <label htmlFor="apiKey">
                <FiKey className="form-icon" />
                API Key:
              </label>
              <input
                type="text"
                id="apiKey"
                value={apiKey}
                onChange={handleApiKeyChange}
                className="form-input glass-input"
                placeholder="Enter your API key"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="file">
                <FiFile className="form-icon" />
                Choose File (.xlsx, .xls, .csv):
              </label>
              <input
                type="file"
                id="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileChange}
                className="form-input glass-input"
                disabled={isLoading}
              />
            </div>
            
            <button 
              type="submit" 
              className="submit-button glass-button"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="spinner"></div>
                  Processing...
                </>
              ) : (
                <>
                  <FiDatabase className="button-icon" />
                  Process Spreadsheet
                </>
              )}
            </button>
          </form>
          
          {uploadStatus && (
            <div className={`status-message glass-message ${uploadStatus.includes('complete') ? 'success' : 'error'}`}>
              {uploadStatus.includes('complete') ? <FiCheckCircle className="status-icon" /> : <FiAlertCircle className="status-icon" />}
              <span>{uploadStatus}</span>
            </div>
          )}
        </div>

        {results && (
          <div className="glass-card results-card">
            <div className="card-header">
              <FiBarChart2 className="card-icon" />
              <h2>Processing Results</h2>
            </div>
            <div className="results-content">
              <div className="result-item glass-result">
                <h3>File Information</h3>
                <div className="result-grid">
                  <div className="result-field">
                    <strong>Filename:</strong>
                    <span>{results.filename}</span>
                  </div>
                  <div className="result-field">
                    <strong>Rows:</strong>
                    <span>{results.rows}</span>
                  </div>
                  <div className="result-field">
                    <strong>Columns:</strong>
                    <span>{results.columns}</span>
                  </div>
                </div>
              </div>
              
              <div className="result-item glass-result">
                <h3>Column Names</h3>
                <ul className="column-list">
                  {results.column_names.map((col, index) => (
                    <li key={index} className="column-tag">
                      <FiFile className="tag-icon" />
                      {col}
                    </li>
                  ))}
                </ul>
              </div>
              
              {Object.keys(results.summary_statistics).length > 0 && (
                <div className="result-item glass-result">
                  <h3>Summary Statistics</h3>
                  <pre className="glass-pre">{JSON.stringify(results.summary_statistics, null, 2)}</pre>
                </div>
              )}
              
              <div className="result-item glass-result">
                <h3>Missing Values</h3>
                <pre className="glass-pre">{JSON.stringify(results.missing_values, null, 2)}</pre>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <p>© 2025 Laécio.AI - All rights reserved</p>
          <div className="social-links">
            <a href="#" aria-label="GitHub"><FiGithub /></a>
            <a href="#" aria-label="Twitter"><FiTwitter /></a>
            <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;