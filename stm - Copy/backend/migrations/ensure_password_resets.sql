-- ================================================
-- Ensure Password Resets Table Exists
-- ================================================
-- This creates the password_resets table if missing
-- ================================================

USE student_management;

CREATE TABLE IF NOT EXISTS password_resets (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(120) NOT NULL,
    code_hash CHAR(64) NOT NULL,
    expires_at DATETIME NOT NULL,
    used_at DATETIME NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_password_resets_email_created (email, created_at),
    INDEX idx_password_resets_expires_at (expires_at)
);

-- Verify table was created
SELECT 'password_resets table ready' AS status;
SHOW TABLES LIKE 'password_resets';
