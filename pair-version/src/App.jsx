import React, { useState, useEffect } from 'react';
import { TaskInput } from './components/TaskInput';
import { TaskItem } from './components/TaskItem';
import { FilterBar } from './components/FilterBar';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('pair-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('pair-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (title) => {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">TaskFlow</h1>
          <p className="text-slate-500 font-medium whitespace-nowrap overflow-hidden text-ellipsis">Stay organized and productive.</p>
        </header>

        <section className="space-y-6">
          <TaskInput onAdd={handleAddTask} />
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-6">
            <FilterBar currentFilter={filter} onFilterChange={setFilter} />
            
            <div className="space-y-3">
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleToggleTask}
                    onDelete={handleDeleteTask}
                  />
                ))
              ) : (
                <div className="py-12 text-center rounded-xl bg-slate-50 border-2 border-dashed border-slate-200">
                  <p className="text-slate-400 font-medium">No tasks found</p>
                </div>
              )}
            </div>
            
            <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-sm font-medium text-slate-500">
              <span>{tasks.filter(t => !t.completed).length} tasks remaining</span>
              <span>Pair Programming Ed.</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
