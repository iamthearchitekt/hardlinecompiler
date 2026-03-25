import React from 'react';
import { X, AlertTriangle } from 'lucide-react';

const SyntaxFailureModal = ({ onClose, errorDetails }) => {
  return (
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.9)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        backgroundColor: '#000',
        border: '2px solid var(--accent-color)',
        padding: '48px',
        maxWidth: '550px',
        width: '100%',
        textAlign: 'center',
        position: 'relative',
        boxShadow: 'none'
      }}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--accent-color)', cursor: 'pointer', opacity: 1 }}
        >
          <X size={24} />
        </button>
        
        <h2 className="glow-text" style={{ 
          fontFamily: 'var(--font-sans)', 
          fontSize: '2rem', 
          fontWeight: 800, 
          margin: '0 0 24px', 
          letterSpacing: '8px', 
          lineHeight: 1,
          animation: 'blink 1s step-end infinite',
          color: 'var(--accent-color)',
          whiteSpace: 'nowrap'
        }}>
          SYNTAX ERROR
        </h2>
        
        {errorDetails && (
          <div style={{ marginTop: '24px', backgroundColor: '#F04', border: '1px solid #FF0044', padding: '16px', textAlign: 'left', userSelect: 'text' }}>
            <div style={{ color: '#000', fontFamily: 'var(--font-mono)', fontSize: '1rem', marginBottom: '8px', fontWeight: 'bold' }}>
              &gt; EXCEPTION AT LINE {errorDetails.line}
            </div>
            <div style={{ color: '#000', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
              {errorDetails.message}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SyntaxFailureModal;
