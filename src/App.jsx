import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('notes')) || [];
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  function saveNote() {
    if (!title.trim() || !content.trim()) {
      alert('Please enter title and note!');
      return;
    }

    if (editId !== null) {
      setNotes(notes.map(note =>
        note.id === editId
          ? { ...note, title, content }
          : note
      ));
      setEditId(null);
    } else {
      setNotes([
        { id: Date.now(), title, content },
        ...notes
      ]);
    }

    setTitle('');
    setContent('');
  }

  function editNote(note) {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note.id);
  }

  function deleteNote(id) {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(notes.filter(note => note.id !== id));
    }
  }

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>📝 My Notes</h1>
        <p>Organize your thoughts in one place</p>
      </header>

      <div className="container">
        <div className="note-form">
          <h2>{editId !== null ? 'Edit Note' : 'Create New Note'}</h2>

          <input
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Write your note here..."
            value={content}
            onChange={e => setContent(e.target.value)}
            rows="5"
          />

          <button className="save-btn" onClick={saveNote}>
            {editId !== null ? 'Update Note' : 'Add Note'}
          </button>

          {editId !== null && (
            <button
              className="cancel-btn"
              onClick={() => {
                setEditId(null);
                setTitle('');
                setContent('');
              }}
            >
              Cancel
            </button>
          )}
        </div>

        <div className="notes-section">
          <h2>My Notes ({notes.length})</h2>

          <input
            className="search"
            type="text"
            placeholder="🔍 Search notes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="notes-grid">
            {filteredNotes.length > 0 ? (
              filteredNotes.map(note => (
                <div className="note-card" key={note.id}>
                  <h3>{note.title}</h3>
                  <p>{note.content}</p>

                  <div className="actions">
                    <button onClick={() => editNote(note)}>
                      ✏️ Edit
                    </button>
                    <button onClick={() => deleteNote(note.id)}>
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="empty">
                {search ? 'No matching notes found.' : 'No notes yet. Create your first note!'}
              </p>
            )}
          </div>
        </div>
      </div>

      <footer>
        <p>Notes Management Application | Built with React.js</p>
      </footer>
    </div>
  );
}

export default App;