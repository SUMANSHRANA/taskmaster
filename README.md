# ⚡ TaskMaster - MERN CRUD App
## Complete Setup Guide for Windows

---

## 📋 PREREQUISITES - Install These First

### 1. Node.js (REQUIRED)
- Go to: https://nodejs.org
- Download "LTS" version (the green button)
- Install it (keep all defaults)
- Restart your PC after install
- Verify: Open CMD and type: node --version

### 2. MongoDB (Already installed ✅)

---

## 🚀 STEP BY STEP SETUP

### STEP 1 — Start MongoDB
Open CMD and run:
```
mongod
```
Keep this window open! MongoDB must be running.

---

### STEP 2 — Setup Backend

Open a NEW CMD window, navigate to backend folder:
```
cd path\to\taskmaster\backend
```

Install dependencies:
```
npm install
```

Start backend server:
```
npm run dev
```

✅ You should see:
- "MongoDB Connected Successfully"
- "Server running on http://localhost:5000"

---

### STEP 3 — Setup Frontend

Open another NEW CMD window, navigate to frontend folder:
```
cd path\to\taskmaster\frontend
```

Install dependencies:
```
npm install
```

Start React app:
```
npm start
```

✅ Browser will open at http://localhost:3000

---

## 🎯 HOW TO USE THE APP

1. Go to http://localhost:3000
2. Click "Create one" to Register
3. Fill in Name, Email, Password
4. You'll be redirected to Dashboard
5. Create tasks, edit them, delete them!
6. Use filters and search to find tasks

---

## 📁 PROJECT STRUCTURE

```
taskmaster/
├── backend/
│   ├── server.js              ← Express server + Middleware + CORS
│   ├── .env                   ← Environment variables (MongoDB URI, JWT Secret)
│   ├── package.json
│   ├── models/
│   │   ├── User.js            ← Mongoose Schema + bcrypt + pre hooks
│   │   └── Task.js            ← Schema + Indexes + Relationships
│   ├── controllers/
│   │   ├── authController.js  ← Register + Login + JWT token
│   │   └── taskController.js  ← Full CRUD + Query operators
│   ├── middleware/
│   │   └── authMiddleware.js  ← JWT verification middleware
│   └── routes/
│       ├── authRoutes.js      ← Auth endpoints
│       └── taskRoutes.js      ← Task CRUD endpoints
│
└── frontend/
    ├── public/
    │   └── index.html         ← HTML shell
    ├── package.json
    └── src/
        ├── index.js           ← ReactDOM entry point
        ├── index.css          ← Global styles
        ├── App.js             ← Router + Code Splitting + Providers
        ├── context/
        │   ├── AuthContext.js ← useReducer + useContext + JWT
        │   └── TaskContext.js ← useCallback + useMemo + State
        ├── pages/
        │   ├── LoginPage.js       ← Controlled form + Validation
        │   ├── RegisterPage.js    ← Multiple inputs + Validation
        │   └── DashboardPage.js   ← Main UI + Search + Filters
        ├── components/
        │   ├── TaskCard.js    ← Props + Events + Conditional render
        │   ├── TaskModal.js   ← Create/Edit form + useEffect
        │   ├── StatsBar.js    ← Stats display + map()
        │   └── FilterBar.js   ← Filter controls
        └── utils/
            └── api.js         ← Axios + localStorage helpers
```

---

## 🔌 API ENDPOINTS

| Method | Endpoint              | Description           | Auth Required |
|--------|-----------------------|-----------------------|---------------|
| POST   | /api/auth/register    | Register new user     | No            |
| POST   | /api/auth/login       | Login user            | No            |
| GET    | /api/auth/me          | Get current user      | Yes           |
| GET    | /api/tasks            | Get all tasks         | Yes           |
| POST   | /api/tasks            | Create new task       | Yes           |
| GET    | /api/tasks/:id        | Get single task       | Yes           |
| PUT    | /api/tasks/:id        | Update task           | Yes           |
| DELETE | /api/tasks/:id        | Delete task           | Yes           |
| GET    | /api/tasks/stats      | Get task statistics   | Yes           |

---

## 🎓 INTERVIEW CONCEPTS COVERED

### JavaScript Concepts
- var, let, const | Data types | Operators
- Arrays (map, filter, find, forEach, splice, slice)
- Objects, Destructuring, Spread/Rest operator
- Promises, async/await, callbacks
- Closures, Scope, Hoisting
- Error handling (try/catch/finally)
- LocalStorage, SessionStorage
- ES6+ features (arrow functions, template literals, modules)
- JSON, Serialization/Deserialization
- Event handling, Event bubbling, preventDefault

### React Concepts
- useState, useEffect, useReducer, useContext
- useCallback, useMemo, useRef
- Controlled Components, Forms, Validation
- Context API (avoids Prop Drilling)
- React Router v6 (Routes, Route, Navigate, useNavigate)
- Code Splitting (lazy, Suspense)
- Custom Hooks
- Component lifecycle
- Props, Conditional rendering, List rendering with key
- Higher Order Components (ProtectedRoute)

### Node.js + Express Concepts
- Node.js runtime, npm, modules
- Express server setup
- Middleware (built-in, custom, third-party, error handling)
- REST API (GET, POST, PUT, DELETE, PATCH)
- HTTP Status codes
- Route parameters, Route chaining, Router objects
- CORS configuration
- Error handling middleware

### MongoDB + Mongoose Concepts
- MongoDB CRUD operations
- Mongoose Schema + Model
- Data validation in Schema
- Pre/Post hooks
- Indexes (single + compound)
- Query operators ($or, $regex, $in, comparison)
- Projection, Sorting
- Population (relationships between collections)
- Password hashing with bcrypt
- JWT authentication

---

## ⚠️ TROUBLESHOOTING

**MongoDB not connecting?**
- Make sure MongoDB service is running
- Run `mongod` in a separate terminal
- Or start MongoDB from Windows Services

**Port 5000 already in use?**
- Change PORT in backend/.env to 5001
- Update proxy in frontend/package.json to match

**npm install fails?**
- Delete node_modules folder
- Delete package-lock.json
- Run npm install again

**CORS error?**
- Make sure backend is running on port 5000
- Check frontend proxy in package.json

---

Good luck with your interviews! 🚀
