import React, { useState } from 'react';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Menu,
  X,
  LogOut,
  Home,
  BookOpen,
  CheckSquare,
  BarChart3,
  Calendar,
  FileText,
  Brain,
  Briefcase,
  Settings,
  Zap,
  Users,
} from 'lucide-react';
import { AuthContext } from '../App';

const sidebarVariants = {
  hidden: { x: -300 },
  visible: { x: 0, transition: { duration: 0.3 } },
  exit: { x: -300, transition: { duration: 0.3 } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  if (!authContext || !authContext.user) {
    return null;
  }

  const handleLogout = () => {
    authContext.logout();
    navigate('/login');
  };

  const navItems = [
    { icon: Home, label: 'Dashboard', href: '/dashboard' },
    { icon: BookOpen, label: 'Attendance', href: '/attendance' },
    { icon: CheckSquare, label: 'Tasks', href: '/tasks' },
    { icon: Zap, label: 'GPA Calculator', href: '/gpa' },
    { icon: FileText, label: 'Notes', href: '/notes' },
    { icon: Calendar, label: 'Timetable', href: '/timetable' },
    { icon: BarChart3, label: 'Analytics', href: '/analytics' },
    { icon: Brain, label: 'AI Assistant', href: '/ai-assistant' },
    { icon: Briefcase, label: 'Placement', href: '/placement' },
    { icon: Settings, label: 'Profile', href: '/profile' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:fixed lg:left-0 lg:top-0 lg:h-screen lg:w-64 lg:flex lg:flex-col lg:bg-gradient-to-b lg:from-slate-900 lg:to-slate-950 lg:border-r lg:border-white/10 lg:z-40">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-6 border-b border-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-white text-lg">StudySphere</span>
          </div>
        </motion.div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.href);
              }}
              whileHover={{ x: 5 }}
              className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all group"
            >
              <item.icon className="w-5 h-5 group-hover:text-indigo-400" />
              <span className="text-sm font-medium">{item.label}</span>
            </motion.a>
          ))}
        </nav>

        {/* User Profile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 border-t border-white/10 space-y-4"
        >
          <div className="flex items-center gap-3 px-2">
            <img
              src={authContext.user.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
              alt={authContext.user.name}
              className="w-10 h-10 rounded-lg"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{authContext.user.name}</p>
              <p className="text-xs text-gray-400 truncate">{authContext.user.department}</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-all text-sm font-medium"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </motion.button>
        </motion.div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-gradient-to-r from-slate-900 to-slate-950 border-b border-white/10 flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-white text-base">StudySphere</span>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          {sidebarOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Menu className="w-6 h-6 text-white" />
          )}
        </motion.button>
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <motion.aside
          variants={sidebarVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="lg:hidden fixed left-0 top-16 bottom-0 w-64 bg-gradient-to-b from-slate-900 to-slate-950 border-r border-white/10 z-40 overflow-y-auto"
        >
          <nav className="p-4 space-y-2">
            {navItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.href);
                  setSidebarOpen(false);
                }}
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all group"
              >
                <item.icon className="w-5 h-5 group-hover:text-indigo-400" />
                <span className="text-sm font-medium">{item.label}</span>
              </motion.a>
            ))}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogout}
              className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-all text-sm font-medium"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </motion.button>
          </nav>
        </motion.aside>
      )}

      {/* Main Content */}
      <main className="lg:ml-64 pt-16 lg:pt-6 px-4 lg:px-8 py-6 lg:py-8">
        {children}
      </main>
    </div>
  );
}
