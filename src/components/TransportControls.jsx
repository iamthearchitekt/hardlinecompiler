import React from 'react';
import { Play, Square, Settings2, RotateCcw, Repeat } from 'lucide-react';

const TransportControls = ({ appState, onCompile, onPlay, onSuspend, onReturn, isLooping, onToggleLoop }) => {
  const isCompiling = appState === 'COMPILING SOURCE';
  const isError = appState === 'ERROR';
  const isReady = appState !== 'COMPILING SOURCE' && !isError;
  const canPlay = appState === 'COMPILATION SUCCESSFUL' || appState === 'SIGNAL INTERRUPTED';

  return (
    <div className="glass-panel" style={{ flexDirection: 'row', gap: '16px', padding: '16px', flexShrink: 0 }}>
      <button 
        className="glass-button" 
        onClick={onCompile} 
        disabled={isCompiling}
        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
      >
        <Settings2 size={18} /> COMPILE
      </button>
      
      <button 
        className="glass-button" 
        onClick={onPlay} 
        disabled={!canPlay || appState === 'PLAYBACK LINKED'}
        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
      >
        <Play size={18} /> PLAYBACK
      </button>
      
      <button 
        className="glass-button" 
        onClick={onSuspend} 
        disabled={appState !== 'PLAYBACK LINKED'}
        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
      >
        <Square size={18} /> SUSPEND
      </button>
      
      <button 
        className="glass-button" 
        onClick={onReturn} 
        disabled={isCompiling}
        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
      >
        <RotateCcw size={18} /> RETURN
      </button>
      
      <button 
        className="glass-button" 
        onClick={onToggleLoop} 
        style={{ 
          flex: 1, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: '8px',
          borderColor: isLooping ? 'var(--accent-color)' : 'var(--accent-muted)',
          backgroundColor: isLooping ? 'var(--accent-muted)' : '#000',
          boxShadow: 'none',
          opacity: 1
        }}
      >
        <Repeat size={18} /> {isLooping ? 'LOOP: ON' : 'LOOP: OFF'}
      </button>
    </div>
  );
};

export default TransportControls;
