##TC01 – Successful Registration

Test Case ID: REG-001
Title: Successful registration with valid data

Precondition:

User อยู่หน้า Register

Test Data:

Phone: 0812345678

OTP: 123456

Promo: ABC123

Steps:

เปิดหน้า Register

กรอก Phone

กรอก OTP

กรอก Promo Code

กด Submit

Expected Result:

ระบบพาไปหน้าถัดไป
หรือ

แสดงข้อความ Success

##TC02 – Invalid Phone Format

Test Case ID: REG-002
Title: Show error when phone format invalid

Test Data:

Phone: 123

OTP: 123456

Expected Result:

แสดงข้อความ error เช่น
“Invalid phone number”

##TC03 – Empty Required Fields

Test Case ID: REG-003
Title: Show error when required fields empty

Steps:

เปิดหน้า Register

ไม่กรอกอะไร

กด Submit

Expected Result:

แสดง error ว่า required field

##TC04 – Wrong OTP

Test Case ID: REG-004
Title: Show error when OTP incorrect

Test Data:

Phone: 0812345678

OTP: 000000

Expected Result:

แสดง “Invalid OTP”