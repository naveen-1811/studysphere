import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Filter, CheckCircle2, Circle, Trash2 } from 'lucide-react';
import Layout from '../components/Layout';

interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  priority: 'high' | 'medium' | 'low';
  category: 'assignment' | 'exam' | 'lab' | 'personal';
  completed: boolean;
}

const mockTasks: Task[] = [
  { id: '1', title: 'Complete DSA Assignment', description: 'Binary Trees and BST', deadline: '2024-01-25', priority: 'high', category: 'assignment', completed: false },
  { id: '2', title: 'Math Quiz', description: 'Calculus Chapter 5-7', deadline: '2024-01-26', priority: 'high', category: 'exam', completed: false },
  { id: '3', title: 'Web Dev Project', description: 'React Dashboard', deadline: '2024-01-28', priority: 'medium', category: 'assignment', completed: false },
];

const categoryColors = {
  assignment: 'bg-blue-500/20 text-blue-700 dark:text-blue-400',
  exam: 'bg-red-500/20 text-red-700 dark:text-red-400',
  lab: 'bg-purple-500/20 text-purple-700 dark:text-purple-400',
  personal: 'bg-green-500/20 text-green-700 dark:text-green-400',
};

const priorityColors = {
  high: 'text-red-500',
  medium: 'text-yellow-500',
  low: 'text-green-500',
};

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    if (selectedCategory !== 'all') return t.category === selectedCategory;
    return true;
  });

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Task Manager ✅
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Organize and track your academic tasks
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6">
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Total Tasks</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{tasks.length}</p>
          </div>
          <div className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6">
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Completed</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">{tasks.filter(t => t.completed).length}</p>
          </div>
          <div className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6">
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Pending</p>
            <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{tasks.filter(t => !t.completed).length}</p>
          </div>
        </motion.div>

        {/* Filters & Add Task */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6"
        >
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'all' ? 'bg-indigo-500 text-white' : 'bg-white/50 dark:bg-slate-700/50 text-gray-900 dark:text-white hover:bg-white/80'}`}
              >
                All Tasks
              </button>
              <button
                onClick={() => setFilter('active')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'active' ? 'bg-indigo-500 text-white' : 'bg-white/50 dark:bg-slate-700/50 text-gray-900 dark:text-white hover:bg-white/80'}`}
              >
                Active
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'completed' ? 'bg-indigo-500 text-white' : 'bg-white/50 dark:bg-slate-700/50 text-gray-900 dark:text-white hover:bg-white/80'}`}
              >
                Completed
              </button>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full lg:w-auto bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Task
            </motion.button>
          </div>
        </motion.div>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-8 text-center"
            >
              <p className="text-gray-600 dark:text-gray-400">No tasks found</p>
            </motion.div>
          ) : (
            filteredTasks.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 5 }}
                className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6 group hover:bg-white/80 dark:hover:bg-slate-800/80 transition-all"
              >
                <div className="flex items-start gap-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleTask(task.id)}
                    className="flex-shrink-0 mt-1"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-400 group-hover:text-indigo-500" />
                    )}
                  </motion.button>

                  <div className="flex-1 min-w-0">
                    <p className={`text-lg font-semibold transition-all ${task.completed ? 'line-through text-gray-400' : 'text-gray-900 dark:text-white'}`}>
                      {task.title}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{task.description}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className={`px-2.5 py-1 rounded text-xs font-medium ${categoryColors[task.category]}`}>
                        {task.category.charAt(0).toUpperCase() + task.category.slice(1)}
                      </span>
                      <span className={`text-xs font-bold ${priorityColors[task.priority]}`}>
                        {task.priority.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">{task.deadline}</span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => deleteTask(task.id)}
                    className="flex-shrink-0 p-2 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 rounded transition-all"
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </motion.button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
