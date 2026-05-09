import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, TrendingUp } from 'lucide-react';
import Layout from '../components/Layout';

interface Subject {
  id: string;
  name: string;
  attended: number;
  total: number;
  percentage: number;
}

const mockSubjects: Subject[] = [
  { id: '1', name: 'Data Structures & Algorithms', attended: 32, total: 35, percentage: 91 },
  { id: '2', name: 'Web Development', attended: 28, total: 32, percentage: 88 },
  { id: '3', name: 'Database Systems', attended: 30, total: 33, percentage: 91 },
  { id: '4', name: 'Operating Systems', attended: 25, total: 35, percentage: 71 },
];

export default function AttendancePage() {
  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects);
  const [newSubject, setNewSubject] = useState('');

  const addSubject = () => {
    if (newSubject.trim()) {
      const subject: Subject = {
        id: Date.now().toString(),
        name: newSubject,
        attended: 0,
        total: 1,
        percentage: 0,
      };
      setSubjects([...subjects, subject]);
      setNewSubject('');
    }
  };

  const updateAttendance = (id: string, attended: number, total: number) => {
    setSubjects(subjects.map(s =>
      s.id === id
        ? { ...s, attended, total, percentage: Math.round((attended / total) * 100) }
        : s
    ));
  };

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const calculateRequiredClasses = (currentAttended: number, currentTotal: number, targetPercentage: number = 75) => {
    let classesNeeded = 0;
    let tempAttended = currentAttended;
    let tempTotal = currentTotal;

    while ((tempAttended / tempTotal) * 100 < targetPercentage) {
      tempAttended += 1;
      tempTotal += 1;
      classesNeeded += 1;
    }

    return classesNeeded;
  };

  const averageAttendance = Math.round(
    subjects.reduce((sum, s) => sum + s.percentage, 0) / subjects.length
  );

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
            Attendance Tracker 📚
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor and manage your class attendance
          </p>
        </motion.div>

        {/* Summary Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-400">Total Subjects</span>
              <TrendingUp className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{subjects.length}</p>
          </div>

          <div className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-400">Average Attendance</span>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{averageAttendance}%</p>
          </div>

          <div className={`backdrop-blur-xl border rounded-xl p-6 ${averageAttendance >= 75 ? 'bg-green-500/10 border-green-200/50 dark:border-green-500/20' : 'bg-red-500/10 border-red-200/50 dark:border-red-500/20'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-400">Status</span>
              <TrendingUp className={`w-5 h-5 ${averageAttendance >= 75 ? 'text-green-500' : 'text-red-500'}`} />
            </div>
            <p className={`text-2xl font-bold ${averageAttendance >= 75 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {averageAttendance >= 75 ? '✅ Good' : '⚠️ At Risk'}
            </p>
          </div>
        </motion.div>

        {/* Add Subject */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6"
        >
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Add Subject</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addSubject()}
              placeholder="Enter subject name..."
              className="flex-1 bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={addSubject}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all"
            >
              <Plus className="w-5 h-5" />
              Add
            </motion.button>
          </div>
        </motion.div>

        {/* Subjects List */}
        <div className="space-y-4">
          {subjects.map((subject, index) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              whileHover={{ y: -2 }}
              className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{subject.name}</h3>
                    <p className={`text-sm font-semibold mt-1 ${subject.percentage >= 75 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {subject.percentage}%
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => deleteSubject(subject.id)}
                    className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </motion.button>
                </div>

                {/* Attendance Inputs */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Classes Attended
                    </label>
                    <input
                      type="number"
                      value={subject.attended}
                      onChange={(e) => updateAttendance(subject.id, parseInt(e.target.value) || 0, subject.total)}
                      className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Total Classes
                    </label>
                    <input
                      type="number"
                      value={subject.total}
                      onChange={(e) => updateAttendance(subject.id, subject.attended, parseInt(e.target.value) || 1)}
                      className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${subject.percentage}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full ${subject.percentage >= 75 ? 'bg-green-500' : 'bg-red-500'}`}
                  />
                </div>

                {/* Prediction */}
                {subject.percentage < 75 && (
                  <div className="bg-yellow-500/10 border border-yellow-200/50 dark:border-yellow-500/20 rounded-lg p-3">
                    <p className="text-sm text-yellow-700 dark:text-yellow-400">
                      📌 You need to attend <strong>{calculateRequiredClasses(subject.attended, subject.total)}</strong> more classes to maintain 75% attendance
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
