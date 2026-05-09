import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Plus, Trash2 } from 'lucide-react';
import Layout from '../components/Layout';

interface TimeSlot {
  id: string;
  day: string;
  subject: string;
  startTime: string;
  endTime: string;
  classroom: string;
  color: string;
}

const colors = ['bg-blue-500', 'bg-purple-500', 'bg-pink-500', 'bg-green-500', 'bg-orange-500', 'bg-red-500'];
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const mockTimetable: TimeSlot[] = [
  { id: '1', day: 'Monday', subject: 'DSA', startTime: '09:00', endTime: '10:30', classroom: 'A-101', color: 'bg-blue-500' },
  { id: '2', day: 'Monday', subject: 'Web Dev', startTime: '11:00', endTime: '12:30', classroom: 'A-102', color: 'bg-purple-500' },
  { id: '3', day: 'Tuesday', subject: 'Database', startTime: '10:00', endTime: '11:30', classroom: 'A-103', color: 'bg-pink-500' },
];

export default function TimetablePage() {
  const [timetable, setTimetable] = useState<TimeSlot[]>(mockTimetable);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<TimeSlot>>({
    day: 'Monday',
    subject: '',
    startTime: '09:00',
    endTime: '10:30',
    classroom: '',
    color: colors[0],
  });

  const addSlot = () => {
    if (formData.subject && formData.classroom) {
      setTimetable([
        ...timetable,
        {
          id: Date.now().toString(),
          day: formData.day || 'Monday',
          subject: formData.subject,
          startTime: formData.startTime || '09:00',
          endTime: formData.endTime || '10:30',
          classroom: formData.classroom,
          color: formData.color || colors[0],
        },
      ]);
      setFormData({ day: 'Monday', subject: '', startTime: '09:00', endTime: '10:30', classroom: '', color: colors[0] });
      setShowForm(false);
    }
  };

  const deleteSlot = (id: string) => {
    setTimetable(timetable.filter(t => t.id !== id));
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Weekly Timetable 📅
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Organize your class schedule
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(!showForm)}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Class
          </motion.button>
        </motion.div>

        {/* Add Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Add New Class</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <select
                value={formData.day}
                onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                className="bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {days.map(d => (
                  <option key={d} value={d} className="bg-slate-900">{d}</option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Subject name"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <input
                type="text"
                placeholder="Classroom"
                value={formData.classroom}
                onChange={(e) => setFormData({ ...formData, classroom: e.target.value })}
                className="bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                className="bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <input
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                className="bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <select
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {colors.map(c => (
                  <option key={c} value={c} className="bg-slate-900">{c}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-3 mt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={addSlot}
                className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-2.5 rounded-lg font-semibold"
              >
                Add Class
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowForm(false)}
                className="flex-1 bg-gray-500/20 hover:bg-gray-500/30 text-gray-900 dark:text-white py-2.5 rounded-lg font-semibold"
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Timetable Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              {/* Header */}
              <div className="grid grid-cols-7 border-b border-white/20 bg-gradient-to-r from-slate-100/50 to-slate-50/50 dark:from-slate-800/50 dark:to-slate-700/50">
                <div className="px-4 py-3 font-bold text-gray-900 dark:text-white text-sm">Time</div>
                {days.map(day => (
                  <div key={day} className="px-4 py-3 font-bold text-gray-900 dark:text-white text-sm text-center border-l border-white/20">
                    {day}
                  </div>
                ))}
              </div>

              {/* Time slots */}
              {['09:00', '10:30', '12:00', '13:30', '15:00', '16:30'].map((time) => (
                <div key={time} className="grid grid-cols-7 border-b border-white/20 h-24">
                  <div className="px-4 py-3 text-xs font-medium text-gray-600 dark:text-gray-400 flex items-center">
                    {time}
                  </div>
                  {days.map(day => {
                    const slot = timetable.find(t => t.day === day && t.startTime === time);
                    return (
                      <div key={`${day}-${time}`} className="px-4 py-3 border-l border-white/20 flex items-center justify-center relative group">
                        {slot && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className={`${slot.color} bg-opacity-80 text-white rounded-lg p-3 w-full h-full flex flex-col justify-between group`}
                          >
                            <div>
                              <p className="text-xs font-bold">{slot.subject}</p>
                              <p className="text-xs opacity-90 flex items-center gap-1 mt-1">
                                <Clock className="w-3 h-3" />
                                {slot.startTime}-{slot.endTime}
                              </p>
                            </div>
                            <p className="text-xs opacity-75">{slot.classroom}</p>
                            <motion.button
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => deleteSlot(slot.id)}
                              className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 className="w-3 h-3" />
                            </motion.button>
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
