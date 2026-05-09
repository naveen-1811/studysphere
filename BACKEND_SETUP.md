# StudySphere AI - Backend Setup Guide

This document outlines the backend implementation for StudySphere AI using Node.js, Express, and MongoDB.

## 📋 Prerequisites

- Node.js 14+ 
- MongoDB Atlas account or local MongoDB
- npm or yarn
- Postman for API testing

## 🚀 Backend Structure

```
server/
├── config/
│   ├── database.js          # MongoDB connection
│   ├── auth.js              # Authentication config
│   └── constants.js         # App constants
├── middleware/
│   ├── auth.js              # JWT verification
│   ├── errorHandler.js      # Error handling
│   └── validation.js        # Input validation
├── models/
│   ├── User.js              # User schema
│   ├── Task.js              # Task schema
│   ├── Attendance.js        # Attendance schema
│   ├── Subject.js           # Subject schema
│   ├── Note.js              # Notes schema
│   ├── Timetable.js         # Timetable schema
│   └── GPA.js               # GPA schema
├── controllers/
│   ├── authController.js    # Auth logic
│   ├── taskController.js    # Task CRUD
│   ├── attendanceController.js
│   ├── gpaController.js
│   ├── notesController.js
│   ├── timetableController.js
│   ├── analyticsController.js
│   └── aiController.js
├── routes/
│   ├── authRoutes.js
│   ├── taskRoutes.js
│   ├── attendanceRoutes.js
│   ├── gpaRoutes.js
│   ├── notesRoutes.js
│   ├── timetableRoutes.js
│   ├── analyticsRoutes.js
│   └── aiRoutes.js
├── utils/
│   ├── jwt.js              # JWT utilities
│   ├── validators.js       # Custom validators
│   └── helpers.js
├── server.js               # Express server setup
├── .env.example            # Environment variables template
└── package.json
```

## 📦 Dependencies

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.0.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.0",
    "dotenv": "^16.0.3",
    "cors": "^2.8.5",
    "multer": "^1.4.5-lts.1",
    "axios": "^1.4.0",
    "express-validator": "^7.0.0"
  },
  "devDependencies": {
    "nodemon": "^2.0.22",
    "mongodb": "^5.7.0"
  }
}
```

## 🗄️ MongoDB Schemas

### User Model
```javascript
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  department: String,
  year: String,
  avatar: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});
```

### Task Model
```javascript
const taskSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  title: String,
  description: String,
  deadline: Date,
  priority: { type: String, enum: ['high', 'medium', 'low'] },
  category: { type: String, enum: ['assignment', 'exam', 'lab', 'personal'] },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});
