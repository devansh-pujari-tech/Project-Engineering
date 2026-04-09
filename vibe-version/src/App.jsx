import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, Circle, ListFilter } from 'lucide-react';

const App = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('vibe-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('vibe-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: input, completed: false }]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8 bg-blue-600">
          <h1 className="text-3xl font-bold text-white mb-2">Vibe Tasks</h1>
          <p className="text-blue-100 italic text-sm">"Just build it" Edition</p>
        </div>
        
        <div className="p-6">
          <form onSubmit={addTask} className="flex gap-2 mb-8">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-3 border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none transition-all"
            />
            <button 
              type="submit"
              className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus size={24} />
            </button>
          </form>

          <div className="flex justify-around mb-6 bg-slate-100 p-1 rounded-xl">
            {['All', 'Active', 'Completed'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-1 py-1.5 px-4 rounded-lg text-sm font-medium transition-all ${
                  filter === f ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredTasks.map(task => (
              <div 
                key={task.id}
                className="group flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-all animate-in fade-in slide-in-from-top-2"
              >
                <button 
                  onClick={() => toggleTask(task.id)}
                  className={`transition-colors ${task.completed ? 'text-green-500' : 'text-slate-300 group-hover:text-blue-400'}`}
                >
                  {task.completed ? <CheckCircle size={22} /> : <Circle size={22} />}
                </button>
                <span className={`flex-1 text-slate-700 ${task.completed ? 'line-through text-slate-400' : ''}`}>
                  {task.title}
                </span>
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
            {filteredTasks.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-slate-400 text-sm">No tasks here yet!</p>
              </div>
            )}
          </div>
        </div>
        
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {tasks.filter(t => !t.completed).length} Tasks Left
          </span>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <div className="w-2 h-2 rounded-full bg-blue-300"></div>
            <div className="w-2 h-2 rounded-full bg-blue-100"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
