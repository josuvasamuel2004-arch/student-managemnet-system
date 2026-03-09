# 🏗️ System Architecture

**STM - Student Management System**  
Version 2.0 | Last Updated: March 6, 2026

---

## 📐 High-Level Architecture

```
┌──────────────────────────────────────────────────────┐
│           CLIENT LAYER (Browser)                      │
│  HTML5 / CSS3 / JavaScript ES6+                      │
│  ┌─────────────┬────────────┬────────────────────┐   │
│  │ Login UI    │ Dashboard  │ Management Modules │   │
│  │             │            │ (Students, Classes)│   │
│  └─────────────┴────────────┴────────────────────┘   │
└────────────────────────┬─────────────────────────────┘
                         │
                  HTTP/HTTPS (REST)
                         │
┌────────────────────────▼─────────────────────────────┐
│        APPLICATION SERVER LAYER                      │
│                   Node.js/Express                    │
│  ┌──────────────────────────────────────────────┐    │
│  │ Route Handlers (6 modules)                   │    │
│  │ ├── Auth        ├── Classes                  │    │
│  │ ├── Students    ├── Attendance               │    │
│  │ ├── Activities  ├── Activity Marks           │    │
│  └──────────────────────────────────────────────┘    │
│  ┌──────────────────────────────────────────────┐    │
│  │ Controllers (Business Logic)                 │    │
│  │ ├── Validation  ├── Data Processing          │    │
│  │ ├── File Upload ├── Excel Import/Export      │    │
│  │ ├── Auth Logic  ├── Error Handling           │    │
│  └──────────────────────────────────────────────┘    │
│  ┌──────────────────────────────────────────────┐    │
│  │ mysql2 Connection Pool                       │    │
│  │ (Manages database connections)               │    │
│  └──────────────────────────────────────────────┘    │
└────────────────────────┬──────────────────────────────┘
                         │
                   MySQL Connection
                         │
┌────────────────────────▼──────────────────────────────┐
│           DATABASE LAYER                              │
│                MySQL 8.0+                            │
│  ┌──────────────────────────────────────────────┐    │
│  │ student_management Database                  │    │
│  │ ├── users (Authentication)                   │    │
│  │ ├── classes (Class Management)               │    │
│  │ ├── students (Student Records)               │    │
│  │ ├── attendance (Attendance Logs)             │    │
│  │ ├── activities (Assessments)                 │    │
│  │ └── activity_marks (Performance Tracking)   │    │
│  └──────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────┘
```

---

## 🔄 Request Flow

```
1. USER ACTION (Browser)
   ↓
2. FRONTEND (JavaScript)
   - Validates input
   - Makes API call (fetch)
   ↓
3. NETWORK
   - HTTP Request sent
   ↓
4. EXPRESS ROUTER
   - Routes request to correct endpoint
   ↓
5. CONTROLLER
   - Processes business logic
   - Validates data
   - Calls database
   ↓
6. DATABASE (MySQL)
   - Executes query
   - Returns result
   ↓
7. CONTROLLER
   - Formats response
   ↓
8. EXPRESS
   - Sends HTTP Response
   ↓
9. FRONTEND
   - Updates UI
   - Shows result to user
```

---

## 📊 Entity-Relationship Diagram

See [ER_DIAGRAM.md](ER_DIAGRAM.md) for interactive Mermaid diagram.

### Simplified ERD

```
┌─────────────────┐
│    users        │
├─────────────────┤
│ id (PK)         │
│ email           │
│ password        │
│ created_at      │
└─────────────────┘

┌──────────────────────────┐
│     classes              │
├──────────────────────────┤
│ id (PK)                  │
│ class_name               │
│ created_at               │
└──────────────────────────┘
        ↑           ↑
        │1          │1
        │          Many
        │           │
┌───────┴───┬────────┴───────────┐
│                                 │
│                          ┌───────────────────┐
┌─────────────────────┐   │   activities      │
│    students         │   ├───────────────────┤
├─────────────────────┤   │ id (PK)           │
│ id (PK)             │   │ class_id (FK)     │
│ name                │   │ title             │
│ reg_no              │   │ max_marks         │
│ class_id (FK)       │   │ created_at        │
│ email               │   └───────────────────┘
│ phone               │            ↑
│ gender              │            │ 1
│ batch               │            │ Many
│ comments            │            │
│ created_at          │   ┌────────────────────┐
└─────────────────────┘   │ activity_marks     │
        ↑                 ├────────────────────┤
        │ 1               │ id (PK)            │
        │ Many            │ activity_id (FK)   │
        │                 │ student_id (FK)    │
  ┌─────────────┐         │ marks              │
  │ attendance  │         │ created_at         │
  ├─────────────┤         └────────────────────┘
  │ id (PK)     │                ↑
  │ student_id  │                │
  │ class_id    │                │ 1 (student)
  │ date        │                │ Many
  │ status      │
  │ created_at  │
  └─────────────┘
        ↑
        │ 1 (class)
        │ Many
  ┌─────────────┐
  │ classes (FK)│
  └─────────────┘
```

