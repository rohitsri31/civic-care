# 🏛️ Civic Care
### Smart Complaint Management Dashboard

> A full-stack web application for citizens to report civic issues and for administrators to track, manage, and resolve them — all in one place.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-FB015B?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure login & registration with role-based access control
- 📊 **Live Dashboard** — Real-time stats: total, pending, in-progress, and resolved complaints
- 📝 **Complaint Management** — Submit, search, filter, and update complaints
- 📈 **Analytics** — Monthly trend charts and department workload distribution
- 🏢 **Department View** — Visual breakdown of complaints by department
- 🔔 **Notifications** — Real-time alerts for status changes and escalations
- 👤 **Role-Based Access** — Citizens, Department Heads, and Admins each see different views
- ⚙️ **Settings** — Profile info and in-app password change

---

## 🖥️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Custom CSS-in-JS |
| Backend | Node.js, Express 4 |
| Database | MongoDB 8 + Mongoose |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Charts | Custom SVG BarChart & DonutChart |

---

## 📁 Project Structure

```
civic-care/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection
│   │   ├── middleware/
│   │   │   ├── auth.js               # JWT protect + authorize
│   │   │   └── errorHandler.js       # Global error handler
│   │   ├── models/
│   │   │   ├── User.js               # User schema (bcrypt hashed passwords)
│   │   │   ├── Complaint.js          # Complaint schema (auto-generated IDs)
│   │   │   └── Notification.js       # Notification schema
│   │   ├── routes/
│   │   │   ├── auth.js               # /api/auth
│   │   │   ├── complaints.js         # /api/complaints
│   │   │   ├── analytics.js          # /api/analytics
│   │   │   ├── notifications.js      # /api/notifications
│   │   │   └── users.js              # /api/users
│   │   ├── seed.js                   # Demo data seeder
│   │   └── server.js                 # Entry point
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── api.js                # Fetch helper (auto JWT header)
    │   ├── context/
    │   │   └── AuthContext.jsx       # Auth state + token management
    │   ├── pages/
    │   │   └── LoginPage.jsx         # Login & Register
    │   ├── components/
    │   │   ├── layout/               # TopBar, Sidebar
    │   │   ├── tabs/                 # Dashboard, Complaints, Analytics, Departments, Settings
    │   │   ├── modals/               # NewComplaintModal, ComplaintDetailModal
    │   │   ├── charts/               # BarChart, DonutChart
    │   │   └── common/               # Badge, StatCard
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **MongoDB** running locally on port `27017`

### 1. Clone the repository

```bash
git clone https://github.com/your-username/civic-care.git
cd civic-care
```

### 2. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend (in a new terminal)
cd frontend
npm install
```

### 3. Configure environment variables

**`backend/.env`**
```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/civic-care
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**`frontend/.env`**
```env
VITE_API_URL=http://localhost:5001/api
```

### 4. Seed the database

```bash
# From inside the backend/ folder
node src/seed.js
```

### 5. Start the servers

```bash
# Terminal 1 — Backend (from backend/)
npm run dev

# Terminal 2 — Frontend (from frontend/)
npm run dev
```

- **Backend** → http://localhost:5001
- **Frontend** → http://localhost:5173

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| 👑 Admin | admin@civiccare.com | admin123 |
| 🏢 Department Head | ravi@civiccare.com | ravi1234 |
| 👤 Citizen | arjun@example.com | pass1234 |

---

## 📡 API Reference

### Auth
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Login and receive JWT |
| `GET` | `/api/auth/me` | Private | Get current user profile |
| `PUT` | `/api/auth/change-password` | Private | Update password |

### Complaints
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/complaints` | Private | List complaints (role-filtered) |
| `POST` | `/api/complaints` | Private | Submit a new complaint |
| `GET` | `/api/complaints/:id` | Private | Get complaint details |
| `PUT` | `/api/complaints/:id/status` | Admin / Dept Head | Update complaint status |
| `PUT` | `/api/complaints/:id/priority` | Admin | Escalate/change priority |
| `DELETE` | `/api/complaints/:id` | Admin | Delete a complaint |

### Analytics
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/analytics/summary` | Admin / Dept Head | Total counts summary |
| `GET` | `/api/analytics/monthly` | Admin / Dept Head | 6-month trend data |
| `GET` | `/api/analytics/by-department` | Admin | Complaints per department |
| `GET` | `/api/analytics/by-status` | Admin / Dept Head | Status breakdown |
| `GET` | `/api/analytics/by-priority` | Admin / Dept Head | Priority breakdown |

### Notifications
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/notifications` | Private | Get all notifications |
| `PUT` | `/api/notifications/:id/read` | Private | Mark one as read |
| `PUT` | `/api/notifications/read-all` | Private | Mark all as read |
| `DELETE` | `/api/notifications/:id` | Private | Delete a notification |

### Users *(Admin only)*
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/users` | List all users |
| `GET` | `/api/users/:id` | Get a single user |
| `PUT` | `/api/users/:id` | Update role / department |
| `DELETE` | `/api/users/:id` | Deactivate a user |

---

## 🔒 Role Permissions

| Feature | Citizen | Dept Head | Admin |
|---|:---:|:---:|:---:|
| Submit complaint | ✅ | ✅ | ✅ |
| View own complaints | ✅ | ✅ | ✅ |
| View all complaints | ❌ | ✅ (dept) | ✅ |
| Update complaint status | ❌ | ✅ (dept) | ✅ |
| Update priority | ❌ | ❌ | ✅ |
| View analytics | ❌ | ✅ | ✅ |
| Manage users | ❌ | ❌ | ✅ |
| Delete complaints | ❌ | ❌ | ✅ |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch — `git checkout -b feature/your-feature`
3. Commit your changes — `git commit -m "Add your feature"`
4. Push to the branch — `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
  <p>Built with ❤️ for better civic engagement</p>
</div>
