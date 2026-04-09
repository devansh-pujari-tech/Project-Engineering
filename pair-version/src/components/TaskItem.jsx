import React from 'react';
import { Check, Trash2, Circle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const TaskItem = ({ task, onToggle, onDelete }) => {
  return (
    <div className="group flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
      <div className="flex items-center gap-3 flex-1">
        <button
          onClick={() => onToggle(task.id)}
          className={cn(
            "p-1 rounded-full border-2 transition-colors",
            task.completed 
              ? "bg-primary-500 border-primary-500 text-white" 
              : "border-slate-200 text-transparent hover:border-primary-400"
          )}
        >
          {task.completed ? <Check size={14} strokeWidth={3} /> : <Circle size={14} />}
        </button>
        <span className={cn(
          "text-sm font-medium transition-all duration-300",
          task.completed ? "text-slate-400 line-through" : "text-slate-700"
        )}>
          {task.title}
        </span>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="text-slate-300 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50 opacity-0 group-hover:opacity-100"
        aria-label="Delete task"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};
