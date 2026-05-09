import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Layout from '../components/Layout';

const studyHoursData = [
  { week: 'Week 1', hours: 12 },
  { week: 'Week 2', hours: 15 },
  { week: 'Week 3', hours: 18 },
  { week: 'Week 4', hours: 14 },
];

const attendanceData = [
  { subject: 'DSA', percentage: 91 },
  { subject: 'Web Dev', percentage: 88 },
  { subject: 'Database', percentage: 85 },
  { subject: 'OS', percentage: 92 },
];

const taskCompletionData = [
  { name: 'Completed', value: 65, fill: '#10b981' },
  { name: 'Pending', value: 35, fill: '#f59e0b' },
];

export default function AnalyticsPage() {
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
            Analytics Dashboard 📊
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Analyze your academic performance and progress
          </p>
        </motion.div>

        {/* Charts Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Study Hours Chart */}
          <motion.div
            whileHover={{ y: -5 }}
            className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Weekly Study Hours</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={studyHoursData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="week" stroke="rgba(255,255,255,0.6)" />
                <YAxis stroke="rgba(255,255,255,0.6)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="hours" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Attendance Chart */}
          <motion.div
            whileHover={{ y: -5 }}
            className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Subject-wise Attendance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="subject" stroke="rgba(255,255,255,0.6)" />
                <YAxis stroke="rgba(255,255,255,0.6)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="percentage" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* GPA Trend */}
          <motion.div
            whileHover={{ y: -5 }}
            className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">GPA Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={[
                { month: 'Jan', gpa: 3.6 },
                { month: 'Feb', gpa: 3.7 },
                { month: 'Mar', gpa: 3.75 },
                { month: 'Apr', gpa: 3.8 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.6)" />
                <YAxis stroke="rgba(255,255,255,0.6)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Line type="monotone" dataKey="gpa" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6' }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Task Completion */}
          <motion.div
            whileHover={{ y: -5 }}
            className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Task Completion Rate</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={taskCompletionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  dataKey="value"
                >
                  {taskCompletionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-gray-600 dark:text-gray-400">Completed: 65%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-gray-600 dark:text-gray-400">Pending: 35%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Total Study Hours', value: '59h', icon: '📚' },
            { label: 'Avg Attendance', value: '89%', icon: '✅' },
            { label: 'Tasks Completed', value: '47/72', icon: '✔️' },
            { label: 'Current GPA', value: '3.8', icon: '⭐' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6 text-center"
            >
              <p className="text-3xl mb-2">{stat.icon}</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Layout>
  );
}
