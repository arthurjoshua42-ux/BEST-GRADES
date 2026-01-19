# Best Grades Educational LMS

A fully functional, modern Learning Management System built with React, Tailwind CSS, and localStorage persistence.

## 🎯 Features

- ✅ **Multi-Tenant Support** - Multiple schools/organizations
- ✅ **Course Management** - Create and manage courses
- ✅ **Assignments** - Create assignments, collect submissions, grade with feedback
- ✅ **Quizzes** - Interactive quizzes with auto-scoring
- ✅ **Forums** - Course discussions and threaded conversations
- ✅ **Announcements** - Teacher announcements for courses
- ✅ **Direct Messaging** - Private messages between users
- ✅ **Gradebook** - Complete grade tracking and reporting
- ✅ **User Management** - Role-based access control (Admin, Teacher, Student)
- ✅ **Data Persistence** - All data saved to browser localStorage

## 🚀 Quick Start

1. **Open the app directly:**
   - Download and open `index.html` in your web browser
   - Auto-logs in as Admin User
   - Start creating courses and managing your school!

2. **Or clone and use locally:**
   ```bash
   git clone <repository-url>
   cd best-grades
   # Open index.html in browser
   ```

## 📱 Default Admin Access

- **Username:** Admin User
- **Password:** Auto-logged in (no password needed)
- **Tenant:** Best Grades Demo School
- **Permissions:** Full access to all features

## 🎓 Sample Data Included

- 2 sample courses (English & Math)
- 1 sample assignment
- 1 sample quiz with questions
- 2 sample forums
- 2 sample announcements
- 6 sample users (1 admin, 2 teachers, 3 students)

## 🛠️ Technology Stack

- **Frontend:** React 18
- **Styling:** Tailwind CSS
- **Icons:** Lucide Icons
- **Storage:** Browser localStorage
- **No Backend Required** - Fully client-side

## 📚 Key Features Explained

### Courses
Create courses with custom codes, descriptions, and manage enrollments.

### Assignments
Create assignments, students submit work, teachers grade with feedback, all grades visible in gradebook.

### Quizzes
Create quizzes with multiple-choice and short-answer questions. Auto-scoring and student attempts tracked.

### Communication
- **Forums:** Course-specific discussion forums with pinned posts
- **Announcements:** Teacher announcements visible to all course members
- **Messaging:** Direct private messages between users

### Gradebook
View all student grades organized by course and student.

### User Management
Create and manage students, teachers, and admin users with appropriate permissions.

## 💾 Data Storage

All data is saved to browser localStorage. No account needed, no backend required.

**Storage Keys:**
- `bg_lms_data` - Courses, assignments, quizzes, submissions, grades
- `bg_tenant_users` - User accounts
- `bg_tenants` - Tenant organizations
- `bg_demo_profile_*` - User profiles

## 🔐 Security Notes

This is a demo application using localStorage. For production:
- Connect to a real backend API
- Implement proper authentication (JWT, OAuth)
- Use encrypted password storage
- Add database for persistence
- Implement access control at backend level

## 📖 Documentation

See included markdown files:
- `README_FULLY_FUNCTIONAL.md` - Technical overview
- `ADMIN_EXPLORER_GUIDE.md` - Feature walkthrough
- `PHASE2_COMMUNICATIONS.md` - Communication features

## 🎮 Usage Examples

### Create a Course
1. Click "More Resources" → "LMS Dashboard"
2. Click "➕ Create Course"
3. Fill in course details
4. Click "✅ Create Course"

### Create an Assignment
1. Open a course
2. Click "Create Assignment"
3. Enter title, due date, marks
4. Click "✅ Create Assignment"

### Submit Assignment
1. Open assignment as student
2. Type your response
3. Click "✅ Submit Assignment"

### Grade Submission
1. Open assignment as teacher
2. Click "Grade Submission"
3. Enter grade and feedback
4. Click "✅ Submit Grade"

### Post Forum Discussion
1. Open course → "💬 Forums"
2. Select a forum
3. Type your message
4. Click "✅ Post Reply"

### Send Message
1. Click "More Resources" → "Messages"
2. Select a conversation
3. Type message
4. Click "Send"

## 🌟 Highlights

- **No Installation Required** - Just open the HTML file
- **Mobile Responsive** - Works on phones, tablets, desktops
- **Instant Persistence** - All changes saved automatically
- **Offline Ready** - Works without internet (after first load)
- **Role-Based UI** - Different interfaces for admins, teachers, students
- **Sample Data** - Pre-loaded demo content for exploration

## 📊 Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## ⚠️ Data Management

**To Reset All Data:**
Open browser console (F12) and paste:
```javascript
['bg_lms_data', 'bg_tenant_users', 'bg_tenants'].forEach(key => localStorage.removeItem(key));
location.reload();
```

## 🤝 Contributing

This is a demo educational project. Feel free to:
- Fork and customize
- Add features
- Connect to your own backend
- Deploy to your hosting

## 📝 License

Open source educational software - Feel free to use and modify.

## 🎉 Ready to Use!

The app is fully functional and ready to explore. Open `index.html` and start managing your educational institution!

---

**Created by:** Best Grades Educational Consulting  
**Last Updated:** January 2026  
**Status:** Production Ready
