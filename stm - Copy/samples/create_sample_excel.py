#!/usr/bin/env python3
"""
Generate sample student Excel file using only openpyxl
"""

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
import os

# Define sample student data
students_data = [
    {
        'name': 'Aarav Kumar',
        'reg_no': 'CSE2024001',
        'phone': '9876543210',
        'email': 'aarav.kumar@college.edu',
        'gender': 'Male',
        'batch': '2024',
        'comments': 'Consistent performer'
    },
    {
        'name': 'Anisha Sharma',
        'reg_no': 'CSE2024002',
        'phone': '9876543211',
        'email': 'anisha.sharma@college.edu',
        'gender': 'Female',
        'batch': '2024',
        'comments': 'Excellent in academics'
    },
    {
        'name': 'Rohan Singh',
        'reg_no': 'CSE2024003',
        'phone': '9876543212',
        'email': 'rohan.singh@college.edu',
        'gender': 'Male',
        'batch': '2024',
        'comments': 'Good participation'
    },
    {
        'name': 'Priya Verma',
        'reg_no': 'CSE2024004',
        'phone': '9876543213',
        'email': 'priya.verma@college.edu',
        'gender': 'Female',
        'batch': '2024',
        'comments': 'Needs improvement in math'
    },
    {
        'name': 'Vikram Patel',
        'reg_no': 'CSE2024005',
        'phone': '9876543214',
        'email': 'vikram.patel@college.edu',
        'gender': 'Male',
        'batch': '2024',
        'comments': 'Creative problem solver'
    },
    {
        'name': 'Neha Gupta',
        'reg_no': 'CSE2024006',
        'phone': '9876543215',
        'email': 'neha.gupta@college.edu',
        'gender': 'Female',
        'batch': '2024',
        'comments': 'Strong in programming'
    },
    {
        'name': 'Arjun Reddy',
        'reg_no': 'CSE2024007',
        'phone': '9876543216',
        'email': 'arjun.reddy@college.edu',
        'gender': 'Male',
        'batch': '2024',
        'comments': 'Regular attendee'
    },
    {
        'name': 'Divya Nair',
        'reg_no': 'CSE2024008',
        'phone': '9876543217',
        'email': 'divya.nair@college.edu',
        'gender': 'Female',
        'batch': '2024',
        'comments': 'Excellent communication skills'
    },
    {
        'name': 'Nitin Joshi',
        'reg_no': 'CSE2024009',
        'phone': '9876543218',
        'email': 'nitin.joshi@college.edu',
        'gender': 'Male',
        'batch': '2024',
        'comments': 'Team player'
    },
    {
        'name': 'Pooja Singh',
        'reg_no': 'CSE2024010',
        'phone': '9876543219',
        'email': 'pooja.singh@college.edu',
        'gender': 'Female',
        'batch': '2024',
        'comments': 'Diligent and focused'
    },
    {
        'name': 'Karan Malhotra',
        'reg_no': 'CSE2024011',
        'phone': '9876543220',
        'email': 'karan.malhotra@college.edu',
        'gender': 'Male',
        'batch': '2024',
        'comments': 'Good in databases'
    },
    {
        'name': 'Shreya Desai',
        'reg_no': 'CSE2024012',
        'phone': '9876543221',
        'email': 'shreya.desai@college.edu',
        'gender': 'Female',
        'batch': '2024',
        'comments': 'Quick learner'
    }
]

# Create a new workbook
wb = Workbook()
ws = wb.active
ws.title = 'Students'

# Define headers
headers = ['name', 'reg_no', 'phone', 'email', 'gender', 'batch', 'comments']

# Write headers
for col_num, header in enumerate(headers, 1):
    cell = ws.cell(row=1, column=col_num)
    cell.value = header
    cell.font = Font(bold=True, color='FFFFFF', size=12)
    cell.fill = PatternFill(start_color='4472C4', end_color='4472C4', fill_type='solid')
    cell.alignment = Alignment(horizontal='center', vertical='center')

# Write data rows
for row_num, student in enumerate(students_data, 2):
    for col_num, header in enumerate(headers, 1):
        cell = ws.cell(row=row_num, column=col_num)
        cell.value = student.get(header, '')
        cell.alignment = Alignment(horizontal='left', vertical='center')

# Auto-adjust column widths
for col_num, header in enumerate(headers, 1):
    max_length = len(header)
    for row in ws.iter_rows(min_row=2, max_row=len(students_data) + 1, min_col=col_num, max_col=col_num):
        for cell in row:
            try:
                if len(str(cell.value)) > max_length:
                    max_length = len(str(cell.value))
            except:
                pass
    column_letter = ws.cell(row=1, column=col_num).column_letter
    ws.column_dimensions[column_letter].width = min(max_length + 2, 50)

# Save the workbook
output_file = 'sample_students.xlsx'
wb.save(output_file)

print("=" * 70)
print("✅ SAMPLE STUDENTS EXCEL FILE GENERATED SUCCESSFULLY!")
print("=" * 70)
print(f"\n📁 File Name: {output_file}")
print(f"📍 Location: {os.path.abspath(output_file)}")
print(f"👥 Total Students: {len(students_data)}")

print("\n" + "=" * 70)
print("STUDENT DATA INCLUDED:")
print("=" * 70)
for i, student in enumerate(students_data, 1):
    print(f"{i:2d}. {student['name']:20s} | {student['reg_no']:12s} | {student['email']}")

print("\n" + "=" * 70)
print("HOW TO USE THIS FILE:")
print("=" * 70)
print("1. Open the Student Management System")
print("2. Login with credentials (Email: admin@stm.local, Password: admin123)")
print("3. Navigate to Students section")
print("4. Click 'Import from Excel' button")
print("5. Select the file: sample_students.xlsx")
print("6. Choose a class (CSE-A, CSE-B, or ECE-A)")
print("7. Click Import")
print("\n✨ All 12 sample students will be added to the system!")
print("=" * 70)
