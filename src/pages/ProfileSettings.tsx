import { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, BookOpen, Calendar, Globe, Bell, Lock, Save } from 'lucide-react';
import { AuthContext } from '../App';
import Layout from '../components/Layout';

export default function ProfileSettings() {
  const authContext = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: authContext?.user?.name || '',
    email: authContext?.user?.email || '',
    department: authContext?.user?.department || '',
    year: authContext?.user?.year || '',
    bio: 'Passionate about coding and problem-solving',
    website: '',
    notifications: {
      email: true,
      taskReminders: true,
      classReminders: true,
      examAlerts: true,
    },
  });

  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'security'>('profile');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNotificationChange = (key: keyof typeof formData.notifications) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: !prev.notifications[key],
      },
    }));
  };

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
            Profile Settings ⚙️
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account and preferences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl overflow-hidden">
              <nav className="space-y-2 p-4">
                {[
                  { id: 'profile', label: 'Profile', icon: User },
                  { id: 'preferences', label: 'Preferences', icon: Bell },
                  { id: 'security', label: 'Security', icon: Lock },
                ].map((item) => (
                  <motion.button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all flex items-center gap-3 ${
                      activeTab === item.id
                        ? 'bg-indigo-500 text-white'
                        : 'text-gray-900 dark:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </motion.button>
                ))}
              </nav>
            </div>
          </motion.div>

          {/* Content Area */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3"
          >
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-8 space-y-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Profile Information</h2>

                {/* Profile Picture */}
                <div className="flex items-center gap-6">
                  <img
                    src={authContext?.user?.avatar}
                    alt={authContext?.user?.name}
                    className="w-20 h-20 rounded-full"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-semibold transition-all"
                  >
                    Change Avatar
                  </motion.button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Department
                      </label>
                      <select
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="Computer Science">Computer Science</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Mechanical">Mechanical</option>
                        <option value="Civil">Civil</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Academic Year
                      </label>
                      <select
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                        className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bio
                    </label>
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      rows={4}
                      className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Website (Optional)
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="https://yourwebsite.com"
                      className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <Save className="w-5 h-5" />
                  Save Changes
                </motion.button>
              </motion.div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-8 space-y-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Notification Preferences</h2>

                <div className="space-y-4">
                  {[
                    { key: 'email', label: 'Email Notifications', description: 'Receive email updates' },
                    { key: 'taskReminders', label: 'Task Reminders', description: 'Get notified about upcoming tasks' },
                    { key: 'classReminders', label: 'Class Reminders', description: 'Reminders before classes' },
                    { key: 'examAlerts', label: 'Exam Alerts', description: 'Important exam notifications' },
                  ].map((pref) => (
                    <div key={pref.key} className="flex items-center justify-between p-4 bg-white/30 dark:bg-slate-700/30 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{pref.label}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{pref.description}</p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleNotificationChange(pref.key as keyof typeof formData.notifications)}
                        className={`relative h-8 w-14 rounded-full transition-all ${
                          formData.notifications[pref.key as keyof typeof formData.notifications] ? 'bg-indigo-500' : 'bg-gray-300'
                        }`}
                      >
                        <motion.div
                          layout
                          className="absolute top-1 left-1 h-6 w-6 rounded-full bg-white"
                          animate={{
                            x: formData.notifications[pref.key as keyof typeof formData.notifications] ? 28 : 0,
                          }}
                        />
                      </motion.button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-8 space-y-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Security Settings</h2>

                <div className="space-y-4">
                  <div className="p-4 bg-blue-500/10 border border-blue-200/50 dark:border-blue-500/20 rounded-lg">
                    <p className="font-semibold text-blue-900 dark:text-blue-400 mb-2">✅ Your account is secure</p>
                    <p className="text-sm text-blue-800 dark:text-blue-300">Your password is encrypted and stored securely.</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <Lock className="w-5 h-5" />
                  Update Password
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
