import React, { useState } from 'react';
import { Terminal, ChevronDown, Save, FolderOpen, LogOut } from 'lucide-react';

const Header = ({ code, onFileLoad }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSave = async () => {
    setMenuOpen(false);
    await window.electronAPI.saveFile(code);
  };

  const handleLoad = async () => {
    setMenuOpen(false);
    const content = await window.electronAPI.openFile();
    if (content !== null) onFileLoad(content);
  };

  const handleQuit = () => {
    window.electronAPI.quitApp();
  };

  return (
    <div className="glass-panel" style={{ 
      flexDirection: 'column', 
      flexShrink: 0,
      backgroundColor: '#000',
      borderBottom: '1px solid var(--accent-muted)',
      height: 'auto'
    }}>
      {/* Top Menu Bar (Aligned with Native WCO) */}
      <div style={{ 
        height: '32px', 
        display: 'flex', 
        alignItems: 'center', 
        padding: '0 16px', 
        borderBottom: '1px solid var(--accent-muted)',
        WebkitAppRegion: 'drag'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', WebkitAppRegion: 'no-drag' }}>
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="menu-item"
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent-color)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '0 8px',
                height: '32px'
              }}
            >
              File <ChevronDown size={12} />
            </button>

            {menuOpen && (
              <div style={{
                position: 'absolute',
                top: '32px',
                left: 0,
                backgroundColor: '#000',
                border: '1px solid var(--accent-color)',
                zIndex: 2000,
                minWidth: '150px'
              }}>
                <button onClick={handleSave} className="dropdown-item">
                  <Save size={14} /> Save Code
                </button>
                <button onClick={handleLoad} className="dropdown-item">
                  <FolderOpen size={14} /> Load Code
                </button>
                <div style={{ borderTop: '1px solid var(--accent-muted)' }}></div>
                <button onClick={handleQuit} className="dropdown-item">
                  <LogOut size={14} /> Quit
                </button>
              </div>
            )}
          </div>
        </div>
        <div style={{ flex: 1 }}></div>
        {/* Spacer for native window controls (WCO) */}
        <div style={{ width: '138px' }}></div>
      </div>

      {/* Main Branding Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px', padding: '16px 24px', WebkitAppRegion: 'drag' }}>
        <div style={{ WebkitAppRegion: 'no-drag' }}>
          <Terminal size={32} color="var(--accent-color)" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h1 className="glow-text" style={{ 
            fontFamily: 'var(--font-mono)', 
            fontSize: '1.5rem', 
            fontWeight: 800, 
            letterSpacing: '2px', 
            margin: 0,
            color: 'var(--accent-color)'
          }}>
            HARDLINE COMPILER
          </h1>
          <h2 style={{ 
            fontFamily: 'var(--font-mono)', 
            fontSize: '0.75rem', 
            color: 'var(--accent-dim)', 
            letterSpacing: '4px', 
            margin: 0, 
            textTransform: 'uppercase' 
          }}>
            Shader Audio Render System
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Header;
