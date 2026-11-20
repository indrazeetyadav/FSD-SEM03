import { useState } from "react";
import "./App.css";

const notes = [
  {
    id: 1,
    title: "Data Structures",
    subject: "DSA",
    content:
      "Data Structure is a way of organizing and storing data so that it can be accessed efficiently.",
  },
  {
    id: 2,
    title: "Operating System",
    subject: "OS",
    content:
      "An Operating System manages computer hardware and provides services to application programs.",
  },
  {
    id: 3,
    title: "Computer Networks",
    subject: "CN",
    content:
      "A computer network is a collection of interconnected computers that communicate with each other.",
  },
  {
    id: 4,
    title: "Object Oriented Programming",
    subject: "OOP",
    content:
      "OOP is a programming paradigm based on objects and classes.",
  },
  {
    id: 5,
    title: "Database Management System",
    subject: "DBMS",
    content:
      "DBMS is software used to create, manage and manipulate databases efficiently.",
  },
];

function App() {
  const [search, setSearch] = useState("");

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.subject.toLowerCase().includes(search.toLowerCase())
  );

  const downloadNote = (note) => {
    const text = `${note.title}\n\nSubject: ${note.subject}\n\n${note.content}`;

    const blob = new Blob([text], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${note.title}.txt`;

    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <header>
        <h1>Notes Portal App</h1>

      </header>

      <main>
        <div className="search-box">
          <span>🔍</span>

          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Notes appear only after searching */}
        {search.trim() !== "" && (
          <div className="notes-container">
            {filteredNotes.length > 0 ? (
              filteredNotes.map((note) => (
                <div className="note-card" key={note.id}>
                  <div>
                    <span className="subject">{note.subject}</span>

                    <h3>{note.title}</h3>

                    <p>{note.content}</p>
                  </div>

                  <button onClick={() => downloadNote(note)}>
                    📥 Download
                  </button>
                </div>
              ))
            ) : (
              <div className="no-result">
                <h3>No notes found</h3>
                <p>Try searching for another subject or note.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;