import React, { useState } from 'react';
import './ProjectControls.css';

function ProjectControls({ projectId, setProjectId, files, setStatus }) {
  const [input, setInput] = useState(projectId || '');
  const recentProjects = JSON.parse(localStorage.getItem("cipherstudio_recent") || "[]");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) {
      setStatus('Please enter a project ID');
      return;
    }
    setProjectId(input.trim());
    setStatus('Project ID updated: ' + input.trim());
    setTimeout(() => setStatus(''), 2000);
  };

  const handleLoad = (id) => {
    setInput(id);
    setProjectId(id);
    setStatus('Loaded project: ' + id);
    setTimeout(() => setStatus(''), 2000);
  };

  return (
    <div className="project-controls">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter project ID..."
        />
        <button type="submit">Save</button>
      </form>
      
      {recentProjects.length > 0 && (
        <div className="recent-projects">
          <h3>Recent Projects</h3>
          <ul>
            {recentProjects.map(id => (
              <li key={id}>
                <button onClick={() => handleLoad(id)}>{id}</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ProjectControls;
