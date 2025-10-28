import React from 'react';

function EditorPanel({ code, onChange }) {
  return (
    <textarea
      value={code}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: '100%',
        height: '100%',
        background: '#0b1220',
        color: '#fff',
        border: 'none',
        padding: '20px',
        fontFamily: 'monospace',
        fontSize: '14px',
        outline: 'none',
        resize: 'none',
        lineHeight: '1.5'
      }}
    />
  );
}

export default EditorPanel;