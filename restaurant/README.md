# 🍽️ Restaurant Management System
### DBMS Mini Project | Node.js + MySQL + HTML/CSS/JS

---

## 📁 Project Structure

```
restaurant/
├── config/
│   └── db.js              ← MySQL connection
├── database/
│   └── schema.sql         ← All tables + sample data
├── public/
│   └── index.html         ← Complete frontend (7 pages)
├── routes/
│   └── api.js             ← All API endpoints
├── .env                   ← Database credentials
├── package.json
├── server.js              ← Express server entry point
└── README.md
```

---

## 🚀 Step-by-Step Setup

### STEP 1 — Install Prerequisites
Make sure you have these installed:
- **Node.js**: https://nodejs.org (download LTS version)
- **MySQL**: https://dev.mysql.com/downloads/installer/
- **VS Code**: https://code.visualstudio.com

Verify installation:
```bash
node -v
npm -v
mysql --version
```

---

### STEP 2 — Set Up the Database

Open MySQL Workbench or MySQL terminal and run:
```bash
mysql -u root -p
```
Then paste the contents of `database/schema.sql`, OR run:
```bash
mysql -u root -p < database/schema.sql
```
This creates the `restaurant_db` database with all tables and sample data.

---

### STEP 3 — Configure Environment

Open the `.env` file and update your MySQL password:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_mysql_password   ← Change this!
DB_NAME=restaurant_db
PORT=5000
```

---

### STEP 4 — Install Node.js Dependencies

Open VS Code terminal (`Ctrl + ``) and run:
```bash
npm install
```
This installs: express, mysql2, cors, dotenv, nodemon

---

### STEP 5 — Start the Server

```bash
npm start
```
Or for auto-restart on file changes:
```bash
npm run dev
```

You should see:
```
✅ Connected to MySQL database
🍽️  Restaurant Management System running at http://localhost:5000
```

---

### STEP 6 — Open the Website

Open your browser and go to:
```
http://localhost:5000
```

---

## 📡 API Endpoints Reference

| Method | Endpoint              | Description           |
|--------|-----------------------|-----------------------|
| GET    | /api/staff            | Get all staff         |
| POST   | /api/staff            | Add new staff         |
| DELETE | /api/staff/:id        | Delete staff          |
| GET    | /api/menu             | Get all menu items    |
| POST   | /api/menu             | Add menu item         |
| DELETE | /api/menu/:id         | Delete menu item      |
| GET    | /api/tables           | Get all tables        |
| PUT    | /api/tables/:id       | Update table status   |
| GET    | /api/reservations     | Get all reservations  |
| POST   | /api/reservations     | Add reservation       |
| DELETE | /api/reservations/:id | Cancel reservation    |
| GET    | /api/orders           | Get all orders        |
| POST   | /api/orders           | Create new order      |
| PUT    | /api/orders/:id       | Update order status   |
| GET    | /api/billing          | Get billing history   |
| POST   | /api/billing          | Generate bill         |
| GET    | /api/dashboard/stats  | Dashboard statistics  |

---

## 🗄️ Database Tables

| Table         | Description                          |
|---------------|--------------------------------------|
| staff         | Employee records & shifts            |
| menu          | Food items with categories & prices  |
| tables        | Restaurant seating layout            |
| reservations  | Customer table bookings              |
| orders        | Active & past orders                 |
| order_items   | Items within each order              |
| billing       | Payment & invoice records            |

---

## 🔧 Troubleshooting

**"Database connection failed"**
→ Check your MySQL password in `.env`
→ Make sure MySQL service is running

**"Cannot find module"**
→ Run `npm install` again

**Page shows "Server offline"**
→ Make sure `npm start` is running
→ Check if port 5000 is free
