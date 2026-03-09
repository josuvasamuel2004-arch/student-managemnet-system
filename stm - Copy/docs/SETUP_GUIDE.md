# 🔧 Setup & Installation Guide

**STM - Student Management System**  
Version 2.0 | Last Updated: March 6, 2026

---

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Start (5 Minutes)](#quick-start-5-minutes)
- [Step-by-Step Installation](#step-by-step-installation)
- [Environment Configuration](#environment-configuration)
- [Verification](#verification)
- [Troubleshooting](#troubleshooting)
- [Advanced Setup](#advanced-setup)

---

## Prerequisites

### System Requirements

| Requirement | Minimum | Recommended |
|-------------|---------|-------------|
| Node.js | v14 | v18 LTS |
| npm | v6 | v9 |
| MySQL | 8.0 | 8.0+ |
| RAM | 2GB | 4GB+ |
| Disk Space | 500MB | 1GB+ |
| OS | Windows/Mac/Linux | Any |

### Software to Install

1. **Node.js & npm**
   - Download: https://nodejs.org/
   - Choose LTS version
   - Verify: `node -v` and `npm -v`

2. **MySQL Server & Workbench**
   - Download: https://dev.mysql.com/downloads/mysql/
   - MySQL Server 8.0 Community Edition
   - MySQL Workbench for GUI management

3. **Code Editor (Optional)**
   - VS Code: https://code.visualstudio.com/
   - For backend development and debugging

4. **Git (Optional)**
   - For version control: https://git-scm.com/

---

## Quick Start (5 Minutes)

### Step 1: Setup Database
```bash
# Start MySQL Server
mysqld --console

# In another terminal, run initialization script
mysql -u root -p < database_schema.sql
```

### Step 2: Setup Backend
```bash
cd backend

# Create .env file
echo PORT=3000 > .env
echo DB_HOST=localhost >> .env
echo DB_USER=root >> .env
echo DB_PASSWORD=yourpassword >> .env
echo DB_NAME=student_management >> .env

# Install dependencies and start
npm install
npm run dev
```

### Step 3: Access Application
```
Open browser: http://localhost:3000
Login: admin@stm.local / admin123
```

---

## Step-by-Step Installation

### Part 1: Install Node.js

**Windows:**
1. Download Node.js from https://nodejs.org/
2. Run the installer
3. Follow the setup wizard (accept defaults)
4. Verify installation:
   ```bash
   node -v
   npm -v
   ```

**Mac (Homebrew):**
```bash
brew install node
```

**Linux (Ubuntu):**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

---

### Part 2: Install MySQL Server

**Windows:**
1. Download MySQL Community Server installer
2. Run MSI installer
3. Choose: Development Default Setup
4. Configure MySQL Server:
   - Port: 3306 (default)
   - Advanced Config: Dev Machine
5. MySQL Notifier will show status

**Mac (Homebrew):**
```bash
brew install mysql
brew tap homebrew/services
brew services start mysql
```

**Linux (Ubuntu):**
```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo mysql_secure_installation
sudo systemctl start mysql
```

**Verify MySQL:**
```bash
mysql -u root -p
# Enter password, you should see mysql> prompt
# Type: exit
```

---

### Part 3: Create Database

**Using MySQL Command Line:**
```bash
mysql -u root -p -e "source database_schema.sql"
# Enter your MySQL password when prompted
```

**Using MySQL Workbench (GUI):**
1. Open MySQL Workbench
2. Double-click your connection
3. File → Open SQL Script
4. Select: database_schema.sql
5. Click: ⚡ (Execute)
6. Enter password if prompted

**Verify Database Created:**
```bash
mysql -u root -p -e "SHOW DATABASES;"
# You should see: student_management
```

---

### Part 4: Setup Backend Server

#### Clone or Extract Files
```bash
# If you have the code as ZIP:
unzip stm.zip
cd stm/backend
```

#### Create Environment File (.env)

**Windows (PowerShell):**
```powershell
@"
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management
"@ | Out-File -Encoding UTF8 .env
```

**Mac/Linux:**
```bash
cat > .env << EOF
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management
EOF
```

#### Install Dependencies
```bash
npm install
```

This will install:
- express (web framework)
- mysql2 (database driver)
- multer (file upload)
- xlsx (Excel handling)
- bcrypt (password hashing)
- cors (cross-origin requests)
- dotenv (environment variables)

#### Start Server
```bash
# Production mode
npm start

# OR Development mode (with auto-reload)
npm run dev
```

You should see:
```
Server running on port 3000
Database connected successfully
```

---

### Part 5: Access Frontend

1. Open browser: http://localhost:3000
2. You should see login page
3. Login with:
   - **Email:** admin@stm.local
   - **Password:** admin123
4. You're in! 🎉

---

## Environment Configuration

### .env File Reference

| Variable | Value | Notes |
|----------|-------|-------|
| PORT | 3000 | Backend server port |
| DB_HOST | localhost | MySQL server address |
| DB_PORT | 3306 | MySQL port (default) |
| DB_USER | root | MySQL username |
| DB_PASSWORD | your_password | Your MySQL password |
| DB_NAME | student_management | Database name |

### Security Note
- Never commit `.env` to version control
- Change default MySQL password immediately
- Use strong passwords in production
- Check `.gitignore` includes `.env`

---

## Verification

### Verify Installation

#### 1. Check Backend is Running
```bash
curl http://localhost:3000/api/classes
# Should return JSON (may be empty)
```

#### 2. Check Database Connection
```bash
mysql -u root -p -e "USE student_management; SHOW TABLES;"
# Should show 6 tables
```

#### 3. Check Frontend Loads
```
Open: http://localhost:3000
Should see: Login page with form
```

#### 4. Check Default User
```bash
mysql -u root -p student_management -e "SELECT * FROM users;"
# Should show admin@stm.local
```

#### 5. Test Login
1. Go to http://localhost:3000
2. Enter: admin@stm.local / admin123
3. Should redirect to dashboard

---

## Troubleshooting

### Issue 1: "Can't connect to MySQL server"

**Symptoms:** Error when starting backend

**Solutions:**
1. Verify MySQL is running:
   ```bash
   mysqladmin -u root -p status
   ```
2. Check TCP port 3306 is open:
   ```bash
   netstat -an | grep 3306
   ```
3. Verify .env credentials:
   - Try logging in manually: `mysql -u root -p`
4. Restart MySQL:
   ```bash
   # Windows: Services → Restart MySQL
   # Mac: brew services restart mysql
   # Linux: sudo systemctl restart mysql
   ```

### Issue 2: "Port 3000 already in use"

**Symptoms:** "EADDRINUSE :::3000"

**Solutions:**
1. Find process using port:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   
   # Mac/Linux
   lsof -i :3000
   ```
2. Kill the process:
   ```bash
   # Windows
   taskkill /PID <PID> /F
   
   # Mac/Linux
   kill -9 <PID>
   ```
3. Or use different port in .env: `PORT=3001`

### Issue 3: "Database schema.sql not found"

**Solution:**
1. Verify file location: `c:\stm\database_schema.sql`
2. Run with full path:
   ```bash
   mysql -u root -p < "C:\path\to\database_schema.sql"
   ```
3. Or use MySQL Workbench to open and execute

### Issue 4: "Cannot login after setup"

**Solutions:**
1. Verify user exists:
   ```bash
   mysql -u root -p -e "SELECT * FROM student_management.users;"
   ```
2. If empty, insert user:
   ```sql
   INSERT INTO student_management.users (email, password)
   VALUES ('admin@stm.local', 'admin123');
   ```
3. Clear browser cache: Ctrl+Shift+Delete
4. Try incognito/private window

### Issue 5: "npm install fails"

**Solutions:**
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```
2. Update npm:
   ```bash
   npm install -g npm@latest
   ```
3. Install specific versions:
   ```bash
   npm install --save express@4.21.2 mysql2@3.14.2
   ```

### Issue 6: "Excel import not working"

**Solutions:**
1. Check file format: Must be .xlsx or .xls
2. Verify column headers in exact order:
   - Name, Reg No, Email, Phone, Gender, Batch, Comments
3. Check file size < 5MB
4. Ensure class_id is selected
5. Check backend console for errors

---

## Advanced Setup

### Using Docker (Optional)

If you prefer containerization:

**Docker Compose:**
```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: student_management
    ports:
      - "3306:3306"
    volumes:
      - ./database_schema.sql:/docker-entrypoint-initdb.d/init.sql

  backend:
    build: ./backend
    ports:
      - "3000:3000"
    depends_on:
      - mysql
    environment:
      DB_HOST: mysql
      DB_USER: root
      DB_PASSWORD: root
```

Run: `docker-compose up`

### Production Deployment

For production environment:

1. **Use Environment Variables**
   ```bash
   export PORT=8080
   export DB_HOST=prod-mysql.example.com
   export DB_USER=app_user
   export DB_PASSWORD=secure_password
   ```

2. **Use Process Manager**
   ```bash
   npm install -g pm2
   pm2 start server.js --name "STM"
   ```

3. **Configure Reverse Proxy** (Nginx)
   ```nginx
   upstream stm {
     server localhost:3000;
   }
   
   server {
     listen 80;
     server_name stm.example.com;
     
     location / {
       proxy_pass http://stm;
     }
   }
   ```

4. **Enable HTTPS**
   ```bash
   # Use Let's Encrypt with Certbot
   certbot certonly --standalone -d stm.example.com
   ```

### Database Backups

**Automated Backup Script:**
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mysqldump -u root -p student_management > backup_$DATE.sql
echo "Backup created: backup_$DATE.sql"
```

Restore from backup:
```bash
mysql -u root -p student_management < backup_20260306_120000.sql
```

---

## Performance Tuning

### MySQL Optimization

Add to MySQL configuration:
```ini
[mysqld]
max_connections=200
default_storage_engine=InnoDB
innodb_buffer_pool_size=1G
innodb_log_file_size=512M
```

### Node.js Optimization

```bash
# Increase Node.js memory
node --max-old-space-size=4096 server.js

# Use clustering for multi-core
# (requires code changes)
```

### Database Indexing

Already optimized in schema:
- Student lookup by class
- Student search by name
- Attendance queries
- Activity filtering
- Marks lookups

---

## Support Resources

- **Node.js Docs:** https://nodejs.org/docs/
- **MySQL Docs:** https://dev.mysql.com/doc/
- **Express.js:** https://expressjs.com/
- **Troubleshooting:** Check backend console logs

---

**Setup Guide © 2026 - STM**