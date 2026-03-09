-- ================================================
-- User Isolation Migration
-- ================================================
-- Adds user_id to all main tables for multi-tenancy
-- Each user will only see their own data
-- ================================================

USE student_management;

-- Add user_id column to classes table (if missing)
SET @sql = IF(
	(SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
	 WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'classes' AND COLUMN_NAME = 'user_id') = 0,
	'ALTER TABLE classes ADD COLUMN user_id INT NOT NULL DEFAULT 1 AFTER id',
	'SELECT 1'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add foreign key on classes.user_id (if missing)
SET @sql = IF(
	(SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS
	 WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'classes' AND CONSTRAINT_NAME = 'fk_classes_user' AND CONSTRAINT_TYPE = 'FOREIGN KEY') = 0,
	'ALTER TABLE classes ADD CONSTRAINT fk_classes_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE',
	'SELECT 1'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add index on classes.user_id (if missing)
SET @sql = IF(
	(SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS
	 WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'classes' AND INDEX_NAME = 'idx_classes_user_id') = 0,
	'CREATE INDEX idx_classes_user_id ON classes(user_id)',
	'SELECT 1'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add user_id column to students table (inherited from class)
-- We'll use a computed approach - students belong to classes, classes belong to users

-- Add user_id column to activities table (if missing)
SET @sql = IF(
	(SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
	 WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'activities' AND COLUMN_NAME = 'user_id') = 0,
	'ALTER TABLE activities ADD COLUMN user_id INT NOT NULL DEFAULT 1 AFTER id',
	'SELECT 1'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add foreign key on activities.user_id (if missing)
SET @sql = IF(
	(SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS
	 WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'activities' AND CONSTRAINT_NAME = 'fk_activities_user' AND CONSTRAINT_TYPE = 'FOREIGN KEY') = 0,
	'ALTER TABLE activities ADD CONSTRAINT fk_activities_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE',
	'SELECT 1'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add index on activities.user_id (if missing)
SET @sql = IF(
	(SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS
	 WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'activities' AND INDEX_NAME = 'idx_activities_user_id') = 0,
	'CREATE INDEX idx_activities_user_id ON activities(user_id)',
	'SELECT 1'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Update existing records to belong to admin user (id=1)
UPDATE classes SET user_id = 1 WHERE user_id = 0 OR user_id IS NULL;
UPDATE activities SET user_id = 1 WHERE user_id = 0 OR user_id IS NULL;

-- Add name field to users table for better user management (if missing)
SET @sql = IF(
	(SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
	 WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'users' AND COLUMN_NAME = 'name') = 0,
	'ALTER TABLE users ADD COLUMN name VARCHAR(200) DEFAULT NULL AFTER email',
	'SELECT 1'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

UPDATE users SET name = 'Admin User' WHERE email = 'admin@stm.local';
