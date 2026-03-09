#!/usr/bin/env python3
"""
Generate sample student Excel file for Student Management System
"""

import pandas as pd
import openpyxl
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

# Create DataFrame
df = pd.DataFrame(students_data)

print("=" * 60)
print("Sample Student Data Generated")
print("=" * 60)
print(f"\nDataFrame Shape: {df.shape[0]} rows, {df.shape[1]} columns")
print("\nData Preview:")
print(df.to_string(index=False))

# Export to Excel with formatting
output_file = 'sample_students.xlsx'

# Write to Excel
df.to_excel(output_file, sheet_name='Students', index=False)

# Apply formatting
wb = openpyxl.load_workbook(output_file)
ws = wb.active

# Header formatting
header_fill = PatternFill(start_color='4472C4', end_color='4472C4', fill_type='solid')
header_font = Font(bold=True, color='FFFFFF', size=12)

for cell in ws[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(horizontal='center', vertical='center')

# Auto-adjust column widths
for column in ws.columns:
    max_length = 0
    column_letter = column[0].column_letter
    for cell in column:
        try:
            if len(str(cell.value)) > max_length:
                max_length = len(str(cell.value))
        except:
            pass
    adjusted_width = min(max_length + 2, 50)
    ws.column_dimensions[column_letter].width = adjusted_width

# Center align all data cells
for row in ws.iter_rows(min_row=2, max_row=ws.max_row):
    for cell in row:
        cell.alignment = Alignment(horizontal='left', vertical='center')

# Save the formatted workbook
wb.save(output_file)

print("\n" + "=" * 60)
print(f"✅ Excel file created successfully!")
print("=" * 60)
print(f"📁 File: {output_file}")
print(f"📍 Location: {os.path.abspath(output_file)}")
print(f"👥 Students included: {len(df)}")
print("\n📌 Instructions for import:")
print("1. Open the Student Management System dashboard")
print("2. Go to Students section")
print("3. Click 'Import from Excel'")
print("4. Select this file: sample_students.xlsx")
print("5. Assign a class (CSE-A, CSE-B, or ECE-A)")
print("6. Click Import to add all students")
print("=" * 60)
