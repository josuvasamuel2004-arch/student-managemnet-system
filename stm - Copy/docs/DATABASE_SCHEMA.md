# 🗄️ Database Schema Documentation

**STM - Student Management System Database**  
Version 2.0 | Last Updated: March 6, 2026

---

## 📋 Table of Contents

- [Database Overview](#database-overview)
- [Tables Specifications](#tables-specifications)
- [Indexes](#indexes)
- [Constraints](#constraints)
- [Relationships](#relationships)
- [Data Types](#data-types)
- [Sample Queries](#sample-queries)
- [Maintenance](#maintenance)

---

## Database Overview

**Database Name:** `student_management`  
**DBMS:** MySQL 8.0+  
**Encoding:** UTF-8MB4  
**Tables:** 6 core tables  
**Storage:** InnoDB  

**Purpose:** Store and manage student academic data including classes, students, attendance, assessments, and marks.

---

## Tables Specifications

### 1. `users` Table
Authentication and user management.

**Schema:**
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Fields:**

| Field | Type | Constraint | Purpose |
|-------|------|-----------|---------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique user identifier |
| email | VARCHAR(120) | UNIQUE, NOT NULL | Login email address |
| password | VARCHAR(255) | NOT NULL | Hashed password (bcrypt) |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Account creation time |

**Example Data:**
```
id | email              | password (hashed)        | created_at
1  | admin@stm.local    | $2b$10$abc...           | 2026-03-01 10:00:00
```

**Notes:**
- Passwords stored as bcrypt hash, never plain text
- Email must be globally unique
- Used for authentication only, no student details here

---

### 2. `classes` Table
Educational class definitions.

**Schema:**
```sql
CREATE TABLE classes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    class_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Fields:**

| Field | Type | Constraint | Purpose |
|-------|------|-----------|---------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique class identifier |
| class_name | VARCHAR(100) | NOT NULL | Class name (e.g., "CSE-A") |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Creation timestamp |

**Example Data:**
```
id | class_name | created_at
1  | CSE-A      | 2026-03-01 10:00:00
2  | CSE-B      | 2026-03-01 10:01:00
3  | ECE-A      | 2026-03-01 10:02:00
```

**Notes:**
- Each class can have multiple students
- Class deletion cascades to students, attendance, activities
- Used as grouping entity

---

### 3. `students` Table
Student records and personal information.

**Schema:**
```sql
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    reg_no VARCHAR(50) NOT NULL UNIQUE,
    class_id INT NOT NULL,
    photo_url LONGTEXT,
    phone VARCHAR(20),
    email VARCHAR(100),
    gender VARCHAR(20),
    batch VARCHAR(20),
    comments VARCHAR(200),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_students_class FOREIGN KEY (class_id) 
      REFERENCES classes(id) ON DELETE CASCADE
);
```

**Fields:**

| Field | Type | Constraint | Purpose |
|-------|------|-----------|---------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique student ID |
| name | VARCHAR(200) | NOT NULL | Full student name |
| reg_no | VARCHAR(50) | UNIQUE, NOT NULL | Registration number |
| class_id | INT | FK to classes.id | Current class |
| photo_url | LONGTEXT | - | Photo (base64 encoded) |
| phone | VARCHAR(20) | - | Contact number |
| email | VARCHAR(100) | - | Email address |
| gender | VARCHAR(20) | - | Gender (M/F/Other) |
| batch | VARCHAR(20) | - | Batch year (e.g., "2022") |
| comments | VARCHAR(200) | - | Additional remarks |
| created_at | TIMESTAMP | AUTO | Record creation time |

**Example Data:**
```
id | name      | reg_no | class_id | email           | phone
1  | John Doe  | CS001  | 1        | john@test.com   | 9876543210
2  | Jane Smith| CS002  | 1        | jane@test.com   | 9876543211
```

**Constraints:**
- `class_id` must exist in classes table
- `reg_no` must be unique across all students
- If class is deleted, student is deleted (CASCADE)

**Notes:**
- Primary contact point for a student
- Links to both attendance and marks tables
- Photo stored as base64 encoding in LONGTEXT
- One student per class (no multi-class in this system)

---

### 4. `attendance` Table
Daily attendance tracking.

**Schema:**
```sql
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    class_id INT NOT NULL,
    date DATE NOT NULL,
    status ENUM('Present', 'Absent') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_attendance_student FOREIGN KEY (student_id) 
      REFERENCES students(id) ON DELETE CASCADE,
    CONSTRAINT fk_attendance_class FOREIGN KEY (class_id) 
      REFERENCES classes(id) ON DELETE CASCADE,
    CONSTRAINT uq_attendance UNIQUE (student_id, date, class_id)
);
```

**Fields:**

| Field | Type | Constraint | Purpose |
|-------|------|-----------|---------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique record ID |
| student_id | INT | FK to students.id | Student reference |
| class_id | INT | FK to classes.id | Class reference |
| date | DATE | NOT NULL | Attendance date |
| status | ENUM | NOT NULL | Present or Absent |
| created_at | TIMESTAMP | AUTO | Record creation time |

**Example Data:**
```
id | student_id | class_id | date       | status  | created_at
1  | 1          | 1        | 2026-03-01 | Present | 2026-03-01 09:00:00
2  | 1          | 1        | 2026-03-02 | Absent  | 2026-03-02 09:05:00
3  | 2          | 1        | 2026-03-01 | Present | 2026-03-01 09:00:00
```

**Constraints:**
- UNIQUE: (student_id, date, class_id) - one entry per day per student
- CASCADE deletion from students or classes

**Notes:**
- Composite unique key prevents duplicate attendance entries
- Allows efficient date range queries
- Index on date for fast report generation
- Status is ENUM for data integrity

---

### 5. `activities` Table
Assessment activities and assignments.

**Schema:**
```sql
CREATE TABLE activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    class_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    max_marks INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
      ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_activities_class FOREIGN KEY (class_id) 
      REFERENCES classes(id) ON DELETE CASCADE,
    CONSTRAINT chk_activities_max_marks CHECK (max_marks > 0)
);
```

**Fields:**

| Field | Type | Constraint | Purpose |
|-------|------|-----------|---------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique activity ID |
| class_id | INT | FK to classes.id | Class for activity |
| title | VARCHAR(200) | NOT NULL | Activity name |
| max_marks | INT | CHECK (>0), NOT NULL | Maximum marks |
| created_at | TIMESTAMP | AUTO | Record creation |
| updated_at | TIMESTAMP | AUTO on update | Last modified |

**Example Data:**
```
id | class_id | title       | max_marks | created_at
1  | 1        | Quiz 1      | 20        | 2026-03-01
2  | 1        | Assignment 1| 50        | 2026-03-02
3  | 1        | Midterm     | 100       | 2026-03-10
```

**Constraints:**
- CHECK: max_marks must be > 0
- CASCADE deletion on class deletion
- Foreign key on class_id

**Notes:**
- Represents assessments, quizzes, assignments
- Each activity has maximum marks limit
- Multiple activities per class allowed
- Tracks creation and modification timestamps

---

### 6. `activity_marks` Table
Student marks for activities.

**Schema:**
```sql
CREATE TABLE activity_marks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    activity_id INT NOT NULL,
    student_id INT NOT NULL,
    marks INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
      ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_activity_marks_activity FOREIGN KEY (activity_id) 
      REFERENCES activities(id) ON DELETE CASCADE,
    CONSTRAINT fk_activity_marks_student FOREIGN KEY (student_id) 
      REFERENCES students(id) ON DELETE CASCADE,
    CONSTRAINT uq_activity_student UNIQUE (activity_id, student_id),
    CONSTRAINT chk_activity_marks_value CHECK (marks >= 0)
);
```

**Fields:**

| Field | Type | Constraint | Purpose |
|-------|------|-----------|---------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique record ID |
| activity_id | INT | FK to activities.id | Activity reference |
| student_id | INT | FK to students.id | Student reference |
| marks | INT | CHECK (>=0), NOT NULL | Marks obtained |
| created_at | TIMESTAMP | AUTO | Record creation |
| updated_at | TIMESTAMP | AUTO on update | Last modified |

**Example Data:**
```
id | activity_id | student_id | marks | created_at
1  | 1           | 1          | 18    | 2026-03-01
2  | 1           | 2          | 19    | 2026-03-01
3  | 2           | 1          | 45    | 2026-03-02
```

**Constraints:**
- UNIQUE: (activity_id, student_id) - one mark per student per activity
- CHECK: marks >= 0
- Application-level validation: marks <= max_marks
- CASCADE deletion from activities or students

**Notes:**
- Junction table between activities and students
- Each entry is unique per activity-student pair
- Marks can be updated (replaces previous value)
- No explicit max validation at DB level (application enforces)

---

## Indexes

### Index Definitions

```sql
-- Student lookups
CREATE INDEX idx_students_class_id ON students(class_id);
CREATE INDEX idx_students_name ON students(name);

-- Attendance queries
CREATE INDEX idx_attendance_class_id ON attendance(class_id);
CREATE INDEX idx_attendance_date ON attendance(date);

-- Activity lookups
CREATE INDEX idx_activities_class_id ON activities(class_id);

-- Marks queries
CREATE INDEX idx_activity_marks_activity_id ON activity_marks(activity_id);
CREATE INDEX idx_activity_marks_student_id ON activity_marks(student_id);
```

### Index Performance

| Index | Query Performance | Use Case |
|-------|------------------|----------|
| idx_students_class_id | O(log n) | Get all students in class |
| idx_students_name | O(log n) | Search students by name |
| idx_attendance_class_id | O(log n) | Get class attendance |
| idx_attendance_date | O(log n) | Date range queries |
| idx_activities_class_id | O(log n) | Get class activities |
| idx_activity_marks_activity_id | O(log n) | Get activity marks |
| idx_activity_marks_student_id | O(log n) | Get student marks |

---

## Constraints

### Primary Keys
All tables have:
- `id INT AUTO_INCREMENT PRIMARY KEY`

### Foreign Keys

| Constraint | References | On Delete | Purpose |
|-----------|-----------|-----------|---------|
| fk_students_class | classes(id) | CASCADE | Student class link |
| fk_attendance_student | students(id) | CASCADE | Attendance student |
| fk_attendance_class | classes(id) | CASCADE | Attendance class |
| fk_activities_class | classes(id) | CASCADE | Activity class |
| fk_activity_marks_activity | activities(id) | CASCADE | Marks activity |
| fk_activity_marks_student | students(id) | CASCADE | Marks student |

### Unique Constraints

| Constraint | Table | Columns | Purpose |
|-----------|-------|---------|---------|
| UNIQUE | users | email | One account per email |
| UNIQUE | students | reg_no | Registration number unique |
| UNIQUE | attendance | (student_id, date, class_id) | One entry per day |
| UNIQUE | activity_marks | (activity_id, student_id) | One mark per student |

### Check Constraints

| Constraint | Table | Condition | Purpose |
|-----------|-------|-----------|---------|
| chk_activities_max_marks | activities | max_marks > 0 | Positive marks required |
| chk_activity_marks_value | activity_marks | marks >= 0 | Non-negative marks |

---

## Relationships

### Entity Relationship Summary

```
users (N)
└── Independent table

classes (1)
├── students (N)
│   ├── attendance (N)
│   ├── activity_marks (N)
│   └── Dependent on class deletion
├── activities (N)
│   └── activity_marks (N)
│       └── References students
└── attendance (N)
    └── References students
```

### Cardinality

| Relationship | Cardinality | Example |
|-------------|-----------|---------|
| Classes to Students | 1:N | 1 CSE-A has 50 students |
| Classes to Activities | 1:N | 1 class has 10 activities |
| Classes to Attendance | 1:N | 1 class has 1000+ records |
| Students to Attendance | 1:N | 1 student has 100+ records |
| Students to Marks | 1:N | 1 student has 10+ marks |
| Activities to Marks | 1:N | 1 activity has 50+ marks |
| Activities to Students | N:N | Via activity_marks (junction) |

---

## Data Types

### String Types

| Type | Max Length | Use Case |
|------|-----------|----------|
| VARCHAR(20) | 20 chars | Phone numbers, gender, batch |
| VARCHAR(50) | 50 chars | Registration numbers, codes |
| VARCHAR(100) | 100 chars | Email addresses, class names |
| VARCHAR(200) | 200 chars | Names, activity titles, comments |
| LONGTEXT | ~4GB | Base64 photo data |

### Numeric Types

| Type | Range | Use Case |
|------|-------|----------|
| INT | -2B to 2B | IDs, marks (0-100) |
| AUTO_INCREMENT | 1 to ~9M | Primary keys |

### Date/Time Types

| Type | Format | Use Case |
|------|--------|----------|
| DATE | YYYY-MM-DD | Attendance dates |
| TIMESTAMP | YYYY-MM-DD HH:MM:SS | Audit trails (created_at, updated_at) |

### Enum Type

| Type | Values | Use Case |
|------|--------|----------|
| ENUM | 'Present', 'Absent' | Attendance status |

---

## Sample Queries

### Query 1: Get All Students in Class
```sql
SELECT s.id, s.name, s.reg_no, s.email, s.phone
FROM students s
WHERE s.class_id = 1
ORDER BY s.name;
```

### Query 2: Get Attendance Report
```sql
SELECT 
    s.id, 
    s.name, 
    COUNT(*) as total_days,
    SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END) as present,
    SUM(CASE WHEN a.status = 'Absent' THEN 1 ELSE 0 END) as absent,
    ROUND(SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END) / COUNT(*) * 100, 2) as percentage
FROM students s
LEFT JOIN attendance a ON s.id = a.student_id
WHERE s.class_id = 1 AND YEAR(a.date) = 2026
GROUP BY s.id, s.name
ORDER BY percentage DESC;
```

### Query 3: Get Student Performance
```sql
SELECT 
    s.name,
    act.title,
    am.marks,
    act.max_marks,
    ROUND(am.marks / act.max_marks * 100, 2) as percentage
FROM activity_marks am
JOIN activities act ON am.activity_id = act.id
JOIN students s ON am.student_id = s.id
WHERE s.class_id = 1
ORDER BY s.name, act.title;
```

### Query 4: Get Class Summary
```sql
SELECT 
    c.class_name,
    COUNT(DISTINCT s.id) as total_students,
    COUNT(DISTINCT a.id) as attendance_records,
    COUNT(DISTINCT act.id) as total_activities,
    COUNT(DISTINCT am.id) as total_marks
FROM classes c
LEFT JOIN students s ON c.id = s.class_id
LEFT JOIN attendance a ON c.id = a.class_id
LEFT JOIN activities act ON c.id = act.class_id
LEFT JOIN activity_marks am ON act.id = am.activity_id
GROUP BY c.id, c.class_name;
```

### Query 5: Get Activity Marks Summary
```sql
SELECT 
    act.title,
    COUNT(am.id) as students_marked,
    AVG(am.marks) as average_marks,
    MIN(am.marks) as min_marks,
    MAX(am.marks) as max_marks,
    STDDEV(am.marks) as std_deviation
FROM activities act
LEFT JOIN activity_marks am ON act.id = am.activity_id
WHERE act.class_id = 1
GROUP BY act.id, act.title;
```

---

## Maintenance

### Backup

**Full Database Backup:**
```bash
mysqldump -u root -p student_management > backup_$(date +%Y%m%d_%H%M%S).sql
```

**Compressed Backup:**
```bash
mysqldump -u root -p student_management | gzip > backup_$(date +%Y%m%d).sql.gz
```

### Restore

**From SQL File:**
```bash
mysql -u root -p student_management < backup_20260306.sql
```

**From Compressed File:**
```bash
gunzip < backup_20260306.sql.gz | mysql -u root -p student_management
```

### Optimization

**Check Table Status:**
```sql
CHECK TABLE users, classes, students, attendance, activities, activity_marks;
```

**Optimize Tables:**
```sql
OPTIMIZE TABLE users, classes, students, attendance, activities, activity_marks;
```

**Analyze Tables (for statistics):**
```sql
ANALYZE TABLE users, classes, students, attendance, activities, activity_marks;
```

### Monitor Disk Space

```sql
SELECT 
    table_name,
    ROUND(((data_length + index_length) / 1024 / 1024), 2) as size_mb
FROM information_schema.TABLES
WHERE table_schema = 'student_management'
ORDER BY size_mb DESC;
```

---

**Database Schema Documentation © 2026 - STM**