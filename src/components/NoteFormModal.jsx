import { useState, useContext } from 'react';
import { NotesContext } from "../App.jsx";
import { getUniqueTitle } from '../utils/helpers';

const categories = ['Work', 'Personal', 'Ideas'];

export default function NoteFormModal({ noteToEdit, onClose }) {
  const { notes, setNotes } = useContext(NotesContext);
  
  const [title, setTitle] = useState(noteToEdit?.title || '');
  const [description, setDescription] = useState(noteToEdit?.description || '');
  const [category, setCategory] = useState(noteToEdit?.category || 'Work');

  const handleSubmit = (e) => {
    e.preventDefault();
    const now = new Date().toISOString();

    if (noteToEdit) {
      const updatedNotes = notes.map(note =>
        note.id === noteToEdit.id
          ? { ...note, title, description, category }
          : note
      );
      setNotes(updatedNotes);
    } else {
      const uniqueTitle = getUniqueTitle(title, category, notes);
      const newNote = {
        id: Date.now(),
        title: uniqueTitle,
        description,
        category,
        createdAt: now,
      };
      setNotes([...notes, newNote]);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">
          {noteToEdit ? 'Edit Note' : 'Create Note'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="Note title..."
              required
            />
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded px-3 py-2 h-32"
              placeholder="Write your note..."
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded px-3 py-2"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              {noteToEdit ? 'Update' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}