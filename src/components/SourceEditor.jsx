import React, { useRef } from 'react';

const SourceEditor = ({ code, setCode, errorDetails }) => {
  const lineNumbers = code.split('\n').map((_, i) => i + 1);
  const gutterRef = useRef(null);

  const handleScroll = (e) => {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = e.target.scrollTop;
    }
  };

  return (
    <div className="glass-panel" style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <div className="panel-title">SOURCE CODE</div>
      <div style={{ flex: 1, position: 'relative', display: 'flex', overflow: 'hidden' }}>
        
        <div 
          ref={gutterRef}
          style={{ 
            width: '40px', 
            backgroundColor: 'transparent', 
            borderRight: '1px solid var(--glass-border)',
            paddingTop: '16px',
            paddingBottom: '16px',
            textAlign: 'right',
            paddingRight: '8px',
            color: 'var(--accent-dim)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            lineHeight: '1.5',
            overflow: 'hidden'
          }}
        >
          {lineNumbers.map(n => {
            const isErr = errorDetails && errorDetails.line === n;
            return (
              <div key={n} style={{ 
                color: isErr ? '#FF0044' : 'inherit', 
                fontWeight: isErr ? 'bold' : 'normal',
                textShadow: isErr ? '0 0 10px #FF0044' : 'none'
              }}>
                {n}
              </div>
            );
          })}
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onScroll={handleScroll}
          spellCheck="false"
          style={{
            flex: 1,
            backgroundColor: 'transparent',
            border: 'none',
            padding: '16px',
            color: 'var(--accent-color)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            lineHeight: '1.5',
            resize: 'none',
            outline: 'none',
            whiteSpace: 'pre',
            caretColor: 'var(--accent-color)'
          }}
        />
      </div>
    </div>
  );
};

export default SourceEditor;
