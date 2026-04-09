import React from 'react';
import { clsx } from 'clsx';

export const FilterBar = ({ currentFilter, onFilterChange }) => {
  const filters = ['All', 'Active', 'Completed'];

  return (
    <div className="flex bg-slate-200/50 p-1 rounded-xl">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={clsx(
            "flex-1 py-2 text-xs font-bold rounded-lg transition-all uppercase tracking-wider",
            currentFilter === filter
              ? "bg-white text-primary-600 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          )}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};
