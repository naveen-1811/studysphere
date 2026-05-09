import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, BookOpen, Clock, Target, Users, TrendingUp } from 'lucide-react';
import { AuthContext } from '../App';
import Layout from '../components/Layout';
import DashboardCard from '../components/DashboardCard';
import UpcomingTasks from '../components/UpcomingTasks';
import AttendanceWidget from '../components/AttendanceWidget';
import StudyHoursChart from '../components/StudyHoursChart';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Dashboard() {
  const authContext = useContext(AuthContext);

  if (!authContext || !authContext.user) {
    return null;
  }

  const dashboardStats = [
    {
      title: 'Today\'s Tasks',
      value: '5',
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
      lightColor: 'bg-blue-500/20'
    },
    {
      title: 'Attendance',
      value: '85%',
      icon: Users,
      color: 'from-green-500 to-emerald-500',
      lightColor: 'bg-green-500/20'
    },
    {
      title: 'Study Hours',
      value: '12.5h',
      icon: Clock,
      color: 'from-orange-500 to-yellow-500',
      lightColor: 'bg-orange-500/20'
    },
    {
      title: 'Current GPA',
      value: '3.8',
      icon: Target,
      color: 'from-purple-500 to-pink-500',
      lightColor: 'bg-purple-500/20'
    },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-2"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Welcome back, {authContext.user.name}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here's your academic overview for today
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {dashboardStats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group"
            >
              <DashboardCard
                title={stat.title}
                value={stat.value}
                icon={stat.icon}
                gradient={stat.color}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Left Column - Tasks & Study Hours */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2 space-y-6"
          >
            {/* Upcoming Tasks */}
            <motion.div
              whileHover={{ y: -5 }}
              className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden"
            >
              <UpcomingTasks />
            </motion.div>

            {/* Study Hours Chart */}
            <motion.div
              whileHover={{ y: -5 }}
              className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 dark:border-white/10 rounded-2xl shadow-xl p-6"
            >
              <StudyHoursChart />
            </motion.div>
          </motion.div>

          {/* Right Column - Attendance & Quick Stats */}
          <motion.div
            variants={itemVariants}
            className="space-y-6"
          >
            {/* Attendance Widget */}
            <motion.div
              whileHover={{ y: -5 }}
              className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden"
            >
              <AttendanceWidget />
            </motion.div>

            {/* Productivity Streak */}
            <motion.div
              whileHover={{ y: -5 }}
              className="backdrop-blur-xl bg-gradient-to-br from-orange-500/20 to-pink-500/20 dark:from-orange-500/10 dark:to-pink-500/10 border border-orange-200/50 dark:border-orange-500/20 rounded-2xl shadow-xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Productivity Streak
                </h3>
                <TrendingUp className="w-5 h-5 text-orange-500" />
              </div>
              <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                7 Days
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Keep it up! You're on fire 🔥
              </p>
            </motion.div>

            {/* AI Recommendation */}
            <motion.div
              whileHover={{ y: -5 }}
              className="backdrop-blur-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 dark:from-indigo-500/10 dark:to-purple-500/10 border border-indigo-200/50 dark:border-indigo-500/20 rounded-2xl shadow-xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  AI Recommendation
                </h3>
                <BarChart3 className="w-5 h-5 text-indigo-500" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Focus on DSA revision. You've been consistent with coding practice!
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </Layout>
  );
}