```

### Attendance Model
```javascript
const attendanceSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  subject: String,
  attendedClasses: Number,
  totalClasses: Number,
  percentage: Number,
  createdAt: { type: Date, default: Date.now }
});
```

### GPA Model
```javascript
const gpaSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  subjects: [{
    name: String,
    grade: String,
    credits: Number,
    gradePoints: Number
  }],
  currentGPA: Number,
  updatedAt: { type: Date, default: Date.now }
});
```

### Note Model
```javascript
const noteSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  title: String,
  subject: String,
  fileUrl: String,
  fileSize: String,
  uploadedAt: { type: Date, default: Date.now }
});
```

### Timetable Model
```javascript
const timetableSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  day: String,
  subject: String,
  startTime: String,
  endTime: String,
  classroom: String,
  color: String
});
```

## 🔐 API Endpoints

### Authentication
```
POST   /api/auth/register      - User registration
POST   /api/auth/login         - User login
POST   /api/auth/logout        - User logout
GET    /api/auth/me            - Get current user
PUT    /api/auth/profile       - Update profile
```

### Tasks
```
GET    /api/tasks              - Get all tasks
POST   /api/tasks              - Create task
GET    /api/tasks/:id          - Get task
PUT    /api/tasks/:id          - Update task
DELETE /api/tasks/:id          - Delete task
PUT    /api/tasks/:id/toggle   - Toggle completion
```

### Attendance
```
GET    /api/attendance         - Get all subjects
POST   /api/attendance         - Add subject
PUT    /api/attendance/:id     - Update attendance
DELETE /api/attendance/:id     - Delete subject
GET    /api/attendance/stats   - Get statistics
```

### GPA
```
GET    /api/gpa                - Get GPA data
POST   /api/gpa/calculate      - Calculate GPA
PUT    /api/gpa/:id            - Update subject
DELETE /api/gpa/:id            - Remove subject
```

### Notes
```
GET    /api/notes              - Get all notes
POST   /api/notes              - Upload note
GET    /api/notes/:id          - Get note
DELETE /api/notes/:id          - Delete note
```

### Timetable
```
GET    /api/timetable          - Get timetable
POST   /api/timetable          - Add class
PUT    /api/timetable/:id      - Update class
DELETE /api/timetable/:id      - Delete class
```

### Analytics
```
GET    /api/analytics/dashboard - Dashboard stats
GET    /api/analytics/study-hours
GET    /api/analytics/attendance-trend
GET    /api/analytics/gpa-trend
GET    /api/analytics/task-completion
```

### AI Assistant
```
POST   /api/ai/chat            - Chat with AI
POST   /api/ai/summarize       - Summarize notes
POST   /api/ai/study-plan      - Generate study plan
```

## 🔐 Authentication Implementation

### JWT Token Flow

```javascript
// Generating token
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Middleware to verify token
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
```

## 🛡️ Security Measures

- **Password Hashing** - bcryptjs with salt rounds
- **JWT Tokens** - Secure token-based authentication
- **CORS** - Cross-origin resource sharing
- **Input Validation** - express-validator
- **Rate Limiting** - Prevent brute force attacks
- **HTTPS** - Use in production
- **Environment Variables** - Store secrets safely

## 📝 Sample .env File

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/studysphere

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_DIR=./uploads

# AI Integration (Optional)
OPENAI_API_KEY=your_openai_key
GEMINI_API_KEY=your_gemini_key

# CORS
CORS_ORIGIN=http://localhost:3000,https://yourdomain.com
```

## 🚀 Server Setup Example

```javascript
// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));
app.use('/api/gpa', require('./routes/gpaRoutes'));
app.use('/api/notes', require('./routes/notesRoutes'));
app.use('/api/timetable', require('./routes/timetableRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

## 📊 Sample Controller

```javascript
// controllers/taskController.js
const Task = require('../models/Task');

// Get all tasks
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.userId });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tasks' });
  }
};

// Create task
exports.createTask = async (req, res) => {
  try {
    const task = new Task({
      ...req.body,
      userId: req.userId
    });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: 'Error creating task' });
  }
};

// Update task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(task);
  } catch (error) {
    res.status(400).json({ message: 'Error updating task' });
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(400).json({ message: 'Error deleting task' });
  }
};
```

## 🚀 Deployment

### Render (Backend)
```bash
# Push to GitHub
git push heroku main

# Deploy
# Connect GitHub repo to Render
# Select branch to deploy
# Add environment variables
```

### Vercel (Frontend)
```bash
# Deploy React app
vercel --prod
```

## 📈 Scaling Considerations

- **Caching** - Redis for session/data caching
- **Database Indexing** - Index frequently queried fields
- **Load Balancing** - Use reverse proxy
- **CDN** - Content delivery network for static files
- **Microservices** - Split into independent services

## 🧪 Testing

```bash
# Unit tests
npm test

# Integration tests
npm run test:integration

# API testing with Postman
# Import postman_collection.json
```

## 📚 Useful Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT Authentication](https://jwt.io/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Render Deployment](https://render.com/)

## 🔄 CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy Backend
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install
      - run: npm test
      - run: git push heroku main
```

---

**Note**: This guide provides the structure and implementation patterns. Complete the endpoints and controllers based on your specific requirements.
