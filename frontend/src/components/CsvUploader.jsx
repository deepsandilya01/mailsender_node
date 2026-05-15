import React, { useState } from 'react';
import { Upload, FileText, X, CheckCircle2 } from 'lucide-react';

const CsvUploader = ({ onDataLoaded }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = async (file) => {
    if (!file.name.endsWith('.csv')) {
      alert("Please upload a valid CSV file.");
      return;
    }

    setFile(file);
    setIsLoading(true);

    const formData = new FormData();
    formData.append('csv', file);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/read-csv`, {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        onDataLoaded(data);
      } else {
        console.error("Failed to parse CSV");
      }
    } catch (error) {
      console.error("Error uploading CSV:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="uploader-container glass">
      <div className="panel-header">
        <Upload size={18} className="icon-cyan" />
        <h3>Data Ingestion</h3>
      </div>

      <div 
        className={`drop-zone ${dragActive ? 'active' : ''} ${file ? 'has-file' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {!file ? (
          <>
            <FileText size={40} className="upload-icon" />
            <p>Drag & drop contacts.csv</p>
            <span>or click to browse</span>
            <input 
              type="file" 
              className="file-input" 
              accept=".csv" 
              onChange={handleChange} 
            />
          </>
        ) : (
          <div className="file-info">
            <CheckCircle2 size={32} className="success-icon" />
            <div className="file-details">
              <span className="file-name">{file.name}</span>
              <span className="file-size">{(file.size / 1024).toFixed(1)} KB</span>
            </div>
            <button className="remove-btn" onClick={() => setFile(null)}>
              <X size={16} />
            </button>
          </div>
        )}
        
        {isLoading && <div className="loading-overlay">Parsing Engine...</div>}
      </div>
    </div>
  );
};

export default CsvUploader;
