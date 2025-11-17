import { format } from 'date-fns';

export const formatDate = (dateString) => {
  return format(new Date(dateString), 'MMM d, yyyy');
};

export const getUniqueTitle = (title, category, notes) => {
  if (!title.trim()) return 'Untitled';
  
  const sameCategoryNotes = notes.filter(note => note.category === category);
  const duplicates = sameCategoryNotes.filter(note => note.title === title);
  
  if (duplicates.length === 0) return title;
  
  return `${title} (${duplicates.length})`;
};