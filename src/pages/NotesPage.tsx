import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, Download, Trash2, Search } from 'lucide-react';
import Layout from '../components/Layout';

interface Note {
  id: string;
  title: string;
  subject: string;
  uploadDate: string;
  fileSize: string;
}

const mockNotes: Note[] = [
  { id: '1', title: 'DSA - Binary Trees', subject: 'Data Structures', uploadDate: '2024-01-20', fileSize: '2.4 MB' },
  { id: '2', title: 'Web Dev - React Hooks', subject: 'Web Development', uploadDate: '2024-01-19', fileSize: '1.8 MB' },
  { id: '3', title: 'Database - Normalization', subject: 'Database Systems', uploadDate: '2024-01-18', fileSize: '3.1 MB' },
];

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(mockNotes);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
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
            Study Notes 📝
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Organize and manage your digital notes
          </p>
        </motion.div>

        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="backdrop-blur-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-200/50 dark:border-indigo-500/20 rounded-2xl p-8 text-center"
        >
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-full bg-indigo-500/20 flex items-center justify-center">
              <Upload className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Upload Notes</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Drag and drop your PDF or image files here
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold transition-all inline-block"
          >
            Choose Files
          </motion.button>
        </motion.div>

        {/* Search & Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between"
        >
          <div className="relative flex-1 max-w-md w-full">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-lg pl-10 pr-4 py-2.5 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="text-gray-600 dark:text-gray-400">
            {filteredNotes.length} notes found
          </div>
        </motion.div>

        {/* Notes Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredNotes.map((note, index) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              whileHover={{ y: -5 }}
              className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-6 group hover:bg-white/80 dark:hover:bg-slate-800/80 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="h-12 w-12 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => deleteNote(note.id)}
                  className="p-2 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 rounded transition-all"
                >
                  <Trash2 className="w-5 h-5 text-red-500" />
                </motion.button>
              </div>

              <h3 className="font-bold text-gray-900 dark:text-white mb-2">{note.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{note.subject}</p>

              <div className="space-y-2 text-xs text-gray-500 dark:text-gray-500 mb-4">
                <p>📅 {note.uploadDate}</p>
                <p>📊 {note.fileSize}</p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-600 dark:text-indigo-400 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-all text-sm"
              >
                <Download className="w-4 h-4" />
                Download
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {filteredNotes.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="backdrop-blur-xl bg-white/50 dark:bg-slate-800/50 border border-white/20 rounded-xl p-12 text-center"
          >
            <p className="text-gray-600 dark:text-gray-400">No notes found. Start uploading! 📚</p>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
