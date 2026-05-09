# StudySphere AI - Smart Student Productivity App 🎓

A comprehensive full-stack web application designed to help engineering and college students manage their academic life efficiently with AI-powered features.

## 🚀 Features

### Core Functionality
- **Authentication System** - User registration, login, and JWT-based authentication
- **Student Dashboard** - Comprehensive overview of tasks, attendance, GPA, and productivity metrics
- **Attendance Tracker** - Monitor class attendance with automatic percentage calculation and predictions
- **Task & Assignment Manager** - Organize tasks with priorities, categories, and deadlines
- **GPA/CGPA Calculator** - Calculate GPA automatically with grade tracking
- **Study Notes Management** - Upload, organize, and download study materials
- **Weekly Timetable** - Color-coded schedule with class reminders
- **Analytics Dashboard** - Visualize study patterns, attendance trends, and performance

### AI Features
- **AI Study Assistant** - Chatbot for academic doubts and study guidance
- **Smart Recommendations** - AI analyzes your performance and suggests improvements
- **Placement Preparation** - Track aptitude, coding practice, and company targets

### Modern UI/UX
- 🎨 Glassmorphism design with modern animations
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth transitions and micro-interactions
- 🌙 Dark/Light mode support (built-in with Tailwind)
- 📊 Interactive charts using Recharts

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **React Router** - Navigation
- **Lucide React** - Icons

### Architecture
- Component-based structure
- Context API for state management
- Custom hooks for reusable logic
- Fully TypeScript typed

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout.tsx              # Main layout with sidebar navigation
│   ├── DashboardCard.tsx       # Reusable stat card component
│   ├── UpcomingTasks.tsx       # Tasks display widget
│   ├── AttendanceWidget.tsx    # Attendance visualization
│   └── StudyHoursChart.tsx     # Study hours chart
├── pages/
│   ├── LoginPage.tsx           # Authentication page
│   ├── RegisterPage.tsx        # Registration page
│   ├── Dashboard.tsx           # Main dashboard
│   ├── AttendancePage.tsx      # Attendance tracking
│   ├── TaskManager.tsx         # Task management
│   ├── GPACalculator.tsx       # GPA calculation
│   ├── NotesPage.tsx           # Notes management
│   ├── TimetablePage.tsx       # Weekly timetable
│   ├── AnalyticsPage.tsx       # Analytics dashboard
│   ├── AIAssistant.tsx         # AI chat assistant
│   ├── PlacementPrep.tsx       # Placement preparation
│   └── ProfileSettings.tsx     # User profile settings
├── App.tsx                     # Main app with routing
├── main.tsx                    # Entry point
└── index.css                   # Global styles
```

## 🔑 Key Components

### Authentication Context
- Global auth state management
- Protected routes
- User session persistence

### Layout Component
- Responsive sidebar navigation
- Mobile-friendly hamburger menu
- Quick logout functionality

### Dashboard Widgets
- Reusable stat cards with animations
- Task list with completion tracking
- Attendance visualization
- Study hours bar chart

## 📊 Attendance Calculator

```
Formula: Attendance % = (Classes Attended / Total Classes) × 100

Prediction: Calculates classes needed to maintain 75% attendance

Example:
- Attended: 30 classes
- Total: 40 classes
- Current: 75%
- Status: ✅ Good (meets minimum)
```

## 🎯 GPA Calculator

```
Formula: GPA = Σ(Grade Points × Credits) / Σ(Credits)

Grade Scale:
A+ = 4.0, A = 4.0, A- = 3.7
B+ = 3.3, B = 3.0, B- = 2.7
C+ = 2.3, C = 2.0, C- = 1.7
D = 1.0, F = 0.0
```

## 🎨 Design Features

### Color Palette
- **Primary**: Indigo (#6366f1)
- **Secondary**: Purple (#8b5cf6)
- **Success**: Green (#10b981)
- **Warning**: Orange (#f59e0b)
- **Error**: Red (#ef4444)

### Typography
- Headings: Bold with tracking
- Body: Medium weight, proper line height
- Labels: Small, uppercase variants

### Animations
- Page transitions (fade & slide)
- Card hover effects
- Button interactions
- Loading spinners
- Progress bar fills

## 📱 Responsive Design

```
Mobile (< 640px)
- Single column layout
- Hamburger menu navigation
- Stacked form fields

Tablet (640px - 1024px)
- Two column grids
- Optimized spacing
- Flexible navigation

