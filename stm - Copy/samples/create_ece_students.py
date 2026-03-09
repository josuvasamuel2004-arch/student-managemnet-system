#!/usr/bin/env python3
"""
Generate ECE class student Excel file with only name and reg_no
"""

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
import os

# Define ECE student data (only name and reg_no)
students_data = [
    {'name': 'Aditya Sharma', 'reg_no': 'ECE2024001'},
    {'name': 'Aishwarya Reddy', 'reg_no': 'ECE2024002'},
    {'name': 'Akash Verma', 'reg_no': 'ECE2024003'},
    {'name': 'Anjali Patel', 'reg_no': 'ECE2024004'},
    {'name': 'Arpit Kumar', 'reg_no': 'ECE2024005'},
    {'name': 'Bhavna Singh', 'reg_no': 'ECE2024006'},
    {'name': 'Chirag Gupta', 'reg_no': 'ECE2024007'},
    {'name': 'Deepika Nair', 'reg_no': 'ECE2024008'},
    {'name': 'Gaurav Joshi', 'reg_no': 'ECE2024009'},
    {'name': 'Ishita Malhotra', 'reg_no': 'ECE2024010'},
    {'name': 'Kabir Desai', 'reg_no': 'ECE2024011'},
    {'name': 'Kavya Mehta', 'reg_no': 'ECE2024012'},
    {'name': 'Lakshmi Rao', 'reg_no': 'ECE2024013'},
    {'name': 'Manish Kapoor', 'reg_no': 'ECE2024014'},
    {'name': 'Nandini Iyer', 'reg_no': 'ECE2024015'},
]

# Create a new workbook
wb = Workbook()
ws = wb.active
ws.title = 'Students'

# Define headers (only name and reg_no)
headers = ['name', 'reg_no']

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
output_file = 'ece_students.xlsx'
wb.save(output_file)

print("=" * 70)
print("✅ ECE STUDENTS EXCEL FILE GENERATED SUCCESSFULLY!")
print("=" * 70)
print(f"\n📁 File Name: {output_file}")
print(f"📍 Location: {os.path.abspath(output_file)}")
print(f"👥 Total Students: {len(students_data)}")

print("\n" + "=" * 70)
print("STUDENT DATA INCLUDED (NAME & REG_NO ONLY):")
print("=" * 70)
for i, student in enumerate(students_data, 1):
    print(f"{i:2d}. {student['name']:25s} | {student['reg_no']}")

print("\n" + "=" * 70)
print("HOW TO USE THIS FILE:")
print("=" * 70)
print("1. Open the Student Management System")
print("2. Login with: admin@stm.local / admin123")
print("3. Navigate to Students section")
print("4. Click 'Import from Excel' button")
print("5. Select the file: ece_students.xlsx")
print("6. Choose class: ECE-A")
print("7. Click Import")
print("\n✨ All 15 ECE students will be added to the system!")
print("=" * 70)
