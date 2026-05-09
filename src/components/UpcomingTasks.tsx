import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface Task {
  id: string;
  title: string;
  deadline: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  category: string;
}

const mockTasks: Task[] = [
  { id: '1', title: 'DSA Assignment - Binary Trees', deadline: 'Today', priority: 'high', completed: false, category: 'Assignment' },
  { id: '2', title: 'Math Quiz Revision', deadline: 'Tomorrow', priority: 'medium', completed: true, category: 'Exam' },
  { id: '3', title: 'Web Dev Project Phase 2', deadline: 'In 3 days', priority: 'high', completed: false, category: 'Assignment' },
  { id: '4', title: 'Physics Lab Report', deadline: 'In 5 days', priority: 'medium', completed: false, category: 'Lab' },
  { id: '5', title: 'Database Design Exercise', deadline: 'In 2 days', priority: 'low', completed: false, category: 'Assignment' },
];

const priorityColors = {
  high: 'text-red-500 bg-red-500/10',
  medium: 'text-yellow-500 bg-yellow-500/10',
  low: 'text-green-500 bg-green-500/10',
};

export default function UpcomingTasks() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Upcoming Tasks</h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">{tasks.length} items</span>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ x: 5 }}
            className="flex items-center gap-4 p-3 bg-white/50 dark:bg-slate-700/30 hover:bg-white/80 dark:hover:bg-slate-700/50 rounded-lg transition-all group"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleTask(task.id)}
              className="flex-shrink-0"
            >
              {task.completed ? (
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              ) : (
                <Circle className="w-5 h-5 text-gray-400 group-hover:text-indigo-500" />
              )}
            </motion.button>

            <div className="flex-1 min-w-0">
              <p className={`font-medium transition-all ${task.completed ? 'line-through text-gray-400' : 'text-gray-900 dark:text-white'}`}>
                {task.title}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs px-2 py-0.5 rounded ${priorityColors[task.priority]}`}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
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
              <Trash2 className="w-4 h-4 text-red-500" />
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
