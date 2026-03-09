# 📊 Entity-Relationship Diagram

**STM - Student Management System ER Diagram**  
Version 2.0 | Last Updated: March 6, 2026

---

## 🎯 ER Diagram (Mermaid Format)

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : creates
    CLASSES ||--o{ STUDENTS : contains
    CLASSES ||--o{ ACTIVITIES : has
    CLASSES ||--o{ ATTENDANCE : tracks
    STUDENTS ||--o{ ATTENDANCE : records
    STUDENTS ||--o{ ACTIVITY_MARKS : receives
    ACTIVITIES ||--o{ ACTIVITY_MARKS : evaluates

    USERS {
        int id PK
        string email UK "unique email for login"
        string password "bcrypt hashed"
        timestamp created_at
    }

    CLASSES {
        int id PK
        string class_name "e.g. CSE-A, CSE-B"
        timestamp created_at
    }

    STUDENTS {
        int id PK
        string name "full name"
        string reg_no UK "unique registration number"
        int class_id FK "references classes.id"
        text photo_url "base64 encoded image"
        string phone "optional contact"
        string email "optional email"
        string gender "Male/Female/Other"
        string batch "cohort year like 2022"
        string comments "notes"
        timestamp created_at
    }

    ATTENDANCE {
        int id PK
        int student_id FK "references students.id"
        int class_id FK "references classes.id"
        date date "attendance date"
        enum status "Present or Absent"
        timestamp created_at
        composite-key "(student_id, date, class_id)"
    }

    ACTIVITIES {
        int id PK
        int class_id FK "references classes.id"
        string title "assessment name"
        int max_marks "maximum marks allowed"
        timestamp created_at
        timestamp updated_at
    }

    ACTIVITY_MARKS {
        int id PK
        int activity_id FK "references activities.id"
        int student_id FK "references students.id"
        int marks "marks obtained (0 to max_marks)"
        timestamp created_at
        timestamp updated_at
        composite-key "(activity_id, student_id)"
    }

    SESSIONS {
        int id PK
        int user_id FK "references users.id"
        string session_token
        timestamp created_at
        timestamp expires_at
    }
```

---

## 📋 Table Relationship Summary

### Core Relationships

**1. Classes → Students (1:N)**
- One class can have many students
- Students must belong to exactly one class
- Deletion cascade: Deleting a class removes all students

**2. Classes → Activities (1:N)**
- One class can have many activities/assessments
- An activity belongs to exactly one class
- Deletion cascade: Deleting a class removes all activities

**3. Classes → Attendance (1:N)**
- One class has many attendance records
- Attendance is tracked per class
- Deletion cascade: Deleting a class removes all attendance

**4. Students → Attendance (1:N)**
- One student can have many attendance records
- Tracked over time with different dates
- Deletion cascade: Deleting a student removes attendance

**5. Students → Activity Marks (1:N)**
- One student has marks for multiple activities
- Composite key: (activity_id, student_id)
- Deletion cascade: Deleting a student removes marks

**6. Activities → Activity Marks (1:N)**
- One activity has marks for multiple students
- Many-to-many relationship via junction table
- Deletion cascade: Deleting an activity removes marks

---

## 🔑 Key Identifiers

### Primary Keys (PK)
- `users.id`
- `classes.id`
- `students.id`
- `attendance.id`
- `activities.id`
- `activity_marks.id`

### Foreign Keys (FK)
| Table | Column | References | Cascade |
|-------|--------|-----------|---------|
| students | class_id | classes.id | DELETE |
| attendance | student_id | students.id | DELETE |
| attendance | class_id | classes.id | DELETE |
| activities | class_id | classes.id | DELETE |
| activity_marks | activity_id | activities.id | DELETE |
| activity_marks | student_id | students.id | DELETE |

### Unique Keys (UK)
| Table | Column(s) | Purpose |
|-------|-----------|---------|
| users | email | One user per email |
| students | reg_no | Unique registration |
| attendance | (student_id, date, class_id) | One entry per day |
| activity_marks | (activity_id, student_id) | One mark per student |

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                   Browser (Frontend)                     │
│  (Login, Dashboard, Student, Attendance, Activity)      │
└────────────────┬──────────────────────────────────────────┘
                 │ HTTP/HTTPS
                 ▼
┌─────────────────────────────────────────────────────────┐
│              Express.js Server (Backend)                 │
│  Routes → Controllers → Database Queries                │
└────────────────┬──────────────────────────────────────────┘
                 │ SQL Queries
                 ▼
┌──────────────────────────────────────────────┐
│         MySQL Database                       │
│  ┌──────────────────────────────────────┐   │
│  │ users (Authentication)               │   │
│  │  ├─ id, email, password              │   │
│  │  └─ For login/session management     │   │
│  ├──────────────────────────────────────┤   │
│  │ classes (Organization)               │   │
│  │  ├─ id, class_name                   │   │
│  │  └─ Container for students           │   │
│  ├──────────────────────────────────────┤   │
│  │ students (Core Entity)               │   │
│  │  ├─ id, name, reg_no, class_id       │   │
│  │  ├─ Belongs to ONE class             │   │
│  │  └─ Links to attendance & marks      │   │
│  ├──────────────────────────────────────┤   │
│  │ attendance (Tracking)                │   │
│  │  ├─ student_id, class_id, date       │   │
│  │  ├─ status (Present/Absent)          │   │
│  │  └─ One per day per student          │   │
│  ├──────────────────────────────────────┤   │
│  │ activities (Assessments)             │   │
│  │  ├─ id, class_id, title, max_marks   │   │
│  │  └─ Multiple per class               │   │
│  ├──────────────────────────────────────┤   │
│  │ activity_marks (Performance)         │   │
│  │  ├─ activity_id, student_id, marks   │   │
│  │  ├─ Junction table                   │   │
│  │  └─ One per student per activity     │   │
│  └──────────────────────────────────────┘   │
└──────────────────────────────────────────────┘
```

---

## 🔗 Relationship Details

### Student Enrollment Flow

```
Step 1: Create Class
   → INSERT INTO classes VALUES ('CSE-A')
   
Step 2: Add Students to Class
   → INSERT INTO students (name, reg_no, class_id)
   VALUES ('John', 'CS001', 1)

Result:
   students table now has records with class_id=1
```

### Attendance Tracking Flow

```
Step 1: For each student in class
Step 2: For each date
   → INSERT INTO attendance (student_id, class_id, date, status)
   VALUES (1, 1, '2026-03-01', 'Present')

Result:
   attendance table grows with daily records
   Unique constraint prevents duplicate entries
```

### Assessment & Grading Flow

```
Step 1: Create Activity
   → INSERT INTO activities (class_id, title, max_marks)
   VALUES (1, 'Quiz 1', 20)

Step 2: For each student, enter marks
   → INSERT INTO activity_marks (activity_id, student_id, marks)
   VALUES (1, 1, 18)

Result:
   activity_marks table has one entry per student per activity
   Many-to-many relationship via this table
```

---

## 📈 Normalization Analysis

### Normal Forms

**First Normal Form (1NF):** ✅ SATISFIED
- All columns contain atomic (non-repeating) values
- No arrays or nested structures in columns
- Each row is unique via primary key

**Second Normal Form (2NF):** ✅ SATISFIED
- All non-key attributes depend on entire primary key
- No partial dependencies (except intentional composite keys)

**Third Normal Form (3NF):** ✅ SATISFIED
- Non-key attributes depend only on primary key
- No transitive dependencies
- Students table doesn't duplicate class_name (references via FK)

**Boyce-Codd Normal Form (BCNF):** ✅ MOSTLY SATISFIED
- Every determinant is a candidate key
- Minor deviation: attendance date could be separate table (denormalized for convenience)

**Conclusion:** Database is in **3NF** - good balance of performance and normalization

---

## 🎯 Query Optimization

### Index Strategy

**Fast Lookups:**
- `idx_students_class_id` → Get all students in class (O(log n))
- `idx_students_name` → Search students (O(log n))

**Fast Filtering:**
- `idx_attendance_date` → Date range queries (O(log n))
- `idx_attendance_class_id` → Class filtering (O(log n))
- `idx_activities_class_id` → Activity filtering (O(log n))

**Join Optimization:**
- `idx_activity_marks_activity_id` → Join with activities (O(log n))
- `idx_activity_marks_student_id` → Join with students (O(log n))

---

## 🚀 Scalability Considerations

### Current Capacity (with indices)

| Operation | Current Capacity | Estimated Time |
|-----------|-----------------|-----------------|
| Get students in class | 10,000+ | <100ms |
| Mark attendance | 1,000+ | <50ms |
| Generate report | 5,000+ records | <500ms |
| Search by name | 100,000+ | <100ms |
| Calculate performance | 10,000+ marks | <200ms |

### For Higher Scale (future improvements)

1. **Partitioning** - Partition attendance by year/month
2. **Archiving** - Move old attendance to archive table
3. **Read Replicas** - MySQL replication for reporting
4. **Caching** - Redis for frequently accessed data
5. **Denormalization** - Add summary tables for reports

---

## 🔐 Data Integrity

### Constraints Enforcing Integrity

1. **NOT NULL**: Ensures critical data always exists
2. **UNIQUE**: Prevents duplicate entries (email, reg_no)
3. **PRIMARY KEY**: Each record is uniquely identifiable
4. **FOREIGN KEY**: Referential integrity (cascading deletes)
5. **CHECK**: Business rules (max_marks > 0, marks >= 0)

### Cascading Delete Behavior

When class is deleted:
```
classes (id=1) DELETED
  ├─ → students (class_id=1) deleted (20 students)
  │   ├─ → attendance (student_id in deleted_students) deleted (500+ records)
  │   └─ → activity_marks (student_id in deleted_students) deleted (200+ records)
  ├─ → activities (class_id=1) deleted (10 activities)
  │   └─ → activity_marks (activity_id in deleted_activities) deleted (200+ records)
  └─ → attendance (class_id=1) deleted (500+ records)
```

---

## 📝 Modification Examples

### Add New Table (Example: Grades)
```sql
CREATE TABLE grades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    activity_marks_id INT NOT NULL,
    grade CHAR(1) NOT NULL,
    created_at TIMESTAMP,
    CONSTRAINT fk_grades_marks FOREIGN KEY (activity_marks_id)
      REFERENCES activity_marks(id) ON DELETE CASCADE,
    UNIQUE (activity_marks_id)
);
```

### Extend Existing Table (Example: Attendance)
```sql
-- Add teacher remarks
ALTER TABLE attendance 
ADD COLUMN remarks VARCHAR(200),
ADD COLUMN marked_by VARCHAR(100),
ADD COLUMN marked_at TIMESTAMP;
```

### Add New Relationship (Example: Prerequisites)
```sql
CREATE TABLE prerequisites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    activity_id INT NOT NULL,
    prerequisite_activity_id INT NOT NULL,
    CONSTRAINT fk_prereq_activity FOREIGN KEY (activity_id)
      REFERENCES activities(id) ON DELETE CASCADE,
    CONSTRAINT fk_prereq_prerequisite FOREIGN KEY (prerequisite_activity_id)
      REFERENCES activities(id) ON DELETE CASCADE
);
```

---

## 🎓 Educational Notes

### Why This Design?

1. **Separation of Concerns**
   - `users` table isolated for security
   - `attendance` separate from student info for flexibility

2. **Flexibility**
   - Multiple activities per class
   - Multiple marks per student
   - Easy to add attendance without affecting marks

3. **Maintainability**
   - Clear relationships (FK constraints)
   - Cascade deletes prevent orphaned records
   - Composite keys ensure data uniqueness

4. **Performance**
   - Strategic indices on foreign keys
   - Composite keys optimize common queries
   - ENUM types faster than VARCHAR

### Common Questions

**Q: Why not store current_class in students with history?**
A: Current design simpler, history tracking would need separate table

**Q: Why composite key in attendance?**
A: Prevents duplicate entries (one entry per student per day)

**Q: Can a student take multiple classes?**
A: Current design: No (class_id is singular). Extend with junction table for many-to-many

---

## 📚 Related Documentation

- See [ARCHITECTURE.md](ARCHITECTURE.md) for system architecture
- See [API_REFERENCE.md](API_REFERENCE.md) for data access patterns
- See [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) for detailed table specs
- See [SETUP_GUIDE.md](SETUP_GUIDE.md) for implementation details

---

**ER Diagram Documentation © 2026 - STM**