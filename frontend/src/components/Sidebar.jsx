import React from 'react';
import { LayoutDashboard, Users, History, Settings, Zap, Database, Clock } from 'lucide-react';

const Sidebar = ({ stats, isSending }) => {
  return (
    <aside className="sidebar glass">
      <div className="sidebar-brand">
        <Zap className="brand-icon" size={28} />
        <span className="brand-name">MAILDASH</span>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-group">
          <label>Engine Control</label>
          <a href="#" className="nav-item active">
            <LayoutDashboard size={18} />
            Campaign Console
          </a>
        </div>
      </nav>

      <div className="sidebar-stats glass">
        <div className="stat-item">
          <div className="stat-label">
            <Database size={14} /> Total Targets
          </div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">
            <Zap size={14} /> Success Rate
          </div>
          <div className="stat-value text-cyan">
            {stats.total > 0 ? ((stats.sent / stats.total) * 100).toFixed(0) : 0}%
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-label">
            <Clock size={14} /> Last Dispatch
          </div>
          <div className="stat-value">{stats.lastTime}</div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
