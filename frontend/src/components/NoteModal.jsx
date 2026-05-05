import { useState, useEffect } from "react";
import { deleteNote, updateNote } from "../api/notesApi";
import "./NoteModal.css";

const NoteModal = ({ note, onClose, refresh }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // IMPORTANT: update state WHEN note changes
  useEffect(() => {
    if (note) {
      setTitle(note.title || "");
      setContent(note.content || "");
    }
  }, [note]);

  if (!note) return null;

  // DELETE
  const handleDelete = async () => {
    await deleteNote(note._id);
    onClose();
    refresh();
  };

  // UPDATE
  const handleUpdate = async () => {
    await updateNote(note._id, { title, content });
    setIsEditing(false);
    refresh();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>

        {/* VIEW MODE */}
        {!isEditing ? (
          <>
            <h2>{note.title}</h2>
            <p>{note.content}</p>

            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setIsEditing(true)}>Edit</button>
              <button onClick={handleDelete}>Delete</button>
            </div>
          </>
        ) : (
          <>
            {/* EDIT MODE */}
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={handleUpdate}>Save</button>
              <button onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          </>
        )}

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default NoteModal;