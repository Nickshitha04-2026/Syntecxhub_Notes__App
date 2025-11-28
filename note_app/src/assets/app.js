return (
  <div className="container">
    <h1>Notes App</h1>

    <ul className="notes-list">
      {notes.map((note, index) => (
        <li key={index}>
          <span>{note}</span>

          <div className="buttons">
            <button className="edit" onClick={() => handleEdit(index)}>
              Edit
            </button>
            <button className="delete" onClick={() => handleDelete(index)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>

    <div className="input-box">
      <input
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your note..."
      />
      <button onClick={handleAdd}>
        {editIndex !== null ? "Update" : "Add"}
      </button>
    </div>
  </div>
);
