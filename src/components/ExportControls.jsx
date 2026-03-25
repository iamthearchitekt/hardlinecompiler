import React from 'react';
import { Download } from 'lucide-react';

const ExportControls = ({ onExportWav }) => {
  return (
    <div className="glass-panel" style={{ flexShrink: 0 }}>
      <div style={{ display: 'flex', padding: '16px' }}>
        <button 
          className="glass-button" 
          onClick={onExportWav}
          style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          EXPORT AUDIO
        </button>
      </div>
    </div>
  );
};

export default ExportControls;
