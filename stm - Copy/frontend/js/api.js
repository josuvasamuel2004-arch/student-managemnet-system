const API_BASE_URL = 'http://localhost:3000';

// Get current user ID from session
function getCurrentUserId() {
    try {
        const session = JSON.parse(localStorage.getItem('session') || '{}');
        return session.user?.id || null;
    } catch {
        return null;
    }
}

async function apiCall(endpoint, method = 'GET', body = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };
    if (body) {
        options.body = JSON.stringify(body);
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        
        // Check if response is JSON
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            // Server returned non-JSON (likely HTML error page)
            const text = await response.text();
            console.error('Server returned non-JSON response:', text.substring(0, 200));
            throw new Error('Server error - please ensure the backend is running properly and database is configured');
        }
        
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'API Error');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Global functions to load classes into dropdowns
async function loadClassesDropdown(selectId) {
    try {
        const userId = getCurrentUserId();
        if (!userId) {
            console.error('User not logged in');
            return;
        }
        const classes = await apiCall(`/api/classes?user_id=${userId}`);
        const select = document.getElementById(selectId);
        if (!select) return;

        select.innerHTML = '<option value="">Select a Class</option>';
        classes.forEach(c => {
            select.innerHTML += `<option value="${c.id}">${c.class_name}</option>`;
        });

        // Auto-select first class if available
        if (classes.length > 0) {
            select.value = classes[0].id;
            // Trigger change event
            const event = new Event('change');
            select.dispatchEvent(event);
        }
    } catch (e) {
        console.error("Failed to load classes");
    }
}

// Students API
async function loadStudents(classId) {
    try {
        const userId = getCurrentUserId();
        if (!userId) return [];
        return await apiCall(`/api/students?class_id=${classId}&user_id=${userId}`);
    } catch (error) {
        console.error("Error loading students:", error);
        return [];
    }
}

// Activities API
async function getActivities(classId) {
    try {
        const userId = getCurrentUserId();
        if (!userId) return [];
        return await apiCall(`/api/activities?class_id=${classId}&user_id=${userId}`);
    } catch (error) {
        console.error("Error loading activities:", error);
        return [];
    }
}

async function createActivity(classId, title, maxMarks) {
        const userId = getCurrentUserId();
    return await apiCall('/api/activities', 'POST', {
        class_id: classId,
        title: title,
        max_marks: maxMarks,
        user_id: userId
    });
}

async function updateActivity(id, title, maxMarks) {
    return await apiCall(`/api/activities/${id}`, 'PUT', {
        title: title,
        max_marks: maxMarks
    });
}

async function deleteActivity(id) {
    return await apiCall(`/api/activities/${id}`, 'DELETE');
}

// Activity Marks API
async function getActivityMarks(activityId) {
    try {
        const userId = getCurrentUserId();
        if (!userId) return [];
        return await apiCall(`/api/activity-marks?activity_id=${activityId}&user_id=${userId}`);
    } catch (error) {
        console.error("Error loading marks:", error);
        return [];
    }
}

async function saveActivityMarks(activityId, studentId, marks) {
    return await apiCall('/api/activity-marks', 'POST', {
        activity_id: activityId,
        student_id: studentId,
        marks: marks
    });
}
