import React, { useEffect, useRef } from 'react';

const TerminalLog = ({ logs }) => {
  const terminalRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="terminal-container glass" ref={terminalRef}>
      <div className="terminal-content">
        {logs.map((log, index) => (
          <div key={index} className={`log-line ${log.type}`}>
            <span className="log-timestamp">[{log.timestamp || '--:--:--'}]</span>
            <span className="log-tag">[{log.type.toUpperCase()}]</span>
            <span className="log-message">{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TerminalLog;
