import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageCircle, Lightbulb, Zap } from 'lucide-react';
import Layout from '../components/Layout';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

const aiResponses: { [key: string]: string } = {
  'dsa': 'Data Structures & Algorithms is crucial! Focus on: Arrays, Linked Lists, Trees, Graphs, Sorting, Searching. Try solving problems on LeetCode daily.',
  'web': 'For Web Development: Master HTML, CSS, JavaScript first. Then learn React, Node.js, Databases. Build projects to solidify concepts.',
  'study plan': 'Create a daily study plan: 2-3 hours focused study, 15 min breaks every hour, practice coding 1 hour daily, revise 30 mins before sleep.',
  'gpa': 'To improve GPA: Study consistently, attend all classes, start assignments early, ask for help when stuck, practice previous year papers.',
  'stress': 'Feeling stressed? Take short breaks, exercise daily, meditate, talk to friends. Remember: consistency > intensity. Take care of yourself!',
  'default': 'I\'m your AI study assistant! Ask me about study tips, subject explanations, study schedules, placement preparation, or anything academic!',
};

const quickSuggestions = [
  { icon: '📚', text: 'DSA Tips', query: 'dsa' },
  { icon: '🌐', text: 'Web Dev Guide', query: 'web' },
  { icon: '📅', text: 'Study Plan', query: 'study plan' },
  { icon: '⭐', text: 'Improve GPA', query: 'gpa' },
  { icon: '😌', text: 'Stress Relief', query: 'stress' },
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', content: 'Hey! 👋 I\'m your StudySphere AI Assistant. I\'m here to help you with study tips, subject explanations, study schedules, and anything else academic. How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (query: string = input) => {
    if (!query.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: query,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const queryLower = query.toLowerCase();
      let response = aiResponses.default;

      for (const [key, value] of Object.entries(aiResponses)) {
        if (queryLower.includes(key)) {
          response = value;
          break;
        }
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: response,
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 500);
  };

  return (
    <Layout>
      <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            AI Study Assistant 🤖
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Ask me anything about your studies, placement prep, or academic struggles
          </p>
        </motion.div>

        {/* Chat Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex-1 backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl overflow-hidden flex flex-col"
        >
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4 mt-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-6">What do you need help with?</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {quickSuggestions.map((suggestion, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => sendMessage(suggestion.query)}
                      className="backdrop-blur-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-200/50 dark:border-indigo-500/20 rounded-lg p-4 text-center hover:bg-indigo-500/30 transition-all"
                    >
                      <p className="text-2xl mb-2">{suggestion.icon}</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{suggestion.text}</p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-md lg:max-w-lg px-4 py-3 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-indigo-500 text-white rounded-br-none'
                      : 'bg-gray-200/50 dark:bg-slate-700/50 text-gray-900 dark:text-white rounded-bl-none'
                  }`}
                >
                  {message.role === 'ai' && (
                    <div className="flex items-center gap-2 mb-2">
                      <MessageCircle className="w-4 h-4" />
                      <span className="font-semibold text-xs">AI Assistant</span>
                    </div>
                  )}
                  <p className="text-sm">{message.content}</p>
                </div>
              </motion.div>
            ))}

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-gray-200/50 dark:bg-slate-700/50 px-4 py-3 rounded-lg rounded-bl-none">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="text-2xl"
                  >
                    ✨
                  </motion.div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-white/20 p-4 bg-gradient-to-t from-white/20 to-transparent dark:from-slate-900/20">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask me anything..."
                className="flex-1 bg-white/50 dark:bg-slate-700/50 border border-white/20 rounded-lg px-4 py-3 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => sendMessage()}
                className="bg-indigo-500 hover:bg-indigo-600 text-white p-3 rounded-lg transition-all"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {[
            { icon: Lightbulb, title: 'Pro Tip', text: 'Study in focused 25-min blocks with 5-min breaks (Pomodoro)' },
            { icon: Zap, title: 'Streak Goal', text: 'Maintain a 7-day study streak for better retention' },
            { icon: MessageCircle, title: 'Ask Anytime', text: 'You can ask about any subject, doubts, or study tips' },
          ].map((tip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-lg p-4 flex items-start gap-3"
            >
              <tip.icon className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm">{tip.title}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{tip.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Layout>
  );
}
