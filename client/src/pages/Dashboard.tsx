
import { useEffect, useState } from "react";
import DOMPurify from "dompurify";
import { useAuth } from "../context/AuthContext";
import noteService from "../services/noteService";
import type { Note, NoteData } from "../types/note";
import RichTextEditor from "../components/RichTextEditor";

const Dashboard = () => {
  const { user, logout } = useAuth();

  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchNotes = async () => {
    try {
      const data = await noteService.getNotes();
      setNotes(data);
    } catch {
      setError("Unable to load your notes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  fetchNotes().catch(() => {
    setError("Unable to load your notes.");
    setLoading(false);
  });
}, []);

  const resetForm = () => {
    setTitle("");
    setContent("");
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

   const plainTextContent = DOMPurify.sanitize(content, {
  ALLOWED_TAGS: [],
  ALLOWED_ATTR: [],
}).trim();

if (!title.trim() || !plainTextContent) {
  setError("Please enter a title and some note content.");
  return;
}

    const noteData: NoteData = { title: title.trim(), content };

    setSaving(true);

    try {
      if (editingId) {
        await noteService.updateNote(editingId, noteData);
      } else {
        await noteService.createNote(noteData);
      }

      resetForm();
      await fetchNotes();
    } catch {
      setError("Unable to save your note. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (note: Note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await noteService.deleteNote(id);
      setNotes((previous) => previous.filter((note) => note._id !== id));
    } catch {
      setError("Unable to delete note.");
    }
  };

  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">N</div>
          <span>NoteSpace</span>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>
          <button className="sidebar-link active">
            <span>▤</span> All Notes
            <span className="sidebar-count">{notes.length}</span>
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="user-profile">
            <div className="avatar">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <div className="user-info">
              <strong>{user?.name}</strong>
              <span>{user?.email}</span>
            </div>
          </div>
          <button className="logout-button" onClick={logout}>
            Log out
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1>My Notes</h1>
            <p className="page-description">
              Keep your thoughts organized, all in one place.
            </p>
          </div>

          <div className="topbar-actions">
            <span className="notes-total">{notes.length} notes</span>
            <button
              className="primary-button"
              onClick={() => {
                resetForm();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              + New note
            </button>
          </div>
        </header>

        <section className="editor-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{editingId ? "EDITING" : "QUICK CAPTURE"}</p>
              <h2>{editingId ? "Update your note" : "Create a new note"}</h2>
            </div>
          </div>

          {error && <p className="error-message" role="alert">{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              className="title-input"
              type="text"
              placeholder="Give your note a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <div className="rich-editor">
              <RichTextEditor content={content} onChange={setContent} />
            </div>

            <div className="editor-actions">
              {editingId && (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
              <button className="primary-button" type="submit" disabled={saving}>
                {saving ? "Saving..." : editingId ? "Update note" : "Save note"}
              </button>
            </div>
          </form>
        </section>

        <section className="notes-section">
          <div className="notes-heading">
            <div>
              <p className="eyebrow">YOUR COLLECTION</p>
              <h2>All notes <span>({notes.length})</span></h2>
            </div>

            <input
              className="search-input"
              type="search"
              placeholder="Search notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search notes"
            />
          </div>

          {loading ? (
            <p className="empty-state">Loading your notes...</p>
          ) : filteredNotes.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✎</div>
              <h3>{search ? "No matching notes" : "Your space is empty"}</h3>
              <p>
                {search
                  ? "Try another search term."
                  : "Create your first note and capture your ideas."}
              </p>
            </div>
          ) : (
            <div className="notes-grid">
              {filteredNotes.map((note) => (
                <article className="note-card" key={note._id}>
                  <div className="note-card-top">
                    <span className="note-dot" />
                    <span className="note-date">
                      {new Date(note.updatedAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h3>{note.title}</h3>

                  <div
                    className="note-preview"
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(note.content),
                    }}
                  />

                  <div className="note-card-actions">
                    <button
                      className="text-button"
                      onClick={() => handleEdit(note)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-button delete-button"
                      onClick={() => handleDelete(note._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
