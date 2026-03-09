# 📚 Student Management System (STM)

**Version:** 2.0 | **Status:** Production Ready ✅

A comprehensive web-based application for managing student data, attendance tracking, activity assessment, and performance analytics for educational institutions.

---

## 🚀 Quick Start (< 5 minutes)

### Prerequisites
✅ Node.js v14+  
✅ npm v6+  
✅ MySQL 8.0+

### Installation

```bash
# 1. Setup database
mysql -u root -p < database_schema.sql

# 2. Configure backend
cd backend
echo PORT=3000 > .env
echo DB_HOST=localhost >> .env
echo DB_USER=root >> .env
echo DB_PASSWORD=your_password >> .env
echo DB_NAME=student_management >> .env

# 3. Start server
npm install
npm run dev

# 4. Open browser
# http://localhost:3000
# Login: admin@stm.local / admin123
```

---

## 📖 Documentation

All comprehensive documentation is in the `/docs` folder:

| Document | Purpose | Read Time |
|----------|---------|-----------|
| **[docs/README.md](docs/README.md)** | Overview & quick navigation | 5 min |
| **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** | System design & ER diagram | 10 min |
| **[docs/API_REFERENCE.md](docs/API_REFERENCE.md)** | Complete API documentation | 15 min |
| **[docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md)** | Detailed installation guide | 10 min |
| **[docs/DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md)** | Database specifications | 10 min |
| **[docs/ER_DIAGRAM.md](docs/ER_DIAGRAM.md)** | Entity relationships | 5 min |

**👉 START HERE:** [docs/README.md](docs/README.md)

---

## ✨ Features

### 🔐 Authentication
- Secure email/password login
- Session management
- Password reset functionality

### 👥 Student Management
- Add/edit/delete students
- Bulk import from Excel
- Export to Excel
- Track: name, reg no, email, phone, gender, batch, photo

### 🏫 Class Management
- Create multiple classes
- Manage class directories
- Track class-specific data

### 📋 Attendance Tracking
- Mark daily attendance (Present/Absent)
- Generate attendance reports
- View attendance percentages
- Batch marking support

### 📚 Activity Assessment
- Create activities/assessments
- Set maximum marks
- Track student performance
- Multiple activities per class

### 📊 Performance Analytics
- Student marks tracking
- Performance reports
- CIA (Continuous Internal Assessment) summaries
- Export reports to Excel

---

## 🛠️ Technology Stack

| Layer | Tool | Version |
|-------|------|---------|
| Frontend | HTML5, CSS3, JavaScript ES6+ | Latest |
| Backend | Node.js + Express.js | v14+, v4.21+ |
| Database | MySQL | 8.0+ |
| Auth | bcrypt | v5.1+ |
| File Handling | multer, xlsx | v2.1+, v0.18+ |
| Middleware | cors, dotenv | v2.8+, v16.4+ |

---

## 📁 Project Structure

```
stm/
├── docs/                    # Complete documentation
│   ├── README.md           # Documentation index
│   ├── ARCHITECTURE.md     # System design & ER diagram
│   ├── API_REFERENCE.md    # API endpoints
│   ├── SETUP_GUIDE.md      # Installation guide
│   ├── DATABASE_SCHEMA.md  # Database specifications
│   └── ER_DIAGRAM.md       # Entity relationships
│
├── frontend/                # HTML, CSS, JavaScript
│   ├── index.html          # Login & router
│   ├── dashboard.html      # Main dashboard
│   ├── students.html       # Student management
│   ├── attendance.html     # Attendance marking
│   ├── activity.html       # Activity & marks
│   ├── css/styles.css      # Global styles
│   ├── js/api.js           # API client
│   └── js/utils.js         # Utilities
│
├── backend/                 # Node.js/Express server
│   ├── server.js           # Express app
│   ├── package.json        # Dependencies
│   ├── .env                # Configuration
│   ├── config/database.js  # MySQL connection
│   ├── routes/             # API routes
│   ├── controllers/        # Business logic
│   └── migrations/         # Database scripts
│
└── database_schema.sql      # Database creation script
```

---

## 🎯 Default Login

**Email:** `admin@stm.local`  
**Password:** `admin123`

*(Created automatically when running database_schema.sql)*

---

## 📞 Common Tasks

### ➕ Add Students
1. Go to Students page
2. Click "Add Student" or "Import from Excel"
3. Fill details or upload file

### ✅ Mark Attendance
1. Go to Attendance
2. Select class and date
3. Mark present/absent for each student
4. Click Save

### 📝 Create Assignment
1. Go to Activities
2. Click "Add Activity"
3. Enter name and max marks
4. Click Create

### 🎓 View Performance
1. Go to Marks/Reports
2. Select activity or student
3. View performance data
4. Export if needed

---

## 🚀 API Endpoints

```
Authentication:
  POST /api/auth/login
  POST /api/auth/logout
  POST /api/auth/password-reset/request
  POST /api/auth/password-reset/confirm

Classes:
  GET  /api/classes
  POST /api/classes
  DELETE /api/classes/:id

Students:
  GET    /api/students
  POST   /api/students
  POST   /api/students/import
  GET    /api/students/export
  PUT    /api/students/:id
  DELETE /api/students/:id

Attendance:
  GET    /api/attendance
  GET    /api/attendance/report
  POST   /api/attendance

Activities:
  GET    /api/activities
  POST   /api/activities
  PUT    /api/activities/:id
  DELETE /api/activities/:id

Marks:
  GET    /api/activity-marks
  POST   /api/activity-marks/save
  POST   /api/activity-marks
```

