-- ================================================
-- Complete Migration Script - Run All At Once
-- ================================================
-- This combines all necessary migrations
-- Run this in MySQL Workbench or MySQL client
-- ================================================

USE student_management;

-- ================================================
-- 1. Add password_resets table (if not exists)
-- ================================================
CREATE TABLE IF NOT EXISTS password_resets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(120) NOT NULL,
    code_hash CHAR(64) NOT NULL,
    expires_at DATETIME NOT NULL,
    used_at DATETIME DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email_expiry (email, expires_at),
    INDEX idx_code_hash (code_hash)
);

-- ================================================
-- 2. Add user_id columns for multi-tenancy
-- ================================================

-- Add user_id to classes table
ALTER TABLE classes 
ADD COLUMN IF NOT EXISTS user_id INT NOT NULL DEFAULT 1 AFTER id;

-- Add foreign key if not exists
SET @fk_exists = (
    SELECT COUNT(*)
    FROM information_schema.TABLE_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = 'student_management'
    AND CONSTRAINT_NAME = 'fk_classes_user'
    AND TABLE_NAME = 'classes'
);

SET @sql_fk_classes = IF(
    @fk_exists = 0,
    'ALTER TABLE classes ADD CONSTRAINT fk_classes_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE',
    'SELECT "Foreign key fk_classes_user already exists" AS message'
);

PREPARE stmt FROM @sql_fk_classes;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add index if not exists
CREATE INDEX IF NOT EXISTS idx_classes_user_id ON classes(user_id);

-- Add user_id to activities table
ALTER TABLE activities
ADD COLUMN IF NOT EXISTS user_id INT NOT NULL DEFAULT 1 AFTER id;

-- Add foreign key if not exists
SET @fk_exists_act = (
    SELECT COUNT(*)
    FROM information_schema.TABLE_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = 'student_management'
    AND CONSTRAINT_NAME = 'fk_activities_user'
    AND TABLE_NAME = 'activities'
);

SET @sql_fk_activities = IF(
    @fk_exists_act = 0,
    'ALTER TABLE activities ADD CONSTRAINT fk_activities_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE',
    'SELECT "Foreign key fk_activities_user already exists" AS message'
);

PREPARE stmt FROM @sql_fk_activities;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add index if not exists
CREATE INDEX IF NOT EXISTS idx_activities_user_id ON activities(user_id);

-- Update existing records to belong to admin user (id=1)
UPDATE classes SET user_id = 1 WHERE user_id = 0 OR user_id IS NULL;
UPDATE activities SET user_id = 1 WHERE user_id = 0 OR user_id IS NULL;

-- Add name field to users table for better user management
ALTER TABLE users
ADD COLUMN IF NOT EXISTS name VARCHAR(200) DEFAULT NULL AFTER email;

UPDATE users SET name = 'Admin User' WHERE email = 'admin@stm.local' AND (name IS NULL OR name = '');

-- ================================================
-- 3. Add test user for multi-tenancy testing
-- ================================================
INSERT INTO users (email, password, name)
VALUES ('testuser@stm.local', 'testuser123', 'Test User')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- ================================================
-- Show final state
-- ================================================
SELECT '=== Users ===' AS '';
SELECT id, email, name, created_at FROM users;

SELECT '=== Classes Count by User ===' AS '';
SELECT u.email, u.name, COUNT(c.id) as class_count
FROM users u
LEFT JOIN classes c ON u.id = c.user_id
GROUP BY u.id;

SELECT '=== Migration Complete ===' AS '';
SELECT 'All migrations applied successfully!' AS message;
SELECT 'Login with admin@stm.local / admin123 or testuser@stm.local / testuser123' AS next_step;
