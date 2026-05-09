import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, BarChart3 } from 'lucide-react';
import Layout from '../components/Layout';

interface Subject {
  id: string;
  name: string;
  grade: string;
  credits: number;
}

const gradePoints: { [key: string]: number } = {
  'A+': 4.0, 'A': 4.0, 'A-': 3.7,
  'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0, 'F': 0.0,
};

export default function GPACalculator() {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: '1', name: 'DSA', grade: 'A', credits: 4 },
    { id: '2', name: 'Web Development', grade: 'A-', credits: 3 },
    { id: '3', name: 'Database Systems', grade: 'B+', credits: 3 },
  ]);

  const calculateGPA = () => {
    let totalPoints = 0;
    let totalCredits = 0;

    subjects.forEach(subject => {
      const points = gradePoints[subject.grade] || 0;
      totalPoints += points * subject.credits;
      totalCredits += subject.credits;
    });

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
  };

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { id: Date.now().toString(), name: '', grade: 'A', credits: 4 }
    ]);
  };

  const updateSubject = (id: string, field: keyof Subject, value: string | number) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const gpa = parseFloat(calculateGPA());
  const totalCredits = subjects.reduce((sum, s) => sum + s.credits, 0);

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
            GPA Calculator 📊
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Calculate and track your CGPA
          </p>
        </motion.div>

        {/* GPA Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="backdrop-blur-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 dark:from-indigo-500/10 dark:to-purple-500/10 border border-indigo-200/50 dark:border-indigo-500/20 rounded-2xl p-8 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">Your Current GPA</p>
          <motion.p
            key={gpa}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-6xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4"
          >
            {gpa.toFixed(2)}
          </motion.p>
          <div className="flex items-center justify-center gap-4 text-gray-600 dark:text-gray-400">
            <span>Total Credits: <strong>{totalCredits}</strong></span>
            <span>•</span>
            <span>Subjects: <strong>{subjects.length}</strong></span>
          </div>
        </motion.div>

        {/* Grade Scale Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {['A+ (4.0)', 'A (4.0)', 'B+ (3.3)', 'B (3.0)', 'B- (2.7)', 'C+ (2.3)', 'C (2.0)', 'D (1.0)'].map((grade) => (
            <div key={grade} className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-lg p-3 text-center">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{grade}</p>
            </div>
          ))}
        </motion.div>

        {/* Subjects */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Subjects</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={addSubject}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all"
            >
              <Plus className="w-5 h-5" />
              Add Subject
            </motion.button>
          </div>

          {subjects.map((subject, index) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6 group hover:bg-white/80 dark:hover:bg-slate-800/80 transition-all"
            >
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Subject Name
                  </label>
                  <input
                    type="text"
                    value={subject.name}
                    onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                    placeholder="e.g., Data Structures"
                    className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-3 py-2 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Grade
                  </label>
                  <select
                    value={subject.grade}
                    onChange={(e) => updateSubject(subject.id, 'grade', e.target.value)}
                    className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {Object.keys(gradePoints).map(g => (
                      <option key={g} value={g} className="bg-slate-900">{g}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Credits
                  </label>
                  <input
                    type="number"
                    value={subject.credits}
                    onChange={(e) => updateSubject(subject.id, 'credits', parseInt(e.target.value) || 0)}
                    className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex items-end">
                  <div className="text-center flex-1">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">Points</p>
                    <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                      {(gradePoints[subject.grade] * subject.credits).toFixed(1)}
                    </p>
                  </div>
                </div>

                <div className="flex items-end">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => deleteSubject(subject.id)}
                    className="w-full p-2.5 hover:bg-red-500/20 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5 text-red-500 mx-auto" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Layout>
  );
}
