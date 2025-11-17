import { formatDate } from '../utils/helpers';

export default function NoteCard({ note, onEdit, onDelete }) {
  const isDuplicate = note.isDuplicate;

  return (
    <div
      className="bg-white p-4 rounded shadow hover:shadow-md transition cursor-pointer border border-gray-200 flex flex-col h-full"
      onClick={() => onEdit(note)}
    >
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-lg mb-1 flex-grow mr-2">
          {note.title}
          {isDuplicate && (
            <span className="ml-2 text-xs px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded">
              Duplicate
            </span>
          )}
        </h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(note.id);
          }}
          className="text-red-500 hover:text-red-700 flex-shrink-0"
          aria-label="Delete note"
        >
          ✕
        </button>
      </div>
      <p className="text-gray-600 text-sm mb-3 line-clamp-3 flex-grow">{note.description}</p>
      <div className="flex justify-between text-xs text-gray-500">
        <span>{note.category}</span>
        <span>{formatDate(note.createdAt)}</span>
      </div>
    </div>
  );
}