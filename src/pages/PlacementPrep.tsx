import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code, Target, BookOpen, CheckCircle2, Circle } from 'lucide-react';
import Layout from '../components/Layout';

interface Topic {
  id: string;
  name: string;
  completed: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
}

const mockTopics: { [key: string]: Topic[] } = {
  aptitude: [
    { id: '1', name: 'Number Systems', completed: true, difficulty: 'easy' },
    { id: '2', name: 'Percentages & Profit/Loss', completed: true, difficulty: 'medium' },
    { id: '3', name: 'Time & Work', completed: false, difficulty: 'medium' },
    { id: '4', name: 'Probability', completed: false, difficulty: 'hard' },
  ],
  coding: [
    { id: '5', name: 'Arrays & Strings', completed: true, difficulty: 'easy' },
    { id: '6', name: 'Trees & Graphs', completed: true, difficulty: 'hard' },
    { id: '7', name: 'Dynamic Programming', completed: false, difficulty: 'hard' },
    { id: '8', name: 'System Design', completed: false, difficulty: 'hard' },
  ],
};

const companies = [
  { name: 'Google', logo: '🔍', rating: 4.8, openings: 12 },
  { name: 'Microsoft', logo: '💻', rating: 4.7, openings: 8 },
  { name: 'Amazon', logo: '📦', rating: 4.6, openings: 15 },
  { name: 'Meta', logo: '👥', rating: 4.5, openings: 10 },
];

export default function PlacementPrep() {
  const [selectedTab, setSelectedTab] = useState<'aptitude' | 'coding'>('aptitude');
  const [topics, setTopics] = useState(mockTopics);

  const toggleTopic = (category: string, id: string) => {
    setTopics(prev => ({
      ...prev,
      [category]: prev[category as keyof typeof mockTopics].map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const completedCount = topics[selectedTab].filter(t => t.completed).length;
  const totalCount = topics[selectedTab].length;
  const progressPercentage = (completedCount / totalCount) * 100;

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
            Placement Preparation 💼
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Prepare for internships and full-time placements
          </p>
        </motion.div>

        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {[
            { icon: Code, label: 'Coding Problems', value: '127/200', color: 'from-blue-500 to-cyan-500' },
            { icon: Target, label: 'Aptitude Score', value: '85%', color: 'from-purple-500 to-pink-500' },
            { icon: Briefcase, label: 'Companies Tracked', value: '12', color: 'from-green-500 to-emerald-500' },
            { icon: BookOpen, label: 'Interview Prep', value: '42%', color: 'from-orange-500 to-yellow-500' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className={`backdrop-blur-xl bg-gradient-to-br ${stat.color}/10 border border-white/20 rounded-xl p-6`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
                <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Preparation Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Preparation Progress</h2>

          {/* Tabs */}
          <div className="flex gap-4 mb-6">
            {(['aptitude', 'coding'] as const).map(tab => (
              <motion.button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
                  selectedTab === tab
                    ? 'bg-indigo-500 text-white'
                    : 'bg-white/50 dark:bg-slate-700/50 text-gray-900 dark:text-white hover:bg-white/80'
                }`}
              >
                {tab === 'aptitude' ? '📊 Aptitude' : '💻 Coding'}
              </motion.button>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-gray-900 dark:text-white">Progress</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">{completedCount}/{totalCount}</span>
            </div>
            <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.8 }}
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-600"
              />
            </div>
            <p className="text-right text-xs text-gray-600 dark:text-gray-400 mt-2">{progressPercentage.toFixed(0)}%</p>
          </div>

          {/* Topics List */}
          <div className="space-y-3">
            {topics[selectedTab].map((topic, index) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                className="flex items-center gap-4 p-4 bg-white/50 dark:bg-slate-700/30 hover:bg-white/80 dark:hover:bg-slate-700/50 rounded-lg group transition-all"
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleTopic(selectedTab, topic.id)}
                >
                  {topic.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400 group-hover:text-indigo-500" />
                  )}
                </motion.button>

                <div className="flex-1">
                  <p className={`font-semibold transition-all ${topic.completed ? 'line-through text-gray-400' : 'text-gray-900 dark:text-white'}`}>
                    {topic.name}
                  </p>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  topic.difficulty === 'easy' ? 'bg-green-500/20 text-green-700 dark:text-green-400' :
                  topic.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400' :
                  'bg-red-500/20 text-red-700 dark:text-red-400'
                }`}>
                  {topic.difficulty.charAt(0).toUpperCase() + topic.difficulty.slice(1)}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Company Targets */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Target Companies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                whileHover={{ y: -5 }}
                className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6 text-center group hover:bg-white/80 dark:hover:bg-slate-800/80 transition-all"
              >
                <p className="text-5xl mb-3">{company.logo}</p>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{company.name}</h3>
                <div className="space-y-2 text-sm">
                  <p className="flex items-center justify-center gap-1 text-gray-600 dark:text-gray-400">
                    ⭐ {company.rating}
                  </p>
                  <p className="text-indigo-600 dark:text-indigo-400 font-semibold">
                    {company.openings} openings
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-4 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-600 dark:text-indigo-400 py-2 rounded-lg font-medium transition-all text-sm"
                >
                  Prepare
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
