# BlogVerse - Full Stack Blogging Application

## Live Demo

[View Live Project](https://blogverse-fullstack-indol.vercel.app/)

## Project Overview

BlogVerse is a full-stack blogging web application developed
using React.js, Node.js, Express.js, and MongoDB. It provides user
authentication, blog management, and an admin dashboard
through a clean and user-friendly interface.

## Features

- User Signup and Login
- User Authentication
- User Logout
- Create, Read, Update, and Delete Blog Posts (CRUD)
- Admin Dashboard
- Blog Post Management
- Frontend and Backend Integration
- MongoDB Database Integration
- Live Cloud Deployment

## Technologies Used

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- Vite
- Axios
- React Router

### Backend

- Node.js
- Express.js
- REST API
- JWT Authentication
- Bcrypt

### Database

- MongoDB
- MongoDB Atlas
- Mongoose

### Development Tools

- Visual Studio Code
- Git
- GitHub

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Version Control: GitHub

## Project Structure

```text
blogverse-fullstack/
├── backend/
│   ├── controllers/
│   ├── database/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context-api/
│   │   └── config.js
│   ├── vercel.json
│   └── package.json
├── screenshots/
│   ├── Login.png
│   ├── Signup.png
│   ├── Home.png
│   └── Admin.png
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sahilborole99/blogverse-fullstack.git
cd blogverse-fullstack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a local `.env` file inside the backend folder
and configure the required environment variables.

```env
PORT=4002
DB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Use your actual MongoDB connection string and a secure JWT secret.

Do not upload the `.env` file or sensitive credentials to GitHub.

Start the backend server:

```bash
npm start
```

Backend URL:

```text
http://localhost:4002
```

### 3. Frontend Setup

Open a new terminal from the main project folder:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL (default):

```text
http://localhost:5173
```

## Project Screenshots

### Login Page

![Login Page](screenshots/Login.png)

### Signup Page

![Signup Page](screenshots/Signup.png)

### Home Page

![Home Page](screenshots/Home.png)

### Admin Dashboard

![Admin Dashboard](screenshots/Admin.png)

## Future Enhancements

- Blog Categories and Search
- Blog Image Upload
- Comments and Likes
- Pagination

## Developer

**Sahil Borole**

GitHub: [Sahilborole99](https://github.com/Sahilborole99)

## Project Status

Successfully deployed and live.

The application is hosted on Vercel and Render,
with MongoDB Atlas as the cloud database.

Note: The backend uses Render's free hosting plan.
The initial request may take longer after inactivity.

## Repository

[GitHub Source Code](https://github.com/Sahilborole99/blogverse-fullstack)