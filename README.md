# 🛠️ System Support Management System (IT Helpdesk)

A full-stack IT Ticketing & System Support Management platform built with the MERN stack. Streamlines issue tracking with Role-Based Access Control (RBAC), priority tagging, and threaded agent-user communication.

## 🚀 Features
- **Role-Based Access Control:** Separate workflows for `End Users`, `Support Agents`, and `Admins`.
- **Ticket Lifecycle:** Create, assign, prioritize (`Low`, `Medium`, `High`, `Critical`), and resolve support tickets.
- **Threaded Comments:** Built-in communication log for every ticket.
- **JWT Authentication:** Secure login and protected API routes.

## 💻 Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JSON Web Tokens (JWT) & bcryptjs

## ⚙️ Local Setup Instructions

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/system-support-management.git
cd system-support-management
\`\`\`

### 2. Backend Setup
\`\`\`bash
cd backend
npm install
cp .env.example .env  # Add your MongoDB URI and JWT Secret
npm run dev
\`\`\`

### 3. Frontend Setup
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`
