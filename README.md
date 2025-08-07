# ⚙️ Mini EdTech Learning Platform - Backend

This is the **backend API** for the Mini EdTech Learning Platform — built with:

- 🛠️ Node.js + Express.js
- 🧠 GraphQL (Apollo Server)
- 🧬 Prisma ORM
- 🗄️ PostgreSQL (via NeonDB)
- ☁️ Deployed on Railway

It powers the frontend hosted on Vercel and handles course management, enrollment, and role-based access logic.

---

## 🌐 Live API Endpoint (Deployed)

[🔗 Open GraphQL Playground]((http://localhost:4000/graphql))


---

## 📚 Features

- Query all courses
- View course by ID
- Enroll user into a course
- Role-based editing (professor can update course)
- Integrated with PostgreSQL via Prisma

---

## 📦 Tech Stack

| Layer     | Technology             |
|-----------|------------------------|
| Language  | Node.js (JavaScript)   |
| API       | Express + Apollo GraphQL |
| ORM       | Prisma                 |
| Database  | PostgreSQL (NeonDB)    |
| Hosting   | Railway (Live backend) |

---

## 🚀 Getting Started (Run Locally)

### 1. Clone the Repo

```bash
git clone https://github.com/sindhusathreyas/edtech-backend.git
cd https://github.com/sindhusathreyas/edtech-backend.git
npm install
npx prisma migrate dev --name init
npx prisma studio
# Sample .env
DATABASE_URL=postgresql://neondb_owner:yourpassword@yourhost.neon.tech/yourdbname?sslmode=require
Replace the values with your actual NeonDB or PostgreSQL connection string.

This is used by Prisma to connect your backend to the database.
Start the Server
node index.js