**Full API Documentation:** [docs/API_REFERENCE.md](docs/API_REFERENCE.md)

---

## 🔧 Environment Configuration

Create `.env` file in `backend/` folder:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management
```

---

## ⚠️ Troubleshooting

### Database Connection Error
```bash
# Verify MySQL is running
mysql -u root -p -e "SELECT 1"

# Check .env configuration
cat backend/.env
```

### Port Already in Use
```bash
# Kill process on port 3000
# Windows: taskkill /PID <PID> /F
# Mac/Linux: kill -9 <PID>

# Or use different port
echo PORT=3001 >> backend/.env
```

### Cannot Login
```bash
# Verify database was created
mysql -u root -p -e "SELECT * FROM student_management.users"

# If empty, create user
mysql -u root -p -e "INSERT INTO student_management.users (email, password) VALUES ('admin@stm.local', 'admin123')"
```

**Full Troubleshooting:** [docs/SETUP_GUIDE.md#troubleshooting](docs/SETUP_GUIDE.md#troubleshooting)

---

## 📊 Database Schema

**6 Main Tables:**
- `users` - Authentication
- `classes` - Class definitions
- `students` - Student records
- `attendance` - Attendance logs
- `activities` - Assessments
- `activity_marks` - Performance data

**Key Relationships:**
- Students ← Class (N:1)
- Attendance ← Student + Class + Date
- Marks ← Activity + Student
- Activities ← Class (N:1)
│   ├── login.html
│   ├── dashboard.html
│   ├── students.html
│   ├── attendance.html
│   ├── activities.html
│   ├── activity.html
│   ├── gradebook.html
│   ├── cia-summary.html
│   └── internal-summary.html
├── docs/                  # Documentation files
│   ├── PROJECT_DOCUMENTATION.md
│   ├── IMPLEMENTATION_STATUS.md
│   ├── QUICK_REFERENCE.md
│   └── [other documentation]
├── samples/               # Sample data & generation scripts
│   ├── sample_students.xlsx
│   ├── ece_students.xlsx
│   ├── create_sample_excel.py
│   └── sample_students.ipynb
├── database_schema.sql    # MySQL database setup
└── README.md             # This file
```

## 📊 Database Schema

### Tables
- **classes**: Class information
- **students**: Student profiles with details
- **attendance**: Date-wise attendance records
- **activities**: Assessment activities
- **activity_marks**: Student marks per activity

### Relationships
- Classes → Students (1:N)
- Classes → Activities (1:N)
- Classes → Attendance (1:N)
- Students → Attendance (1:N)
- Students → Activity Marks (1:N)
- Activities → Activity Marks (1:N)

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/logout` | User logout |
| GET | `/api/classes` | Get all classes |
| POST | `/api/classes` | Create class |
| DELETE | `/api/classes/:id` | Delete class |
| GET | `/api/students` | Get students |
| POST | `/api/students` | Create student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |
| POST | `/api/students/import` | Import from Excel |
| GET | `/api/students/export` | Export to Excel |
| GET | `/api/attendance` | Get attendance |
| POST | `/api/attendance` | Mark attendance |
| GET | `/api/attendance/report` | Attendance report |
| GET | `/api/activities` | Get activities |
| POST | `/api/activities` | Create activity |
| PUT | `/api/activities/:id` | Update activity |
| DELETE | `/api/activities/:id` | Delete activity |
| GET | `/api/activity-marks` | Get marks |
| POST | `/api/activity-marks` | Save marks |
| GET | `/api/gradebook` | Get gradebook |
| GET | `/api/cia-summary` | CIA summary |
| GET | `/api/internal-summary` | Internal summary |

## 📖 Documentation

For detailed documentation including:
- Complete API reference
- Database schema details
- User guide
- Architecture diagrams
- Future enhancements

See: [`docs/PROJECT_DOCUMENTATION.md`](docs/PROJECT_DOCUMENTATION.md)

**Sample Data:**
- Sample Excel files for student import: [`samples/`](samples/)
- Python scripts to generate sample data: [`samples/create_sample_excel.py`](samples/create_sample_excel.py)

## 🔐 Default Login

The schema inserts a default user:
- Email: `admin@stm.local`
- Password: `admin123`

## 🎯 Usage

1. **Login** with MySQL user credentials
2. **Add Classes** from Dashboard
3. **Add Students** manually or import from Excel
4. **Mark Attendance** for selected dates
5. **Create Activities** with max marks
6. **Enter Marks** via Activities or Gradebook
7. **View Reports** in CIA Summary and Internal Summary

## 🚧 Future Enhancements

- Multi-role support (Admin/Teacher/Student)
- Mobile application
- Advanced analytics and reporting
- QR code attendance
- Email/SMS notifications
- Real-time collaboration features

## 📄 License

© 2026 Student Management System - All Rights Reserved

## 🤝 Contributing

For contributions or issues, please refer to the project documentation.

---

**Version**: 1.0.0  
**Last Updated**: March 3, 2026
