import React, { useState } from 'react';
import { Send, Type, Code, Eye } from 'lucide-react';

const EmailEditor = ({ onSend, isSending, recipientCount }) => {
  const [subject, setSubject] = useState('');
  const [html, setHtml] = useState('');
  const [viewMode, setViewMode] = useState('edit'); // 'edit' or 'preview'

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject || !html) return;
    onSend({ subject, html });
  };

  return (
    <div className="editor-container glass">
      <div className="editor-header">
        <div className="header-left">
          <Type size={18} className="icon-cyan" />
          <h3>Campaign Composer</h3>
        </div>
        <div className="view-toggle glass">
          <button 
            type="button"
            className={viewMode === 'edit' ? 'active' : ''} 
            onClick={() => setViewMode('edit')}
          >
            <Code size={14} /> Editor
          </button>
          <button 
            type="button"
            className={viewMode === 'preview' ? 'active' : ''} 
            onClick={() => setViewMode('preview')}
          >
            <Eye size={14} /> Preview
          </button>
        </div>
      </div>

      <form className="editor-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label>SUBJECT LINE</label>
          <input 
            type="text" 
            placeholder="Enter email subject..."
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>

        <div className="input-group flex-1">
          <label>HTML CONTENT</label>
          {viewMode === 'edit' ? (
            <textarea 
              placeholder="<h1>Hello {{name}}</h1>..."
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              required
            />
          ) : (
            <div className="preview-area" dangerouslySetInnerHTML={{ __html: html }} />
          )}
        </div>

        <button 
          type="submit" 
          className={`send-btn ${isSending ? 'sending' : ''}`}
          disabled={isSending || !recipientCount}
        >
          {isSending ? (
            <>Dispatched <span className="loader"></span></>
          ) : (
            <>
              <Send size={18} />
              Engage Bulk Send ({recipientCount})
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default EmailEditor;
