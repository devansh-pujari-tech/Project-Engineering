import React, { useState } from 'react';
import { Plus } from 'lucide-react';

export const TaskInput = ({ onAdd }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim());
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        className="input-field h-12"
      />
      <button type="submit" className="btn btn-primary h-12 w-12 rounded-lg">
        <Plus size={24} />
      </button>
    </form>
  );
};
