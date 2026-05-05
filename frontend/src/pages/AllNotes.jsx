import { useEffect, useState } from "react";
import { getNotes } from "../api/notesApi";
import NoteModal from "../components/NoteModal";
import "./AllNotes.css";

const AllNotes = () => {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
    }
  }, []);

  const fetchData = async () => {
    try {
      const data = await getNotes();
      console.log("ALL NOTES:", data);

      // safety check
      setNotes(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log("ERROR fetching notes:", error);
      setNotes([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // SAFE FILTER (prevents crash)
  const filteredNotes = notes.filter((note) => {
    const title = note?.title || "";
    return title.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="all-container">
      <h1>All Notes</h1>

      {/* SEARCH BOX */}
      <input
        className="search-box"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="notes-flex">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note) => (
            <div
              key={note._id}
              className="note-card"
              onClick={() => setSelectedNote(note)}
            >
              <h3>{note.title}</h3>
              <p>{note.content}</p>
            </div>
          ))
        ) : (
          <p>No notes found</p>
        )}
      </div>
      <NoteModal
  note={selectedNote}
  onClose={() => setSelectedNote(null)}
  refresh={fetchData}
/>

      
    </div>
  );
};

export default AllNotes;