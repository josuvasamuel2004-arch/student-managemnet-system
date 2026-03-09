# 📚 Student Management System - Documentation

**Version:** 2.0 | **Last Updated:** March 6, 2026

## 🎯 Quick Navigation

**New to STM?** Start here:
1. [Quick Start Guide](#quick-start-3-minutes)
2. [ARCHITECTURE.md](ARCHITECTURE.md) - System design and ER diagram
3. [API_REFERENCE.md](API_REFERENCE.md) - Complete API endpoints
4. [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) - Database structure
5. [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed installation

---

## 📖 Documentation Overview

### 📄 Core Documentation Files

| File | Purpose | Read Time |
|------|---------|-----------|
| **[ARCHITECTURE.md](ARCHITECTURE.md)** | System architecture, ER diagram, component overview | 10 min |
| **[API_REFERENCE.md](API_REFERENCE.md)** | Complete REST API documentation with examples | 15 min |
| **[SETUP_GUIDE.md](SETUP_GUIDE.md)** | Installation, configuration, troubleshooting | 10 min |
| **[DATABASE_SCHEMA.md](DATABASE_SCHEMA.md)** | Database tables, relationships, constraints | 10 min |
| **[ER_DIAGRAM.md](ER_DIAGRAM.md)** | Entity-Relationship diagram (Mermaid format) | 5 min |

---

## 🚀 Quick Start (3 Minutes)

### Prerequisites
- Node.js v14+, npm v6+, MySQL 8.0+

### Setup

**Step 1: Database**
```bash
# Open MySQL Workbench → Execute database_schema.sql
# Creates: student_management database with all tables
```

**Step 2: Backend**
```bash
cd backend

# Create .env:
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=student_management

# Install & Start
npm install
npm run dev
```

**Step 3: Access**
```
http://localhost:3000
Login: admin@stm.local / admin123
```

---

## 📋 What Can You Do?

### ✅ Student Management
- Add students individually or bulk import from Excel
- Edit and delete student records
- Export student data to Excel
- Track student information (name, email, phone, batch, etc.)

### ✅ Class Management
- Create multiple classes (CSE-A, CSE-B, ECE-A, etc.)
- Manage class memberships
- Track class-specific attendance and activities

### ✅ Attendance Tracking
- Mark daily attendance (Present/Absent)
- Generate attendance reports with percentages
- View attendance by date range
- Batch attendance marking

### ✅ Activity Management
- Create assessments/activities for classes
- Define maximum marks for activities
- Manage multiple activities per class
- Edit and delete activities

### ✅ Marks Management
- Enter marks for student activities
- View marks by student or activity
- Validate marks against maximum
- Generate performance reports

### ✅ Reports & Analytics
- Attendance reports with statistics
- Performance summaries by student
- CIA (Continuous Internal Assessment) summaries
- Export reports to Excel

---

## 🛠️ Technology Stack

```
Frontend:  HTML5, CSS3, JavaScript ES6+
Backend:   Node.js, Express.js
Database:  MySQL 8.0+
Libraries: bcrypt, multer, xlsx, cors, dotenv
```

---

## 📊 System Overview

```
┌─ Users (Authentication)
├─ Classes (Class Management)
├─ Students (Student Records)
├─ Attendance (Attendance Logs)
├─ Activities (Assessments)
└─ Activity Marks (Student Performance)
```

**Key Relationships:**
- Students belong to Classes (1:N)
- Attendance records track Student + Class + Date
- Activities are assigned to Classes (1:N)
- Activity Marks link Activities to Students

---

## 🔑 Default Login

**Email:** `admin@stm.local`  
**Password:** `admin123`

---

## 📞 Common Tasks

### Import Students from Excel
1. Go to Students page
2. Click "Import from Excel"
3. Select Excel file with columns: Name, Reg No, Email, Phone, Gender, Batch, Comments
4. Click Upload

### Mark Attendance
1. Go to Attendance page
2. Select Class and Date
3. Check Present/Uncheck Absent for each student
4. Click "Save Attendance"

### Create Assessment Activity
1. Go to Activities page
2. Click "Add Activity"
3. Enter: Activity Name, Max Marks
4. Click "Create"
5. Go to Marks → Enter student marks

### Export Data
- Students: Students page → "Export to Excel"
- Attendance: View report and download
- Marks: View marks and download

---

## 🐛 Troubleshooting

**'Cannot connect to database'**
→ Check MySQL is running and .env credentials are correct

**'Invalid login credentials'**
→ Verify database_schema.sql was executed (creates admin user)

**'Import fails'**
→ Ensure Excel has correct columns in specific order: Name, Reg No, Email, Phone, Gender, Batch, Comments

**'Page not loading'**
→ Verify backend server is running: `npm run dev`

See **[SETUP_GUIDE.md](SETUP_GUIDE.md)** for detailed troubleshooting.

---

## 📁 Project Structure

```
stm/
├── frontend/          # HTML/CSS/JS frontend
├── backend/           # Node.js/Express backend
├── database_schema.sql # Database creation
└── docs/              # Documentation
    ├── README.md (this file)
    ├── ARCHITECTURE.md
    ├── API_REFERENCE.md
    ├── SETUP_GUIDE.md
    ├── DATABASE_SCHEMA.md
    └── ER_DIAGRAM.md
```

---

## 📚 Complete Documentation

For complete details, see the individual documentation files:
- **System Architecture:** [ARCHITECTURE.md](ARCHITECTURE.md)
- **API Endpoints:** [API_REFERENCE.md](API_REFERENCE.md)
- **Database Design:** [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md)
- **Installation:**[SETUP_GUIDE.md](SETUP_GUIDE.md)
- **ER Diagram:** [ER_DIAGRAM.md](ER_DIAGRAM.md)

---

**STM © 2026 - Student Management System**
- **[VERIFICATION_CHECKLIST.md](VERIFICATION_CHECKLIST.md)** - Testing and verification checklist
- **[DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)** - Index of all documentation

### Database
- **[database_tables.sql](database_tables.sql)** - Database table definitions and structure

### Summary
- **[FINAL_SUMMARY.md](FINAL_SUMMARY.md)** - Final project summary
- **[PROJECT_DOCUMENTATION.pdf](PROJECT_DOCUMENTATION.pdf)** - PDF version of project documentation

## 🚀 Getting Started

If you're new to the project, start with:
1. [../README.md](../README.md) - Main README with quick start guide
2. [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md) - Detailed documentation
3. [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Quick reference for common tasks

## 📖 Need Help?

- See the main [README.md](../README.md) for installation instructions
- Check [QUICK_REFERENCE.md](QUICK_REFERENCE.md) for common operations
- Review [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md) for API details
