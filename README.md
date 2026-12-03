# 🌐 Backend Development Journey

Welcome to my centralized Backend Development repository! This repository documents my hands-on journey mastering backend engineering with **Node.js, Express.js, MongoDB, RESTful APIs, and Production Architecture** — from initial server setup and networking fundamentals to database integration, authentication, and scalable APIs.

---

## 📚 Table of Contents
- [🗺️ Architecture & Repository Overview](#️-architecture--repository-overview)
- [📖 Study Notes & Handbooks](#-study-notes--handbooks)
- [📂 Projects & Modules Directory](#-projects--modules-directory)
- [🚀 Getting Started & How to Run](#-getting-started--how-to-run)
- [🛠️ Tech Stack & Ecosystem](#️-tech-stack--ecosystem)

---

## 🗺️ Architecture & Repository Overview

The repository is organized progressively into numbered module folders, each focusing on a core backend concept, architectural pattern, or hands-on implementation:

```text
Backend Development/
├── .gitignore                   # Global ignore file (node_modules, .env)
├── README.md                    # Repository documentation and module matrix
├── notes.md                     # Centralized comprehensive study handbook
├── 01/                          # Module 01: Server setup, Express instance, body-parser, routing & Mongoose
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── 02/                          # Module 02: Full MVC Architecture & Todo CRUD API with MongoDB
│   ├── config/database.js
│   ├── controllers/
│   ├── models/Todo.js
│   ├── routes/todos.js
│   ├── .env
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
└── 03/                          # Module 03: Blog App with MongoDB Relationships, $push/$pull & .populate()
    ├── config/database.js
    ├── controllers/
    │   ├── commentController.js
    │   ├── likeController.js
    │   └── postController.js
    ├── models/
    │   ├── commentModel.js
    │   ├── likeModel.js
    │   └── postModel.js
    ├── routes/blog.js
    ├── .env
    ├── index.js
    ├── package.json
    └── package-lock.json
├── 04/                          # Module 04: Dummy MERN App (Frontend + Backend)
│   ├── backend/
│   └── frontend/
└── 05/                          # Module 05: Authentication & Authorization (JWT, bcrypt, Cookies, RBAC)
    ├── config/database.js
    ├── controllers/Auth.js
    ├── middlewares/auth.js
    ├── models/User.js
    ├── routes/user.js
    ├── .env
    ├── index.js
    ├── package.json
    └── package-lock.json
└── 06/                          # Module 06: File Upload (Local, Cloudinary, Video, Compression & Nodemailer)
    ├── config/
    │   ├── cloudinary.js
    │   ├── database.js
    │   └── nodemailer.js
    ├── controllers/fileUpload.js
    ├── models/File.js
    ├── routes/FileUpload.js
    ├── .env
    ├── index.js
    ├── package.json
    └── package-lock.json
```

---

## 📖 Study Notes & Handbooks

All theoretical foundations, networking mechanisms, protocol lifecycle rules, code walkthroughs, and interview cheat sheets are documented in the centralized handbook:

- 👉 **[📘 Centralized Handbook: notes.md](./notes.md)** — The complete reference guide covering backend architectures, DNS resolution, TCP three-way handshake, HTTP methods, idempotence, Express internals, Postman testing, MongoDB tooling, and CRUD operations.

### Key Conceptual Topics Covered:
1. **What is Backend Development?** – Client-Server model, business logic execution, data persistence, and authorization boundaries.
2. **DNS (Domain Name System)** – Domain translation hierarchy (Browser/OS cache ➔ Recursive Resolver ➔ Root ➔ TLD ➔ Authoritative Name Server).
3. **TCP Three-Way Handshake** – Reliable connection setup (`SYN` ➔ `SYN-ACK` ➔ `ACK`) before HTTP data transmission.
4. **HTTP Protocol & Methods** – Request/Response cycle anatomy, `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, and status code ranges (2xx, 3xx, 4xx, 5xx).
5. **Idempotence in APIs** – Safe vs. Idempotent methods and real-world importance for network retries and payment reliability.
6. **Express.js Architecture** – Express factory, routing pipeline, and abstraction over Node's native `http` module.
7. **Middleware & Body Parsing** – Why `req.body` is `undefined` by default and how `body-parser` / `express.json()` parse incoming request streams.
8. **API Testing with Postman** – Constructing `POST` requests, setting headers, transmitting JSON bodies, and inspecting server logs.
9. **MongoDB Ecosystem (`mongosh` & Compass)** – Document databases vs SQL, BSON format, port `27017`, CLI shell management, and visual GUI inspection.
10. **MongoDB CRUD Operations** – Document lifecycle: `insertOne`/`insertMany`, filtered queries with `find`/`findOne`, `$set` atomic updates, and `deleteOne`/`deleteMany`.
11. **Database Connectivity with Mongoose** – `mongoose.connect()`, Promise-based handling, and IPv4 loopback (`127.0.0.1`) resolution in Node.js 18+.
12. **MVC Architecture & Controller Pattern** – Separation of concerns across Models, Controllers, and Routes with async/await database operations and structured JSON responses.

---

## 📂 Projects & Modules Directory

| # | Folder | Tech Stack | Description | Key Learnings | Status |
|---|---|---|---|---|---|
| **01** | [`01`](./01) | Node.js, Express 5, Body-Parser, Mongoose, MongoDB | Express server, REST endpoints & MongoDB database connection | `express()`, `app.listen()`, `GET /`, `POST /api/cars`, `bodyParser.json()`, `req.body`, Postman testing, `mongoose.connect()`, `127.0.0.1` IPv4 loopback resolution | ✅ Completed |
| **02** | [`02`](./02) | Node.js, Express, Mongoose, MongoDB, Dotenv | Complete Todo CRUD API with full MVC architecture & MongoDB integration | `express.Router()`, Mongoose Schema/Model validation, async Controllers, `Todo.create()`, `find()`, `findById()`, `findByIdAndUpdate()`, `findByIdAndDelete()`, `req.params`, Postman verification | ✅ Completed |
| **03** | [`03`](./03) | Node.js, Express, Mongoose, MongoDB, Dotenv | Blog App with relational document references, Likes & Comments | Schema references (`ObjectId`, `ref`), `$push` (liking/commenting), `$pull` (unliking), `.populate()` query hydration, `findOneAndDelete()` | ✅ Completed |
| **04** | [`04`](./04) | React, Tailwind CSS, Express, Mongoose, CORS | Dummy MERN full-stack starter app | Connecting React (`axios`) to Express API with `cors` | 🛠️ Practice |
| **05** | [`05`](./05) | Node.js, Express 5, Mongoose, bcrypt, JWT, cookie-parser | Authentication & Authorization API with Role-Based Access Control | Password hashing (`bcrypt`), `jwt.sign`/`jwt.verify`, `httpOnly` cookies, `cookie-parser`, `auth` / `isStudent` / `isAdmin` middlewares | ✅ Completed |
| **06** | [`06`](./06) | Node.js, Express 5, Mongoose, express-fileupload, Cloudinary, Nodemailer | File upload service with local storage, cloud media & automated email alerts | `express-fileupload` (`useTempFiles`), Cloudinary (`v2`, `resource_type: "auto"`, `quality`), Mongoose `.post("save")` hook, Nodemailer `createTransport` | ✅ Completed |

---

## 🚀 Getting Started & How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.x or later recommended)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) & [MongoDB Compass](https://www.mongodb.com/try/download/compass)
- [Postman](https://www.postman.com/) (or curl / Thunder Client) for API testing

### Running Module 01

1. Clone the repository:
   ```bash
   git clone https://github.com/spant671-ux/Backend-Development.git
   cd Backend-Development
   ```

2. Navigate into the module folder:
   ```bash
   cd 01
   ```

3. Install project dependencies:
   ```bash
   npm install
   ```

4. Ensure your local MongoDB service is running (Port `27017`).

5. Start the server:
   ```bash
   node server.js
   ```
   *(Or run with automatic reload on changes)*:
   ```bash
   node --watch server.js
   ```

6. Test the endpoints:
   - **GET Route**: Open `http://localhost:3000` in your browser to see `"Hii, How are you?"`.
   - **POST Route**: Send a `POST` request to `http://localhost:3000/api/cars` via Postman with JSON body:
     ```json
     {
       "name": "Thar",
       "brand": "Mahindra"
     }
     ```
   - **Database Connection**: Terminal logs `"Server started at port:3000"` and `"Connection successful!"`.

---

## 🛠️ Tech Stack & Ecosystem

- **Runtime**: Node.js (V8 Engine & libuv)
- **Framework**: Express.js
- **Database**: MongoDB (NoSQL / BSON)
- **ODM (Object Data Modeling)**: Mongoose
- **Database Tooling**: `mongosh` (CLI), MongoDB Compass (GUI)
- **Middleware**: `body-parser`
- **Testing & Tooling**: Postman, Git & GitHub
- **Package Manager**: npm