---

## 🗄️ Database Schema Summary

### `users` Table
- Stores authentication credentials
- Email must be unique
- Password is hashed with bcrypt
- One user per session

### `classes` Table
- Represents educational classes (CSE-A, CSE-B, ECE-A)
- Contains class metadata
- Foreign key reference in students, activities, attendance

### `students` Table
- Core student information
- Linked to classes (N:1 relationship)
- Stores: name, reg_no, email, phone, gender, batch, comments
- Photo stored as base64 in photo_url

### `attendance` Table
- Daily attendance tracking
- Composite key: (student_id, date, class_id) - ensures one entry per day per student
- Status: Present/Absent
- Links to students and classes

### `activities` Table
- Assessment/activity definitions per class
- Contains: title, max_marks
- One activity can have multiple marks entries (one per student)

### `activity_marks` Table
- Stores marks for each student per activity
- Composite key: (activity_id, student_id) - one mark per student per activity
- Marks validated 0 ≤ marks ≤ max_marks

---

## 🔌 API Layer Structure

### Routes Mapping

```
/api/auth
├── POST /login           → authController.login
├── POST /logout          → authController.logout
├── POST /password-reset/request → authController.requestPasswordReset
└── POST /password-reset/confirm → authController.resetPasswordWithCode

/api/classes
├── GET /                 → classesController.getClasses
├── POST /                → classesController.createClass
└── DELETE /:id           → classesController.deleteClass

/api/students
├── GET /                 → studentsController.getStudents
├── POST /                → studentsController.createStudent
├── POST /import          → studentsController.importStudents
├── GET /export           → studentsController.exportStudents
├── PUT /:id              → studentsController.updateStudent
└── DELETE /:id           → studentsController.deleteStudent

/api/attendance
├── GET /                 → attendanceController.getAttendance
├── GET /report           → attendanceController.getAttendanceReport
└── POST /                → attendanceController.markAttendance

/api/activities
├── GET /                 → activitiesController.getActivities
├── POST /                → activitiesController.createActivity
├── PUT /:id              → activitiesController.updateActivity
└── DELETE /:id           → activitiesController.deleteActivity

/api/activity-marks
├── GET /                 → activityMarksController.getActivityMarks
├── GET /get              → activityMarksController.getActivityMarks
├── POST /save            → activityMarksController.saveActivityMarks
└── POST /                → activityMarksController.saveActivityMarks
```

---

## 📁 Component Architecture

### Frontend Components

```
frontend/
├── index.html (Router/Login Page)
│   └── Entry point, handles routing
│
├── Dashboard
│   └── Main menu, navigation hub
│
├── student.html
│   ├── Student list view
│   ├── Form for add/edit
│   ├── Import/Export UI
│   └── Uses: api.js for backend calls
│
├── attendance.html
│   ├── Calendar/date picker
│   ├── Student checkbox list
│   ├── Mark attendance form
│   └── Attendance report view
│
├── activity.html
│   ├── Activity list
│   ├── Add activity form
│   ├── Edit activity form
│   └── Mark entry interface
│
├── css/styles.css
│   ├── Global styling
│   ├── Layout & grid
│   ├── Forms & inputs
│   └── Responsive design
│
└── js/
    ├── api.js (Main API client)
    │   ├── Authentication functions
    │   ├── CRUD operations for all entities
    │   ├── Import/Export helpers
    │   └── Error handling
    │
    └── utils.js (Utilities)
        ├── Date formatting
        ├── Number formatting
        ├── DOM manipulation
        └── Local storage helpers
```

### Backend Components

