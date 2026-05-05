import { useEffect, useState } from "react";
import { getNotes, createNote } from "../api/notesApi";
import NoteModal from "../components/NoteModal";
import "./Home.css";

const Home = () => {
  
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedNote, setSelectedNote] = useState(null); // ✅ added

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
    }
  }, []);

  // fetch last 5 notes
  const fetchData = async () => {
    const data = await getNotes();
    const lastFive = data.slice(-5).reverse();
    setNotes(lastFive);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // create note
  const handleCreate = async () => {
    if (!title || !content) return;

    await createNote({ title, content });

    setTitle("");
    setContent("");

    fetchData(); // refresh notes
  };

  return (
    <div className="home-container">
      <h1 className="title">Quicknotes</h1>

      {/* CREATE NOTE BOX */}
      <div className="create-box">
        <h4 className="homeh4">Add New Note</h4>
        <input
        className="homein"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
        className="hometx"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={handleCreate} className="homebu">Add Note</button>
      </div>

      {/* NOTES */}
      <h3 className="homere">Recent Notes</h3>

      <div className="notes-flex">
        {notes.map((note) => (
          <div
            key={note._id}
            className="note-card"
            onClick={() => setSelectedNote(note)} // ✅ added
          >
            <h3>{note.title}</h3>
            <p>{note.content}</p>
          </div>
        ))}
      </div>

      {/* ✅ MODAL */}
      <NoteModal
        note={selectedNote}
        onClose={() => setSelectedNote(null)}
        refresh={fetchData}
      />
    </div>
  );
};

export default Home;  