# ⚙️ EduCourse Backend (Server-Side)

##  Project Description

This is the backend (server-side) of the EduCourse system built using Node.js, Express, and MongoDB.

It handles:

 User Authentication (Register/Login/Logout)
 Session Management
 Course CRUD Operations
 Database interaction



##  Technologies Used

 Node.js
 Express.js
 MongoDB
 Mongoose
 Express Session
 bcrypt.js



##  Project Structure

backend/
│── server.js
│── models/
│   ├── User.js
│   ├── Course.js
│── routes/
│   ├── authRoutes.js
│   ├── courseRoutes.js
│── controllers/
│   ├── authController.js
│   ├── courseController.js
│── middleware/
│   ├── authMiddleware.js



##  How to Run (Step-by-Step)

### 🔹 Step 1: Install Node.js

Download and install Node.js:

  https://nodejs.org/

Check installation:

node -v
npm -v



### 🔹 Step 2: Install MongoDB

Download MongoDB:

 https://www.mongodb.com/try/download/community

After installation, start MongoDB service.



### 🔹 Step 3: Open Project

Open terminal in backend folder.



### 🔹 Step 4: Install Dependencies

Run:

npm install



### 🔹 Step 5: Start Server

Run:

node server.js



### 🔹 Step 6: Verify Server

You should see:

MongoDB Connected
Server running on port 5000



### 🔹 Step 7: Test API

Open browser:

http://127.0.0.1:5000/api/auth/session

Expected:

{ "loggedIn": false }



##  Features

 User Registration with hashed passwords
 Login with session handling
 Logout functionality
 Add Course
 View Courses
 Update Course
 Delete Course
 Protected Routes



##  API Endpoints

### Auth Routes

POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/session



### Course Routes

POST   /api/courses/add
GET    /api/courses
PUT    /api/courses/:id
DELETE /api/courses/:id



##  Important Configuration

CORS:

origin: http://127.0.0.1:5500
credentials: true

Session:

sameSite: "lax"



##  Frontend Requirement

Frontend must run on:

http://127.0.0.1:5500



##  Author

EduCourse Student Project by Anwar007
