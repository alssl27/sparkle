import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle2, Plus, Trash2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import Timer from './Timer';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

const CHEER_SOUND_URL = 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3';

export default function RoomDetail() {
  const { roomId } = useParams<{ roomId: string }>();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');

  const roomName = roomId?.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) || 'Room';

  // Load tasks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`tasks-${roomId}`);
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, [roomId]);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem(`tasks-${roomId}`, JSON.stringify(tasks));
  }, [tasks, roomId]);

  const addTask = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!newTask.trim()) return;
    const task: Task = {
      id: crypto.randomUUID(),
      text: newTask.trim(),
      completed: false,
    };
    setTasks([...tasks, task]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => {
      if (t.id === id && !t.completed) {
        // Celebrate!
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#34d399', '#6ee7b7']
        });
        const audio = new Audio(CHEER_SOUND_URL);
        audio.play().catch(e => console.log('Audio play blocked', e));
        return { ...t, completed: true };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-stone-800 p-6 md:p-12">
      <div className="max-w-2xl mx-auto">
        <header className="mb-12 flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-stone-500 hover:text-stone-800 transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium uppercase tracking-widest">Home</span>
          </Link>
          <div className="flex items-center gap-3">
            <Sparkles className="text-emerald-500" size={24} />
            <h1 className="text-4xl font-serif italic">{roomName}</h1>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-8">
          <Timer />

          <section className="bg-white rounded-3xl p-8 shadow-sm border border-stone-200">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-serif">Checklist</h2>
              <span className="text-xs font-mono text-stone-400 uppercase tracking-widest">
                {tasks.filter(t => t.completed).length} / {tasks.length} Done
              </span>
            </div>

            <form onSubmit={addTask} className="flex gap-2 mb-8">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Add a cleaning task..."
                className="flex-1 px-4 py-3 rounded-xl bg-stone-50 border border-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
              />
              <button
                type="submit"
                className="p-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
              >
                <Plus size={24} />
              </button>
            </form>

            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {tasks.map((task) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                      task.completed 
                        ? 'bg-emerald-50 border-emerald-100 opacity-75' 
                        : 'bg-white border-stone-100 hover:border-stone-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => toggleTask(task.id)}
                        disabled={task.completed}
                        className={`p-1 rounded-full transition-all ${
                          task.completed 
                            ? 'text-emerald-500' 
                            : 'text-stone-300 hover:text-emerald-400'
                        }`}
                      >
                        <CheckCircle2 size={24} fill={task.completed ? 'currentColor' : 'none'} />
                      </button>
                      <span className={`text-lg ${task.completed ? 'line-through text-stone-400' : 'text-stone-700'}`}>
                        {task.text}
                      </span>
                    </div>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="p-2 text-stone-300 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>

              {tasks.length === 0 && (
                <div className="text-center py-12 text-stone-400 italic font-serif">
                  No tasks added yet. Start by adding one above!
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
