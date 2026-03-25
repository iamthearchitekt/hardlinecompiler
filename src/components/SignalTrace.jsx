import React, { useEffect, useState, useRef } from 'react';

const SignalTrace = ({ appState, analyser }) => {
  const [bars, setBars] = useState(Array(48).fill(4));
  const requestRef = useRef(null);
  
  useEffect(() => {
    if (appState === 'PLAYBACK LINKED' && analyser) {
      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      
      const updateChart = () => {
        analyser.getByteFrequencyData(dataArray);
        const newBars = Array(48).fill(4);
        for (let i = 0; i < 48; i++) {
            const val = dataArray[i] || 0;
            // Maps 0-255 byte trace to a 4-95% UI height
            newBars[i] = 4 + (val / 255) * 91;
        }
        setBars(newBars);
        requestRef.current = requestAnimationFrame(updateChart);
      };
      requestRef.current = requestAnimationFrame(updateChart);
    } else if (appState === 'COMPILING SOURCE') {
      const interval = setInterval(() => {
        setBars(prev => prev.map(() => 4 + Math.random() * 85));
      }, 60);
      return () => clearInterval(interval);
    } else {
      setBars(Array(48).fill(4));
    }

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [appState, analyser]);

  return (
    <div className="glass-panel" style={{ height: '140px', flexShrink: 0 }}>
      <div className="panel-title">SIGNAL TRACE</div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '2px', padding: '16px', overflow: 'hidden' }}>
        {bars.map((height, i) => (
          <div 
            key={i} 
            style={{ 
              flex: 1, 
              backgroundColor: 'var(--accent-dim)', 
              height: `${height}%`,
              transition: appState === 'PLAYBACK LINKED' ? 'none' : 'height 0.05s linear',
              boxShadow: '0 0 4px var(--accent-dim)',
              opacity: appState === 'ERROR' ? 0.3 : 1
            }} 
          />
        ))}
      </div>
    </div>
  );
};

export default SignalTrace;
