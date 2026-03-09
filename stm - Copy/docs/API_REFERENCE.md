# 🔌 API Reference

**STM - Student Management System REST API**  
Version 2.0 | Last Updated: March 6, 2026

---

## 📋 Table of Contents

- [Base URL & Authentication](#base-url--authentication)
- [Authentication Endpoints](#authentication-endpoints)
- [Classes Endpoints](#classes-endpoints)
- [Students Endpoints](#students-endpoints)
- [Attendance Endpoints](#attendance-endpoints)
- [Activities Endpoints](#activities-endpoints)
- [Activity Marks Endpoints](#activity-marks-endpoints)
- [Error Codes](#error-codes)
- [Rate Limiting](#rate-limiting)

---

## Base URL & Authentication

### Base URL
```
Development: http://localhost:3000/api
Production:  https://api.stm.example.com/api
```

### Request Headers
```
Content-Type: application/json
Authorization: Bearer <token> (future implementation)
```

### Response Format
All responses are JSON with standard format:
```json
{
  "success": true/false,
  "message": "Human readable message",
  "data": { },
  "error": "Error message if success=false"
}
```

---

## Authentication Endpoints

### POST /auth/login
Login with email and password.

**Request:**
```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "admin@stm.local",
  "password": "admin123"
}
```

**Response 200 (Success):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "email": "admin@stm.local"
    },
    "sessionId": "abc123..."
  }
}
```

**Response 401 (Invalid Credentials):**
```json
{
  "success": false,
  "message": "Invalid email or password",
  "error": "INVALID_CREDENTIALS"
}
```

**Curl Example:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@stm.local","password":"admin123"}'
```

---

### POST /auth/logout
Logout current user and end session.

**Request:**
```bash
POST http://localhost:3000/api/auth/logout
```

**Response 200:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### POST /auth/password-reset/request
Request password reset (sends code to email).

**Request:**
```bash
POST http://localhost:3000/api/auth/password-reset/request
Content-Type: application/json

{
  "email": "admin@stm.local"
}
```

**Response 200:**
```json
{
  "success": true,
  "message": "Password reset code sent to email"
}
```

---

### POST /auth/password-reset/confirm
Confirm password reset with code.

**Request:**
```bash
POST http://localhost:3000/api/auth/password-reset/confirm
Content-Type: application/json

{
  "email": "admin@stm.local",
  "code": "ABC123",
  "newPassword": "newPassword123"
}
```

**Response 200:**
```json
{
  "success": true,
  "message": "Password updated successfully"
}
```

---

## Classes Endpoints

### GET /classes
Retrieve all classes.

**Request:**
```bash
GET http://localhost:3000/api/classes
```

**Response 200:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "class_name": "CSE-A",
      "created_at": "2026-03-01T10:30:00.000Z"
    },
    {
      "id": 2,
      "class_name": "CSE-B",
      "created_at": "2026-03-01T10:31:00.000Z"
    },
    {
      "id": 3,
      "class_name": "ECE-A",
      "created_at": "2026-03-01T10:32:00.000Z"
    }
  ]
}
```

**Query Parameters:** None

---

### POST /classes
Create new class.

**Request:**
```bash
POST http://localhost:3000/api/classes
Content-Type: application/json

{
  "class_name": "ECE-B"
}
```

**Request Body:**
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| class_name | string | Yes | Unique class name (e.g., "CSE-A") |

**Response 201 (Created):**
```json
{
  "success": true,
  "message": "Class created successfully",
  "data": {
    "id": 4,
    "class_name": "ECE-B",
    "created_at": "2026-03-06T14:00:00.000Z"
  }
}
```

**Response 400 (Validation Error):**
```json
{
  "success": false,
  "message": "Validation failed",
  "error": "Class name is required"
}
```

---

### DELETE /classes/:id
Delete a class and all associated data.

**Request:**
```bash
DELETE http://localhost:3000/api/classes/1
```

**Path Parameters:**
| Param | Type | Required | Notes |
|-------|------|----------|-------|
| id | integer | Yes | Class ID |

**Response 200:**
```json
{
  "success": true,
  "message": "Class deleted successfully"
}
```

**Response 404 (Not Found):**
```json
{
  "success": false,
  "message": "Class not found",
  "error": "CLASS_NOT_FOUND"
}
```

---

## Students Endpoints

### GET /students
Retrieve students with optional filters.

**Request:**
```bash
GET http://localhost:3000/api/students?class_id=1&name=John
```

**Query Parameters:**
| Param | Type | Required | Notes |
|-------|------|----------|-------|
| class_id | integer | No | Filter by class |
| name | string | No | Search by name (partial match) |
| page | integer | No | Page number for pagination |
| limit | integer | No | Records per page |

**Response 200:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "reg_no": "CS001",
      "class_id": 1,
      "email": "john@example.com",
      "phone": "9876543210",
      "gender": "Male",
      "batch": "2022",
      "comments": "Good student",
      "created_at": "2026-03-01T10:00:00.000Z"
    }
  ]
}
```

---

### POST /students
Create individual student.

**Request:**
```bash
POST http://localhost:3000/api/students
Content-Type: application/json

{
  "name": "Jane Smith",
  "reg_no": "CS002",
  "class_id": 1,
  "email": "jane@example.com",
  "phone": "9876543211",
  "gender": "Female",
  "batch": "2022",
  "comments": "Excellent performer"
}
```

**Request Body:**
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| name | string | Yes | Full name |
| reg_no | string | Yes | Registration number (unique) |
| class_id | integer | Yes | Class ID |
| email | string | No | Email address |
| phone | string | No | Contact number |
| gender | string | No | Male/Female/Other |
| batch | string | No | Batch year |
| comments | string | No | Additional comments |

**Response 201:**
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": { "id": 50, "reg_no": "CS002" }
}
```

---

### POST /students/import
Bulk import students from Excel file.

**Request:**
```bash
POST http://localhost:3000/api/students/import
Content-Type: multipart/form-data

file: <Excel file>
class_id: 1 (optional, or in file)
```

**Expected Excel Columns (in order):**
1. Name
2. Reg No
3. Email
4. Phone
5. Gender
6. Batch
7. Comments

**Example Excel Row:**
```
| John Doe | CS001 | john@test.com | 9876543210 | Male | 2022 | Notes |
```

**Response 201:**
```json
{
  "success": true,
  "message": "Students imported successfully",
  "data": {
    "uploaded": 50,
    "failed": 2,
    "details": [
      {
        "row": 5,
        "error": "Duplicate registration number"
      }
    ]
  }
}
```

---

### GET /students/export
Export students to Excel file.

**Request:**
```bash
GET http://localhost:3000/api/students/export?class_id=1
```

**Query Parameters:**
| Param | Type | Required | Notes |
|-------|------|----------|-------|
| class_id | integer | No | Export specific class only |

**Response:** 
- HTTP 200 with Excel file attachment
- Filename: `students_export_YYYYMMDD.xlsx`
- Contains all student data with headers

---

### PUT /students/:id
Update student information.

**Request:**
```bash
PUT http://localhost:3000/api/students/1
Content-Type: application/json

{
  "name": "Jane Smith Updated",
  "email": "jane.updated@example.com",
  "phone": "9999999999"
}
```

**Response 200:**
```json
{
  "success": true,
  "message": "Student updated successfully"
}
```

---

### DELETE /students/:id
Delete a student.

**Request:**
```bash
DELETE http://localhost:3000/api/students/1
```

**Response 200:**
```json
{
  "success": true,
  "message": "Student deleted successfully"
}
```

---

## Attendance Endpoints

### GET /attendance
Retrieve attendance records.

**Request:**
```bash
GET http://localhost:3000/api/attendance?class_id=1&start_date=2026-03-01&end_date=2026-03-31
```

**Query Parameters:**
| Param | Type | Required | Notes |
|-------|------|----------|-------|
| class_id | integer | Yes | Class ID |
| start_date | string | No | Start date (YYYY-MM-DD) |
| end_date | string | No | End date (YYYY-MM-DD) |
| student_id | integer | No | Specific student |

**Response 200:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "student_id": 1,
      "student_name": "John Doe",
      "class_id": 1,
      "date": "2026-03-01",
      "status": "Present",
      "created_at": "2026-03-01T09:00:00.000Z"
    }
  ]
}
```

---

### POST /attendance
Mark attendance for students.

**Request:**
```bash
POST http://localhost:3000/api/attendance
Content-Type: application/json

{
  "class_id": 1,
  "date": "2026-03-06",
  "attendance": [
    {
      "student_id": 1,
      "status": "Present"
    },
    {
      "student_id": 2,
      "status": "Absent"
    }
  ]
}
```

**Request Body:**
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| class_id | integer | Yes | Class ID |
| date | string | Yes | Date (YYYY-MM-DD) |
| attendance | array | Yes | Array of attendance records |
| attendance[].student_id | integer | Yes | Student ID |
| attendance[].status | string | Yes | "Present" or "Absent" |

**Response 201:**
```json
{
  "success": true,
  "message": "Attendance marked successfully",
  "data": {
    "marked": 2,
    "date": "2026-03-06"
  }
}
```

---

### GET /attendance/report
Generate attendance report.

**Request:**
```bash
GET http://localhost:3000/api/attendance/report?class_id=1
```

**Query Parameters:**
| Param | Type | Required | Notes |
|-------|------|----------|-------|
| class_id | integer | Yes | Class ID |

**Response 200:**
```json
{
  "success": true,
  "data": [
    {
      "student_id": 1,
      "student_name": "John Doe",
      "reg_no": "CS001",
      "total_classes": 20,
      "total_present": 18,
      "total_absent": 2,
      "attendance_percentage": 90.0
    }
  ]
}
```

---

## Activities Endpoints

### GET /activities
Retrieve activities for a class.

**Request:**
```bash
GET http://localhost:3000/api/activities?class_id=1
```

**Query Parameters:**
| Param | Type | Required | Notes |
|-------|------|----------|-------|
| class_id | integer | Yes | Class ID |

**Response 200:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "class_id": 1,
      "title": "Quiz 1",
      "max_marks": 20,
      "created_at": "2026-03-01T10:00:00.000Z",
      "updated_at": "2026-03-01T10:00:00.000Z"
    }
  ]
}
```

---

### POST /activities
Create new activity.

**Request:**
```bash
POST http://localhost:3000/api/activities
Content-Type: application/json

