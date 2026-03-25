import React, { useRef, useEffect } from 'react';

const SystemLog = ({ logs }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="glass-panel" style={{ flex: 1, minHeight: 0 }}>
      <div className="panel-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>SYSTEM LOG</span>
        <span className="cursor-blink" style={{ color: 'var(--accent-color)' }}>_</span>
      </div>
      <div 
        ref={scrollRef}
        style={{ 
          flex: 1, 
          padding: '16px', 
          overflowY: 'auto', 
          fontFamily: 'var(--font-mono)', 
          fontSize: '0.85rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px'
        }}
      >
        {logs.map((log) => {
          let color = 'var(--accent-color)';
          if (log.type === 'error') color = 'var(--error-color)';
          if (log.type === 'warning') color = '#ffeb3b';
          if (log.type === 'success') color = '#00ff88';

          return (
            <div key={log.id} style={{ display: 'flex', gap: '16px', color, lineHeight: '1.4' }}>
              <span style={{ opacity: 0.6, width: '90px', flexShrink: 0 }}>[{log.time}]</span>
              <span style={{ wordBreak: 'break-word' }}>{log.message}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SystemLog;
