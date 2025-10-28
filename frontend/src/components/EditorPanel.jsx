import React from 'react';

export default function EditorPanel({ code, onChange }) {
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
    sandpackFiles["/src/index.js"] = `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
createRoot(document.getElementById("root")).render(<App/>);`;
  }

  return (
    <SandpackProvider template="react" files={sandpackFiles} customSetup={{
      dependencies: { react: "18.2.0", "react-dom": "18.2.0" }
    }}>
      <SandpackLayout style={{ height: "100%" }}>
        <div className="editor-pane">
          <SandpackCodeEditor
            showLineNumbers
            wrapContent
            file={`/src/${activeFile}`}
            style={{ height: "100%" }}
            onChange={(code) => onChange(activeFile, code)}
          />
        </div>

        <div className="preview-pane">
          <SandpackPreview />
        </div>
      </SandpackLayout>
    </SandpackProvider>
  );
}
