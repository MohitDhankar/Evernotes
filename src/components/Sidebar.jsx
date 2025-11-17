import { useContext } from 'react';
import { NotesContext } from "../App.jsx";

const categories = ['All Notes', 'Work', 'Personal', 'Ideas'];

export default function Sidebar() {
  const { activeCategory, setActiveCategory } = useContext(NotesContext);

  return (
    <div className="w-48 bg-gray-100 p-4 flex flex-col space-y-2 h-full">
      <h2 className="font-bold text-lg">Categories</h2>
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => setActiveCategory(cat === 'All Notes' ? null : cat)}
          className={`text-left px-3 py-2 rounded w-full text-sm ${
            (cat === 'All Notes' && activeCategory === null) || activeCategory === cat
              ? 'bg-blue-500 text-white'
              : 'hover:bg-gray-200'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}