{
  "class_id": 1,
  "title": "Assignment 1",
  "max_marks": 50
}
```

**Request Body:**
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| class_id | integer | Yes | Class ID |
| title | string | Yes | Activity title |
| max_marks | integer | Yes | Maximum marks (>0) |

**Response 201:**
```json
{
  "success": true,
  "message": "Activity created successfully",
  "data": { "id": 10 }
}
```

---

### PUT /activities/:id
Update activity.

**Request:**
```bash
PUT http://localhost:3000/api/activities/1
Content-Type: application/json

{
  "title": "Quiz 1 Updated",
  "max_marks": 25
}
```

**Response 200:**
```json
{
  "success": true,
  "message": "Activity updated successfully"
}
```

---

### DELETE /activities/:id
Delete activity.

**Request:**
```bash
DELETE http://localhost:3000/api/activities/1
```

**Response 200:**
```json
{
  "success": true,
  "message": "Activity deleted successfully"
}
```

---

## Activity Marks Endpoints

### GET /activity-marks
Retrieve marks for an activity.

**Request:**
```bash
GET http://localhost:3000/api/activity-marks?activity_id=1
```

**Query Parameters:**
| Param | Type | Required | Notes |
|-------|------|----------|-------|
| activity_id | integer | Yes | Activity ID |
| student_id | integer | No | Specific student |

**Response 200:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "activity_id": 1,
      "student_id": 1,
      "student_name": "John Doe",
      "marks": 18,
      "max_marks": 20,
      "percentage": 90.0
    }
  ]
}
```

