# Sample Data Files

This folder contains sample student data files and scripts to generate them.

## 📊 Available Sample Files

### Excel Files
- **`sample_students.xlsx`** - 12 CSE students with full details (name, reg_no, phone, email, gender, batch, comments)
- **`ece_students.xlsx`** - 15 ECE students with basic details (name, reg_no only)

### Python Scripts
- **`create_sample_excel.py`** - Generates `sample_students.xlsx` with full student details
- **`create_ece_students.py`** - Generates `ece_students.xlsx` with basic student info
- **`generate_sample_students.py`** - Alternative script using pandas (requires pandas installation)

### Jupyter Notebook
- **`sample_students.ipynb`** - Interactive notebook for generating sample student data

## 🚀 How to Use

### Import Sample Students into System

1. Start the server from the backend folder:
   ```bash
   cd ../backend
   npm run dev
   ```

2. Open the application in browser:
   ```
   http://localhost:3000
   ```

3. Login with default credentials:
   - Email: `admin@stm.local`
   - Password: `admin123`

4. Go to **Students** section

5. Click **Import** button

6. Select one of the Excel files:
   - `sample_students.xlsx` for CSE students with full details
   - `ece_students.xlsx` for ECE students with basic info

7. Choose the appropriate class (CSE-A, CSE-B, or ECE-A)

8. Click **Import**

### Generate New Sample Files

To regenerate or create new sample files:

```bash
# Using the simple Python script (no dependencies)
python create_sample_excel.py
python create_ece_students.py

# Using the pandas-based script (requires: pip install pandas openpyxl)
python generate_sample_students.py
```

## 📋 Excel File Format

For importing students, your Excel file should have these columns:

### Required Columns:
- `name` - Student's full name
- `reg_no` - Registration number (must be unique)

### Optional Columns:
- `phone` - Contact number
- `email` - Email address
- `gender` - Male/Female
- `batch` - Year/Batch (e.g., "2024")
- `comments` - Additional notes (max 200 characters)

## 💡 Tips

- You can create your own Excel files following the format above
- The import function supports alternate column names:
  - Registration: `reg_no`, `regno`, `register number`, `reg number`
  - Contact: `phone`, `mobile`, `contact`
  - Email: `email`, `e-mail`
  - Gender: `gender`, `sex`
  - Year: `batch`, `year`
  - Notes: `comments`, `remarks`, `notes`

- After importing, you can edit individual student details through the UI
- Use the Export feature to download existing student data
