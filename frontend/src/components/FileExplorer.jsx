import React, { useState } from 'react';

function FileExplorer({ files, activeFile, onCreate, onDelete, onSelect }) {
  const [newName, setNewName] = useState("");

  function handleCreate(e) {
    e.preventDefault();
    if (!newName) return;
    onCreate(newName);
    setNewName("");
  }

  return (
    <div className="file-explorer">
      <div className="fe-header">Files</div>
      <ul className="file-list">
        {Object.keys(files).map(name => (
          <li
            key={name}
            className={name === activeFile ? "file-item active" : "file-item"}
            onClick={() => onSelect(name)}
          >
            <span className="filename">{name}</span>
            <button onClick={(e)=>{e.stopPropagation(); onDelete(name);}} className="del">✕</button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleCreate} className="create-form">
        <input
          placeholder="newFile.jsx"
          value={newName}
          onChange={(e)=>setNewName(e.target.value)}
        />
        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default FileExplorer;
