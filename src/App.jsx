import { useState, useEffect, createContext } from 'react';
import initialNotes from './data/notes.json';
import Sidebar from './components/Sidebar';
import NoteCard from './components/NoteCard';
import NoteFormModal from './components/NoteFormModal';

export const NotesContext = createContext();

export default function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes');
    return saved ? JSON.parse(saved) : initialNotes;
  });

  const [activeCategory, setActiveCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const handleEditNote = (note) => {
    setNoteToEdit(note);
    setIsModalOpen(true);
  };

  const handleDeleteNote = (id) => {
    if (showDeleteConfirm === id) {
      setNotes(notes.filter(note => note.id !== id));
      setShowDeleteConfirm(null);
    } else {
      setShowDeleteConfirm(id);
    }
  };

  const filteredNotes = activeCategory
    ? notes.filter(note => note.category === activeCategory)
    : notes;

  const notesWithFlags = filteredNotes.map(note => {
    const sameCat = notes.filter(n => n.category === note.category);
    const duplicates = sameCat.filter(n => n.title === note.title);
    return { ...note, isDuplicate: duplicates.length > 1 };
  });

  return (
    <NotesContext.Provider value={{ notes, setNotes, activeCategory, setActiveCategory }}>
      <div className="flex flex-col md:flex-row h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 p-4 overflow-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">
              {activeCategory || 'All Notes'}
            </h1>
            <button
              onClick={() => {
                setNoteToEdit(null);
                setIsModalOpen(true);
              }}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              + New Note
            </button>
          </div>

          {filteredNotes.length === 0 ? (
            <p className="text-gray-500">No notes found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {notesWithFlags.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={handleEditNote}
                  onDelete={handleDeleteNote}
                />
              ))}
            </div>
          )}

          {showDeleteConfirm && (
            <div className="fixed bottom-4 right-4 bg-yellow-100 text-yellow-800 px-4 py-2 rounded shadow-md animate-pulse">
              Click delete again to confirm
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <NoteFormModal
          noteToEdit={noteToEdit}
          onClose={() => {
            setIsModalOpen(false);
            setNoteToEdit(null);
          }}
        />
      )}
    </NotesContext.Provider>
  );
}