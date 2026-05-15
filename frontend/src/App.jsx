import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import CsvUploader from './components/CsvUploader';
import EmailEditor from './components/EmailEditor';
import TerminalLog from './components/TerminalLog';
import { Layout, Mail, Send, Terminal as TerminalIcon } from 'lucide-react';
import './App.css';

function App() {
  const [recipients, setRecipients] = useState([]);
  const [logs, setLogs] = useState([
    { type: 'info', message: 'MailDash Engine initialized...' },
    { type: 'info', message: 'Waiting for CSV input or campaign data.' }
  ]);
  const [isSending, setIsSending] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    sent: 0,
    failed: 0,
    lastTime: '0.00s'
  });

  const addLog = (message, type = 'info') => {
    setLogs(prev => [...prev, { type, message, timestamp: new Date().toLocaleTimeString() }]);
  };

  const handleCsvLoaded = (data) => {
    const validData = data.filter(r => (r.email || r.Email || r.address || r)?.trim?.() !== "");
    setRecipients(validData);
    setStats(prev => ({ ...prev, total: validData.length }));
    addLog(`Successfully loaded ${validData.length} valid recipients from CSV.`, 'info');
  };

  const handleBulkSend = async (campaignData) => {
    if (recipients.length === 0) {
      addLog('Error: No recipients loaded.', 'error');
      return;
    }

    setIsSending(true);
    addLog(`Initiating bulk dispatch to ${recipients.length} targets...`, 'info');

    try {
      // Extract emails from recipients (objects or strings)
      const emailList = recipients.map(r => r.email || r.Email || r.address || r);
      
      const response = await fetch(`${import.meta.env.VITE_API_URL}/send-bulk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipients: emailList,
          subject: campaignData.subject,
          html: campaignData.html
        })
      });

      const result = await response.json();
      
      if (response.ok) {
        setStats(prev => ({
          ...prev,
          sent: result.successCount,
          failed: result.failedCount,
          lastTime: result.timeTaken
        }));

        // Log each individual result
        result.results.forEach(res => {
          if (res.status === 'fulfilled') {
            addLog(`SENT: ${res.to}`, 'info');
          } else {
            addLog(`FAIL: ${res.to} (${res.error})`, 'error');
          }
        });

        addLog(result.message, 'info');
      } else {
        addLog(`Dispatch Failed: ${result.error || 'Unknown error'}`, 'error');
      }
    } catch (error) {
      addLog(`Critical Connection Error: ${error.message}`, 'error');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="app-container">
      <Sidebar stats={stats} isSending={isSending} />
      
      <main className="main-content">
        <header className="main-header">
          <div className="header-title">
            <Mail className="icon-cyan" size={24} />
            <h1>Campaign Dashboard</h1>
          </div>
          <div className="header-status">
            <div className={`status-dot ${isSending ? 'active' : ''}`}></div>
            <span>{isSending ? 'Transmitting...' : 'System Ready'}</span>
          </div>
        </header>

        <section className="dashboard-grid">
          <div className="panel-group">
            <CsvUploader onDataLoaded={handleCsvLoaded} />
            <EmailEditor onSend={handleBulkSend} isSending={isSending} recipientCount={recipients.length} />
          </div>
          
          <div className="terminal-section">
            <div className="section-label">
              <TerminalIcon size={16} />
              <span>LIVE TRANSMISSION FEED</span>
            </div>
            <TerminalLog logs={logs} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
