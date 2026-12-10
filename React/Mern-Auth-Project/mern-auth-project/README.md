# MERN Auth Project

A simple MERN (MongoDB, Express, React, Node.js) authentication application with signup and login functionality.

## Project Structure

```
mern-auth-project/
├── backend/
│   ├── Controllers/
│   ├── Middlewares/
│   ├── Models/
│   ├── Routes/
│   ├── index.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── pages/
    │   ├── App.js
    │   ├── index.js
    │   └── utils.js
    └── package.json
```

## Installation & Setup

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Make sure `.env` file has:
```
PORT=8080
MONGO_CONN=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

4. Start the server:
```bash
npm start
```

Server runs on `http://localhost:8080`

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the application:
```bash
npm start
```

Frontend runs on `http://localhost:3000`

## Features

- ✅ User Signup with validation
- ✅ User Login with JWT authentication
- ✅ Protected Routes (Home page)
- ✅ Logout functionality
- ✅ Form validation
- ✅ Error/Success notifications using React-Toastify

## API Endpoints

### Authentication Routes

- **POST** `/auth/signup` - Register new user
  - Body: `{ name, email, password }`

- **POST** `/auth/login` - Login user
  - Body: `{ email, password }`
  - Response: `{ jwtToken, name, email }`

## How to Test

1. Start both backend and frontend servers
2. Go to `http://localhost:3000/signup`
3. Create a new account with name, email, and password
4. Login with your credentials
5. You'll be redirected to the home page
6. Click logout to exit

## Technologies Used

**Backend:**
- Node.js
- Express.js
- MongoDB
- JWT (JSON Web Token)
- Bcrypt (Password hashing)

**Frontend:**
- React
- React Router
- React-Toastify
- Fetch API

## Notes

- Passwords are hashed using bcrypt before storing
- JWT tokens expire in 1 hour
- All requests to backend require proper CORS headers
- Make sure MongoDB connection string is valid