```
backend/
├── server.js (Express App Setup)
│   ├── Middleware configuration
│   ├── Route mounting
│   ├── Error handling
│   └── Server initialization
│
├── config/database.js (Database Connection)
│   ├── MySQL connection pool
│   ├── Connection management
│   └── Error handling
│
├── controllers/ (Business Logic)
│   ├── authController.js
│   │   ├── login() - Validate credentials
│   │   ├── logout() - Session cleanup
│   │   ├── requestPasswordReset() - Generate reset token
│   │   └── resetPasswordWithCode() - Update password
│   │
│   ├── classesController.js
│   │   ├── getClasses() - List all classes
│   │   ├── createClass() - Insert new class
│   │   └── deleteClass() - Remove class (cascade)
│   │
│   ├── studentsController.js
│   │   ├── getStudents() - List with filters
│   │   ├── createStudent() - Add single student
│   │   ├── updateStudent() - Modify student data
│   │   ├── deleteStudent() - Remove student
│   │   ├── importStudents() - Parse Excel and bulk insert
│   │   └── exportStudents() - Generate Excel file
│   │
│   ├── attendanceController.js
│   │   ├── getAttendance() - Query attendance records
│   │   ├── markAttendance() - Insert/update attendance
│   │   └── getAttendanceReport() - Generate report
│   │
│   ├── activitiesController.js
│   │   ├── getActivities() - List activities
│   │   ├── createActivity() - Insert activity
│   │   ├── updateActivity() - Modify activity
│   │   └── deleteActivity() - Remove activity
│   │
│   └── activityMarksController.js
│       ├── getActivityMarks() - Query marks
│       ├── saveActivityMarks() - Insert/update marks
│       └── Bulk save operations
│
└── routes/ (Endpoint Definitions)
    ├── authRoutes.js
    ├── classesRoutes.js
    ├── studentsRoutes.js
    ├── attendanceRoutes.js
    ├── activitiesRoutes.js
    └── activityMarksRoutes.js
```

---

## 🔐 Security Features

- **Password Hashing:** bcrypt for secure password storage
- **Session Management:** Session-based authentication
- **Input Validation:** Data validation in controllers
- **SQL Injection Prevention:** Parameterized queries using mysql2
- **Error Handling:** Secure error messages without exposing internals
- **CORS:** Cross-origin request control
- **Unique Constraints:** Database-level uniqueness enforcement

---

## ⚡ Performance Optimizations

- **Connection Pooling:** mysql2 connection pool for efficient DB access
- **Indexes:** Strategic indexes on frequently queried columns:
  - `idx_students_class_id` - Student filtering
  - `idx_students_name` - Student search
  - `idx_attendance_class_id` - Attendance queries
  - `idx_attendance_date` - Date range queries
  - `idx_activities_class_id` - Activity filtering
  - `idx_activity_marks_*` - Marks lookups
- **Composite Keys:** Prevent duplicate data and enforce relationships
- **Pagination Ready:** API structure supports pagination implementation

---

## 📦 Deployment Architecture

### Development Setup
```
localhost:3000 (Frontend)
         ↓ (localhost:3000)
localhost:3000/api/* (Backend)
         ↓ (localhost)
localhost:3306 (MySQL)
```

### Production Ready
```
Frontend (React/Vue/Static)
     ↓ (HTTPS)
CDN/Web Server (Nginx/Apache)
     ↓ (HTTPS)
Backend API (Node.js Cluster)
     ↓ (Internal Network)
MySQL Cluster (Read replicas)
```

---

## 🔄 Data Flow Examples

### Example 1: Student Import
```
1. User selects Excel file (frontend)
2. File uploaded via multipart/form-data
3. Backend receives file (multer middleware)
4. Controller parses Excel (xlsx library)
5. Validates rows (check required fields)
6. Inserts into students table (transaction)
7. Returns count of inserted rows
8. Frontend shows success message
```

### Example 2: Mark Attendance
```
1. User selects class and date
2. System fetches all students in class
3. User marks present/absent
4. Frontend sends attendance array
5. Backend validates:
   - Class exists
   - Students belong to class
   - Date is valid
6. Inserts/updates attendance records
7. Each record has unique key: (student, date, class)
8. Frontend displays confirmation
```

### Example 3: Generate Performance Report
```
1. User selects activity
2. Backend queries:
   - All students in activity's class
   - All marks for that activity
   - Aggregates scores
3. Groups data by student
4. Calculates totals and percentages
5. Returns formatted report
6. Frontend displays table
```

---

## 🛠️ Technology Rationale

- **Express.js:** Lightweight, popular Node framework with excellent middleware support
- **MySQL:** Proven reliability, ACID compliance, excellent indexing support
- **mysql2:** Modern driver with promise support and connection pooling
- **bcrypt:** Industry-standard password hashing algorithm
- **multer:** Reliable file upload handling
- **xlsx:** Excellent Excel file parsing with no C++ dependency
- **cors:** Simple CORS middleware integration

---

**System Architecture © 2026 - STM**