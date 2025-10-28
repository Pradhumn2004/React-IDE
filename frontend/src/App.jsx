import React, { useState, useEffect } from 'react'
import FileExplorer from './components/FileExplorer'
import EditorPanel from './components/Editor'
import ProjectControls from './components/ProjectControls'
import './App.css'

const defaultFiles = {
  "App.jsx": `import React from "react";
export default function App(){ return (<div style={{padding:20}}><h1>Hello from ChiperStudio</h1></div>) }`,
  "index.js": `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
createRoot(document.getElementById("root")).render(<App/>);`,
  "index.html": `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="root"></div></body></html>`
};


export default function App() {
  const [files, setFiles] = useState(() => {
    const saved = localStorage.getItem("cipherstudio_project");
    return saved ? JSON.parse(saved).files : defaultFiles;
  });
  const [activeFile, setActiveFile] = useState(Object.keys(files)[0]);
  const [projectId, setProjectId] = useState(() => {
    const saved = localStorage.getItem("cipherstudio_project");
    return saved ? JSON.parse(saved).projectId : null;
  });
  const [status, setStatus] = useState("");
  const [recentProjects, setRecentProjects] = useState(() => {
    const saved = localStorage.getItem("cipherstudio_recent");
    return saved ? JSON.parse(saved) : [];
  });
  const [theme, setTheme] = useState(() => localStorage.getItem("cipherstudio_theme") || "dark");

  useEffect(() => {
    // Save current project
    localStorage.setItem("cipherstudio_project", JSON.stringify({ projectId, files }));
    // Update recent projects
    if (projectId) {
      const recent = new Set([projectId, ...recentProjects]);
      const updatedRecent = [...recent].slice(0, 5); // Keep last 5 projects
      setRecentProjects(updatedRecent);
      localStorage.setItem("cipherstudio_recent", JSON.stringify(updatedRecent));
    }
  }, [files, projectId]);

  useEffect(() => {
    document.body.classList.toggle('light', theme === 'light');
    document.body.classList.toggle('dark', theme === 'dark');
    localStorage.setItem("cipherstudio_theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  function createFile(name) {
    if (!name) return;
    if (files[name]) {
      setStatus(`File "${name}" already exists`);
      setTimeout(()=>setStatus(""), 2500);
      return;
    }
    setFiles(prev => ({ ...prev, [name]: "" }));
    setActiveFile(name);
  }

  function deleteFile(name) {
    const newFiles = { ...files };
    delete newFiles[name];
    setFiles(newFiles);
    const remaining = Object.keys(newFiles);
    setActiveFile(remaining[0] ?? null);
  }

  return (
    <div className={`app-root${theme === 'light' ? ' light' : ''}`}>
      <div className="topbar">
        <h1>ChiperStudio</h1>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <button className="theme-switcher" onClick={toggleTheme} title="Switch theme">
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
          <div className="status">{status}</div>
        </div>
      </div>
      <div className="workspace">
        <div className="explorer">
          <FileExplorer
            files={files}
            activeFile={activeFile}
            onCreate={createFile}
            onDelete={deleteFile}
            onSelect={setActiveFile}
          />
          <ProjectControls
            projectId={projectId}
            setProjectId={setProjectId}
            files={files}
            setStatus={setStatus}
          />
        </div>
        <div className="editor-area">
          {activeFile ? (
            <EditorPanel
              code={files[activeFile]}
              onChange={(newCode) => setFiles(prev => ({ ...prev, [activeFile]: newCode }))}
            />
          ) : (
            <div className="empty">No file selected</div>
          )}
        </div>
      </div>
    </div>
  );

  function updateFileContent(name, content) {
    setFiles(prev => ({ ...prev, [name]: content }));
  }

  async function saveToBackend() {
    try {
      setStatus("Saving...");
      const payload = { projectId, files };
      const res = await axios.post("http://localhost:4000/projects", payload);
      setProjectId(res.data.projectId);
      setStatus("Saved — projectId: " + res.data.projectId);
    } catch (err) {
      console.error(err);
      setStatus("Save failed: " + (err.message || "unknown"));
    } finally {
      setTimeout(()=>setStatus(""), 3000);
    }
  }

  async function loadFromBackend(id) {
    if (!id) {
      setStatus("Provide a projectId to load.");
      setTimeout(()=>setStatus(""), 2500);
      return;
    }
    try {
      setStatus("Loading...");
      const res = await axios.get(`http://localhost:4000/projects/${id}`);
      if (res.data && res.data.files) {
        setFiles(res.data.files);
        setActiveFile(Object.keys(res.data.files)[0] ?? null);
        setProjectId(id);
        setStatus("Loaded project " + id);
      } else {
        setStatus("Project not found.");
      }
    } catch (err) {
      console.error(err);
      setStatus("Load failed: " + (err.response?.data?.message || err.message));
    } finally {
      setTimeout(()=>setStatus(""), 3000);
    }
  }

  return (
    <div className="app-root">
      <header className="topbar">
        <h2>CipherStudio</h2>
        <div className="status">{status}</div>
      </header>

      <div className="workspace">
        <aside className="explorer">
          <FileExplorer
            files={files}
            activeFile={activeFile}
            onCreate={createFile}
            onDelete={deleteFile}
            onSelect={setActiveFile}
          />
          <ProjectControls
            projectId={projectId}
            onSave={saveToBackend}
            onLoad={loadFromBackend}
            setProjectIdLocal={setProjectId}
          />
        </aside>

        <main className="editor-area">
          {activeFile ? (
            <EditorPanel
              files={files}
              activeFile={activeFile}
              onChange={updateFileContent}
            />
          ) : (
            <div className="empty">No file open. Create a file to start.</div>
          )}
        </main>
      </div>
    </div>
  );
}
