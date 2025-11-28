import { useState } from "react";
import "./App.css";

function App() {
  const [inputs, setInputs] = useState(["", "", ""]);
  const [notes, setNotes] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleInputChange = (index, value) => {
    const updated = [...inputs];
    updated[index] = value;
    setInputs(updated);
  };

  const addNote = (index) => {
    if (!inputs[index].trim()) return;

    if (editIndex === index) {
      const updatedNotes = [...notes];
      updatedNotes[index] = inputs[index];
      setNotes(updatedNotes);
      setEditIndex(null);
    } else {
      setNotes([...notes, inputs[index]]);
    }

    const updated = [...inputs];
    updated[index] = "";
    setInputs(updated);
  };

  const editNote = (index) => {
    setInputs([inputs[0], inputs[1], notes[index]]);
    setEditIndex(index);
  };

  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>Notes App</h1>

     
      <div className="input-grid">
        {inputs.map((value, i) => (
          <div className="input-box" key={i}>
            <input
              value={value}
              onChange={(e) => handleInputChange(i, e.target.value)}
              placeholder={`Type.... ${i + 1}`}
            />
            <button onClick={() => addNote(i)}>
              {editIndex === i ? "Update" : "Save"}
            </button>
          </div>
        ))}
      </div>

      
      <div className="notes-grid">
        {notes.map((note, index) => (
          <div className="note-card" key={index}>
            <div className="note-text">{note}</div>

            <div className="card-buttons">
              <button className="edit-btn" onClick={() => editNote(index)}>
                Edit
              </button>
              <button className="delete-btn" onClick={() => deleteNote(index)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
