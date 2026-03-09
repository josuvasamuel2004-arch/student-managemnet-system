-- ================================================
-- Add Test User for Multi-Tenancy Testing
-- ================================================
-- Creates a second user to test user isolation
-- ================================================

USE student_management;

-- Add a test user (password will be auto-hashed on first login: testuser123)
INSERT INTO users (email, password, name)
VALUES ('testuser@stm.local', 'testuser123', 'Test User')
ON DUPLICATE KEY UPDATE email = VALUES(email);

-- Show all users
SELECT id, email, name FROM users;
