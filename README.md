# BlogVerse - Full Stack Blogging Application

## Project Overview

BlogVerse is a full-stack blogging web application developed
using React.js, Node.js, and MongoDB. It provides user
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
- REST API

### Database

- MongoDB

### Development Tools

- Visual Studio Code
- Git
- GitHub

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
and configure the required environment variables,
including the MongoDB connection settings.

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
- Live Deployment

## Developer

**Sahil Borole**

GitHub: [Sahilborole99](https://github.com/Sahilborole99)

## Project Status

Under active development.

## Repository

https://github.com/Sahilborole99/blogverse-fullstack