Desktop (> 1024px)
- Three+ column layouts
- Sidebar navigation visible
- Maximum width containers
```

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

### Default Login
The app accepts any email and password for demo purposes:
- Email: `student@example.com`
- Password: `any_password`

## 🔐 Authentication Flow

1. **Registration** - User provides name, email, department, year
2. **Login** - Email and password validation
3. **Token Storage** - JWT token stored in localStorage
4. **Session Persistence** - Auto-login on page refresh
5. **Protected Routes** - Only authenticated users can access features

## 💡 Features in Detail

### Dashboard
- Welcome message with user name
- Real-time task count
- Attendance percentage
- Study hours tracking
- Productivity streak
- AI recommendations

### Attendance Tracker
- Add/remove subjects
- Track attended and total classes
- Auto-calculate percentages
- Visual progress bars
- Prediction for 75% threshold
- Color-coded status (good/at-risk)

### Task Manager
- Add/edit/delete tasks
- Priority levels (high/medium/low)
- Categories (assignment/exam/lab/personal)
- Completion status tracking
- Filter by status and category

### GPA Calculator
- Add subjects with grades
- Auto-calculate GPA
- Grade scale reference
- Credit-based calculation
- Real-time updates

### Notes Management
- Upload notes (mock functionality)
- Search notes
- Subject organization
- Download support
- File size display

### Timetable
- Weekly view (Mon-Sat)
- Time slot scheduling
- Color-coded subjects
- Add/remove classes
- Classroom information

### Analytics
- Weekly study hours chart
- Subject-wise attendance
- GPA trend line
- Task completion pie chart
- Performance stats

### AI Assistant
- Chat interface
- Quick suggestion buttons
- Mock AI responses
- Study tips and guidance
- Real-time message updates

### Placement Prep
- Aptitude tracking
- Coding problems counter
- Progress visualization
- Target companies
- Interview prep status

### Profile Settings
- Profile information editing
- Notification preferences
- Security settings
- Avatar management
- Password change

## 🎯 Future Enhancements

- Backend API integration
- Real database (MongoDB)
- Actual JWT authentication
- Email notifications
- File upload to cloud storage
- Real AI API integration
- Social features (study groups)
- Mobile app version
- Dark/Light mode toggle
- Export reports (PDF/CSV)

## 📦 Dependencies

```json
{
  "react": "^19.2.3",
  "react-dom": "^19.2.3",
  "react-router-dom": "^latest",
  "framer-motion": "^latest",
  "recharts": "^latest",
  "lucide-react": "^latest",
  "tailwindcss": "^4.1.17"
}
```

## 🏗️ Component Hierarchy

```
App
├── AuthProvider
│   ├── LoginPage
│   ├── RegisterPage
│   └── Layout
│       ├── Dashboard
│       ├── AttendancePage
│       ├── TaskManager
│       ├── GPACalculator
│       ├── NotesPage
│       ├── TimetablePage
│       ├── AnalyticsPage
│       ├── AIAssistant
│       ├── PlacementPrep
│       └── ProfileSettings
```

## 🔄 State Management

- **AuthContext** - Global authentication state
- **Component State** - Local component state with useState
- **URL Parameters** - Route-based state
- **localStorage** - Persistent user data

## 💾 Data Models

### User
```typescript
{
  id: string
  name: string
  email: string
  department: string
  year: string
  avatar: string
}
```

### Task
```typescript
{
  id: string
  title: string
  description: string
  deadline: string
  priority: 'high' | 'medium' | 'low'
  category: 'assignment' | 'exam' | 'lab' | 'personal'
  completed: boolean
}
```

### Subject (Attendance)
```typescript
{
  id: string
  name: string
  attended: number
  total: number
  percentage: number
}
```

## 🎬 Demo Content

All pages are populated with mock data for demonstration:
- Sample tasks and deadlines
- Mock attendance data
- Example subjects and grades
- Demo notes and files
- Pre-filled timetable
- Sample analytics data

## 📝 Notes

- This is a frontend implementation
- Backend would require Node.js/Express server
- Database would use MongoDB
- Authentication uses JWT (mock in frontend)
- File uploads are simulated
- All charts and data are for demo purposes

## 🤝 Contributing

To extend this project:

1. Create new components in `src/components/`
2. Add pages in `src/pages/`
3. Update routes in `src/App.tsx`
4. Use the same design patterns and styling
5. Maintain TypeScript typing

## 📄 License

This project is created for educational purposes.

## ✨ Credits

- Built with React & Vite
- Designed with Tailwind CSS
- Animated with Framer Motion
- Charts by Recharts
- Icons by Lucide

---

**StudySphere AI** - Your Personal Academic Assistant 🚀