---

### POST /activity-marks/save
Save or update marks for student.

**Request:**
```bash
POST http://localhost:3000/api/activity-marks/save
Content-Type: application/json

{
  "activity_id": 1,
  "student_id": 1,
  "marks": 18
}
```

**Request Body:**
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| activity_id | integer | Yes | Activity ID |
| student_id | integer | Yes | Student ID |
| marks | integer | Yes | Marks (0 ≤ marks ≤ max_marks) |

**Response 201 (New):**
```json
{
  "success": true,
  "message": "Marks saved successfully",
  "data": { "id": 100 }
}
```

**Response 200 (Updated):**
```json
{
  "success": true,
  "message": "Marks updated successfully"
}
```

---

### POST /activity-marks
Bulk save marks.

**Request:**
```bash
POST http://localhost:3000/api/activity-marks
Content-Type: application/json

{
  "marks": [
    {
      "activity_id": 1,
      "student_id": 1,
      "marks": 18
    },
    {
      "activity_id": 1,
      "student_id": 2,
      "marks": 19
    }
  ]
}
```

**Response 201:**
```json
{
  "success": true,
  "message": "Marks saved successfully",
  "data": {
    "saved": 2,
    "updated": 0
  }
}
```

---

## Error Codes

### Common HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid input data |
| 401 | Unauthorized | Login required or invalid credentials |
| 403 | Forbidden | Permission denied |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate entry (e.g., duplicate reg_no) |
| 500 | Server Error | Database or server error |

### Error Response Format

```json
{
  "success": false,
  "message": "Human readable error message",
  "error": "ERROR_CODE",
  "statusCode": 400
}
```

---

## Rate Limiting

Currently not implemented but recommended limits:

- **Authentication:** 5 requests per minute per IP
- **Data Operations:** 100 requests per minute per user
- **File Upload:** 1 file per 10 seconds per user
- **Reports:** 20 requests per minute per user

---

## Best Practices

### Error Handling
```javascript
try {
  const response = await fetch('/api/students', { method: 'GET' });
  const data = await response.json();
  
  if (!data.success) {
    console.error(data.error, data.message);
  }
} catch (error) {
  console.error('Network error:', error);
}
```

### Batch Operations
For bulk imports/updates, use batch endpoints:
- Use `/import` for student bulk upload
- Use `POST /activity-marks` for bulk marks save

### Data Validation
Always validate on frontend before sending:
- Email format validation
- Marks range validation (0 to max_marks)
- Date format validation (YYYY-MM-DD)
- Required field checks

---

**API Reference © 2026 - STM**