import { motion } from 'framer-motion';
import { Users, TrendingUp } from 'lucide-react';

export default function AttendanceWidget() {
  const attendanceData = [
    { subject: 'DSA', attended: 32, total: 35, percentage: 91 },
    { subject: 'Web Dev', attended: 28, total: 32, percentage: 88 },
    { subject: 'Database', attended: 30, total: 33, percentage: 91 },
  ];

  const averageAttendance = Math.round(
    attendanceData.reduce((sum, item) => sum + item.percentage, 0) / attendanceData.length
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Attendance Overview</h2>
        <Users className="w-5 h-5 text-blue-500" />
      </div>

      {/* Average Attendance */}
      <div className="mb-6 p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg border border-blue-200/50 dark:border-blue-500/20">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Average Attendance</span>
          <TrendingUp className="w-4 h-4 text-blue-500" />
        </div>
        <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{averageAttendance}%</p>
        <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
          {averageAttendance >= 75 ? '✅ Above 75% target' : '⚠️ Below 75% target'}
        </p>
      </div>

      {/* Subject-wise */}
      <div className="space-y-3">
        {attendanceData.map((item, index) => (
          <motion.div
            key={item.subject}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="space-y-1"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-gray-900 dark:text-white">{item.subject}</span>
              <span className="text-gray-600 dark:text-gray-400">{item.attended}/{item.total}</span>
            </div>
            <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.percentage}%` }}
                transition={{ delay: index * 0.05 + 0.2, duration: 0.8 }}
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.percentage}%</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
