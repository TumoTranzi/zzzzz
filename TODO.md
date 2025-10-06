# LUCT Reporting Application Development TODO

## 1. Project Setup
- [x] Create backend/ and frontend/ directories
- [x] Initialize backend Node.js project (npm init)
- [x] Install backend dependencies (express, mysql2, bcryptjs, jsonwebtoken, cors, dotenv, multer, exceljs)
- [x] Initialize frontend React app (npx create-react-app frontend)
- [x] Install frontend dependencies (axios, react-router-dom, bootstrap, react-bootstrap)

## 2. Database Setup
- [x] Create MySQL database schema (users, courses, lectures, reports, etc.)
- [x] Set up database connection in backend

## 3. Backend Development
- [x] Set up Express server with middleware
- [x] Implement authentication (register, login, JWT)
- [x] Create models for database interactions
- [x] Implement API routes for:
  - Users (CRUD, role-based)
  - Courses (CRUD)
  - Lectures (CRUD)
  - Reports (CRUD, search, export)
- [x] Add role-based access control middleware
- [x] Implement search functionality
- [x] Implement Excel export for reports

## 4. Frontend Development
- [x] Set up React routing
- [x] Create login/register components
- [x] Create dashboard components for each role (Student, Lecturer, PRL, PL)
- [x] Implement data entry form for lecturers
- [x] Add search components per module
- [x] Style with Bootstrap, ensure responsive and clear UI

## 5. Integration and Testing
- [x] Connect frontend to backend APIs
- [x] Test all functionalities (login, forms, reports, search, export)
- [x] Ensure UI is fully functional, buttons appropriately sized
- [x] Final testing and bug fixes
- [x] Automated tests created (backend and frontend) - Fixed environment issues for automated tests
