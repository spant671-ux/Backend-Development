# 📓 Backend Development — Student Handbook & Revision Notes
> **Designed for your physical paper notebook.**  
> High-yield, concise, conceptual mental models, diagrams, 1-line syntax formulas, and interview gotchas.

---

## 📑 Quick Navigation (Notebook Chapters)
1. [Chapter 1: Web Fundamentals & Networking](#chapter-1-web-fundamentals--networking)
2. [Chapter 2: Express.js Core Architecture](#chapter-2-expressjs-core-architecture)
3. [Chapter 3: Database & Mongoose Fundamentals](#chapter-3-database--mongoose-fundamentals)
4. [Chapter 4: MVC Architecture & The Request Lifecycle](#chapter-4-mvc-architecture--the-request-lifecycle)
5. [Chapter 5: Full CRUD Masterclass (Todo API)](#chapter-5-full-crud-masterclass-todo-api)
6. [Chapter 6: Relationships in MongoDB (Module 03 — Blog App)](#chapter-6-relationships-in-mongodb-module-03--blog-app)
7. [Chapter 7: Authentication & Authorization (Module 05 — AuthN, AuthZ & JWT)](#chapter-7-authentication--authorization-module-05--authn-authz--jwt)
8. [Chapter 8: File Uploads, Cloudinary & Email Hooks (Module 06)](#chapter-8-file-uploads-cloudinary--email-hooks-module-06)
9. [Chapter 9: Auth Flows, Nested Relations & CRUD Patterns](#chapter-9-auth-flows-nested-relations--crud-patterns)
10. [Chapter 10: Top Backend Interview Traps & Gotchas](#chapter-10-top-backend-interview-traps--gotchas)

---

## Chapter 1: Web Fundamentals & Networking

### 1.1 What is Backend?
- **Frontend (Client)**: Runs in browser/mobile. Untrusted. Handles UI/UX.
- **Backend (Server)**: Authoritative secure server. Handles **Business Logic**, **Data Persistence (DB)**, **Authentication**, and **Security**.

### 1.2 DNS Flow (Domain Name ➔ IP)
```text
Browser / Postman 
    │
    ├─► 1. Check Caches (Browser ➔ OS ➔ Router)
    ├─► 2. Recursive Resolver (ISP / 8.8.8.8)
    ├─► 3. Root Server (".")
    ├─► 4. TLD Server (".com")
    └─► 5. Authoritative Server ("example.com") ──► Returns IP: 93.184.216.34
```
- **IP Address**: Machine location (e.g., `127.0.0.1`).
- **Port**: Specific running app on that machine (e.g., `:3000`, `:27017`).
- **Socket**: Combination of `IP:Port`.

### 1.3 TCP 3-Way Handshake
Establishes a reliable connection before any HTTP data is sent:
```text
Client                         Server
  │      1. SYN (Sequence #)      │  "Can we talk?"
  ├──────────────────────────────►│
  │    2. SYN-ACK (Seq + Ack)     │  "Yes, I hear you. Can you hear me?"
  │◄──────────────────────────────┤
  │         3. ACK (Ack)          │  "Yes! Connection Established."
  ├──────────────────────────────►│
  │═══════════════════════════════│  Ready for HTTP Requests!
```

### 1.4 HTTP Methods & Idempotence
| Method | Purpose | Has Body? | Idempotent? | Meaning |
| :--- | :--- | :---: | :---: | :--- |
| **GET** | Read / Fetch data | ❌ No | ✅ Yes | Calling 10 times gives the same result, no side-effects |
| **POST** | Create new resource | ✅ Yes | ❌ No | Calling 10 times creates 10 separate entries |
| **PUT** | Replace / Update resource | ✅ Yes | ✅ Yes | Repeated calls overwrite with identical state |
| **DELETE** | Remove resource | ❌ No | ✅ Yes | 1st deletes, subsequent calls keep it deleted |

### 1.5 Common HTTP Status Codes
- **`200 OK`**: Success / Data fetched.
- **`201 Created`**: New resource successfully inserted into DB.
- **`400 Bad Request`**: Client sent invalid data (e.g., missing required field).
- **`404 Not Found`**: Target record or route does not exist.
- **`500 Internal Server Error`**: Server or DB crashed/threw an unhandled exception.

---

## Chapter 2: Express.js Core Architecture

### 2.1 Minimal Server Blueprint (5 Lines)
```javascript
const express = require('express');
const app = express();

app.use(express.json()); // Essential body-parser middleware

app.get("/", (req, res) => res.send("Server is live!"));
app.listen(3000, () => console.log("Server running on port 3000"));
```

### 2.2 Why `express.json()`?
- HTTP request bodies travel over the network as a raw stream of bytes/text.
- `express.json()` intercepts the incoming request stream, parses the JSON string, and places the resulting JavaScript object into **`req.body`**.
- Without it, `req.body` is `undefined`.

---

## Chapter 3: Database & Mongoose Fundamentals

### 3.1 SQL vs MongoDB Mental Model
| SQL (Relational) | MongoDB (NoSQL) |
| :--- | :--- |
| Database | Database |
| Table | **Collection** |
| Row / Record | **Document** (BSON / JSON-like) |
| Column | **Field** |

### 3.2 Connecting Mongoose Cleanly
```javascript
const mongoose = require('mongoose');

const dbConnect = () => {
    mongoose.connect(process.env.DATABASE_URL)
        .then(() => console.log("DB Connected Successfully"))
        .catch((err) => {
            console.error("DB Connection Failed!", err.message);
            process.exit(1); // Stop server immediately on DB failure
        });
};
module.exports = dbConnect;
```

> ⚠️ **Notebook Rule**: In modern Mongoose (v6+ / v7+ / v8+), **never** pass `{ useNewUrlParser: true, useUnifiedTopology: true }`. They are deprecated and will crash Mongoose 9.

---

## Chapter 4: MVC Architecture & The Request Lifecycle

### 4.1 What is MVC?
**Separation of Concerns** — Each folder has one job:
- **Model (`/models`)**: The Blueprint. Defines data types and validation rules.
- **View**: Frontend (React / HTML) or JSON responses.
- **Controller (`/controllers`)**: The Brain. Business logic, DB operations, try-catch.
- **Routes (`/routes`)**: The Traffic Cop. Maps URLs and HTTP methods to controllers.
- **Config (`/config`)**: Database connection setup.

### 4.2 The Request Lifecycle (Trace the Flow!)
```text
Client (Postman / Browser)
       │  Sends HTTP Request (e.g., POST /api/v1/createTodo)
       ▼
 [1] index.js
       │  1. app.use(express.json()) parses body -> req.body
       │  2. app.use("/api/v1", router) passes to routes
       ▼
 [2] routes/todos.js
       │  Matches URL path & HTTP Method (POST /createTodo)
       │  Invokes createTodo controller
       ▼
 [3] controllers/createTodo.js
       │  1. Extracts data from req.body
       │  2. Calls await Todo.create(...)
       ▼
 [4] models/Todo.js & MongoDB
       │  Validates schema rules & inserts document into DB
       │  Returns created document with _id to controller
       ▼
 [5] Response back to Client
       └─► res.status(200).json({ success: true, data: ... })
```

---

## Chapter 5: Full CRUD Masterclass (Todo API)

### 5.1 The Model Blueprint (`models/Todo.js`)
```javascript
const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    title: { type: String, required: true, maxLength: 50 },
    description: { type: String, required: true, maxLength: 50 },
    createdAt: { type: Date, required: true, default: Date.now() },
    updatedAt: { type: Date, required: true, default: Date.now() }
});

module.exports = mongoose.model("Todo", todoSchema);
```

---

### 5.2 Mongoose 1-Line CRUD Formula Sheet
Write this in a box in your notebook:

```text
┌────────────────────────────────────────────────────────────────────────────┐
│                       MONGOOSE CRUD FORMULA SHEET                          │
├─────────┬──────────────────────────────────────────────────────────────────┤
│ CREATE  │ await Model.create({ field1, field2 })                           │
├─────────┼──────────────────────────────────────────────────────────────────┤
│ READ    │ await Model.find({})            // All documents                 │
│         │ await Model.findById(id)        // Single document by _id        │
├─────────┼──────────────────────────────────────────────────────────────────┤
│ UPDATE  │ await Model.findByIdAndUpdate(                                   │
│         │   id,                                                            │
│         │   { field1, field2, updatedAt: Date.now() },                     │
│         │   { new: true }                 // RETURN UPDATED DOCUMENT!      │
│         │ )                                                                │
├─────────┼──────────────────────────────────────────────────────────────────┤
│ DELETE  │ await Model.findByIdAndDelete(id)                                │
└─────────┴──────────────────────────────────────────────────────────────────┘
```

---

### 5.3 Universal 4-Step Controller Skeleton
Every controller follows this exact 4-step structure:

```javascript
exports.myController = async (req, res) => {
    try {
        // Step 1: Extract data (from req.body or req.params)
        const { ... } = req.body;
        // const { id } = req.params;

        // Step 2: Perform DB operation with await
        const result = await Model.someMethod(...);

        // Step 3: Handle 404 (if searching by ID) and return 200 Success
        if (!result) return res.status(404).json({ success: false, message: "Not found" });
        res.status(200).json({ success: true, data: result });

    } catch (err) {
        // Step 4: Graceful Error Handling (Prevent server crash)
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
};
```

---

### 5.4 Route Mapping (`routes/todos.js`)
```javascript
const express = require("express");
const router = express.Router();

const { createTodo } = require("../controllers/createTodo");
const { getTodo, getTodoById } = require("../controllers/getTodo");
const { updateTodo } = require("../controllers/updateTodo");
const { deleteTodo } = require("../controllers/deleteTodo");

router.post("/createTodo", createTodo);         // C
router.get("/getTodos", getTodo);               // R (All)
router.get("/getTodos/:id", getTodoById);       // R (By ID)
router.put("/updateTodo/:id", updateTodo);      // U (By ID)
router.delete("/deleteTodo/:id", deleteTodo);   // D (By ID)

module.exports = router;
```

---

### 5.5 Postman Verification Table
| HTTP Method | Endpoint URL | Input | Expected Output |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/createTodo` | Body JSON: `{ "title": "...", "description": "..." }` | `200 OK` + saved object with `_id` |
| `GET` | `/api/v1/getTodos` | None | `200 OK` + array `[ { ... }, { ... } ]` |
| `GET` | `/api/v1/getTodos/:id` | URL param `id` | `200 OK` + single object (or `404`) |
| `PUT` | `/api/v1/updateTodo/:id` | URL param + Body JSON | `200 OK` + updated fields |
| `DELETE` | `/api/v1/deleteTodo/:id` | URL param `id` | `200 OK` + `{ message: "Todo deleted" }` |

---

## Chapter 6: Relationships in MongoDB (Module 03 — Blog App)

### 6.1 Relational Modeling in NoSQL: Referencing via `ObjectId`
In document databases, we link separate collections using `mongoose.Schema.Types.ObjectId` and the `ref` option (similar to Foreign Keys in SQL):

```javascript
// models/postModel.js
const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    body: { type: String, required: true },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Like"    // Refers to the Like collection
    }],
    comments: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment" // Refers to the Comment collection
    }]
});
```

---

### 6.2 The Two Array Update Operators: `$push` vs `$pull`

```text
┌────────────────────────────────────────────────────────────────────────┐
│                     ARRAY UPDATE OPERATORS                             │
├─────────┬───────────────────────────┬──────────────────────────────────┤
│ $push   │ Appends an element/ID     │ Post.findByIdAndUpdate(          │
│         │ to an array               │   postId,                        │
│         │ (Used when Liking /       │   { $push: { likes: likeId } },  │
│         │ Commenting)               │   { new: true }                  │
│         │                           │ )                                │
├─────────┼───────────────────────────┼──────────────────────────────────┤
│ $pull   │ Removes matching element  │ Post.findByIdAndUpdate(          │
│         │ / ID from an array        │   postId,                        │
│         │ (Used when Unliking)      │   { $pull: { likes: likeId } },  │
│         │                           │   { new: true }                  │
│         │                           │ )                                │
└─────────┴───────────────────────────┴──────────────────────────────────┘
```

---

### 6.3 Query Hydration: `.populate()` (The NoSQL JOIN)
By default, MongoDB only stores the 24-character hexadecimal `_id` string inside reference arrays.

To replace those raw IDs with the **actual populated documents**, chain `.populate()`:

```javascript
// Fetches all posts AND replaces IDs in likes & comments with full documents!
const posts = await Post.find()
    .populate("likes")
    .populate("comments")
    .exec();
```

---

### 6.4 The 3 Core Controller Patterns in Blog App

#### Pattern A: Adding a Child Reference (Comment or Like)
1. Extract data from `req.body`.
2. Create and `.save()` the child object (`new Comment(...)` or `new Like(...)`).
3. Update the parent post using `$push` to insert the new child's `_id`.
4. Return the updated post (hydrated via `.populate()`).

```javascript
// controllers/commentController.js
const comment = new Comment({ post, user, body });
const savedComment = await comment.save();

const updatedPost = await Post.findByIdAndUpdate(
    post,
    { $push: { comments: savedComment._id } },
    { new: true }
).populate("comments").exec();
```

#### Pattern B: Removing a Child Reference (Unlike)
1. Extract `{ post, like }` from `req.body`.
2. Delete the Like document: `Like.findOneAndDelete({ post: post, _id: like })`.
3. Update the parent post using `$pull` to remove `deletedLike._id` from `post.likes`.

```javascript
// controllers/likeController.js
const deletedLike = await Like.findOneAndDelete({ post: post, _id: like });

const updatedPost = await Post.findByIdAndUpdate(
    post,
    { $pull: { likes: deletedLike._id } },
    { new: true }
);
```

#### Pattern C: Creating & Fetching Parent Posts
```javascript
// controllers/postController.js
exports.createPost = async (req, res) => {
    const { title, body } = req.body;
    const post = new Post({ title, body });
    const savedPost = await post.save();
    res.json({ post: savedPost });
};
```

---

### 6.5 Module 03 API Endpoints Matrix (Postman Testing)
| HTTP Method | Route URL | Purpose | Body Payload |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/posts/create` | Create a new blog post | `{ "title": "My Post", "body": "Content" }` |
| `GET` | `/api/v1/posts` | Fetch all posts (hydrated) | None |
| `POST` | `/api/v1/comments/create` | Add comment to a post | `{ "post": "<post_id>", "user": "User", "body": "Nice!" }` |
| `POST` | `/api/v1/likes/like` | Like a post | `{ "post": "<post_id>", "user": "User" }` |
| `POST` | `/api/v1/likes/unlike` | Remove like from a post | `{ "post": "<post_id>", "like": "<like_id>" }` |

---

## Chapter 7: Authentication & Authorization (Module 05 — AuthN, AuthZ & JWT)

### 7.1 What are Authentication & Authorization?
Think of boarding an airplane:
- **Authentication (AuthN) — *"Who are you?"***
  - Proving your identity (like showing your Passport / ID at security).
  - In backend: verifying email + password on `/login` or verifying a JWT token.
  - If it fails ➔ **`401 Unauthorized`** (we don't know who you are).
- **Authorization (AuthZ) — *"What are you allowed to do?"***
  - Checking your permissions/role *after* we know who you are (like your boarding pass saying Economy vs. Pilot cockpit).
  - In backend: checking `role === "Admin"` or `role === "Student"`.
  - If it fails ➔ **`403 Forbidden`** (we know who you are, but you don't have permission).

> **Golden Rule**: You **always** Authenticate *before* you Authorize.

---

### 7.2 What is Hashing & Why `bcrypt`?
If a hacker leaks your database, they should **never** be able to read anyone's password.

- **What is Encryption?** Two-way scrambling using a key. You can decrypt it back to the original text. ❌ *Dangerous for passwords — if the key leaks, all passwords leak.*
- **What is Hashing?** A **one-way** mathematical fingerprint (e.g., `"abcd1234"` ➔ `"$2b$10$k9X..."`). You **cannot** reverse a hash back into `"abcd1234"`. ✅ *Safe for passwords.*
- **What is Salting?** Adding random characters to a password *before* hashing it. That way, even if two users both pick `"123456"`, their hashes in MongoDB look completely different (protects against precomputed Rainbow Table attacks).
- **What does `10` mean in `bcrypt.hash(password, 10)`?** It is the **cost factor (salt rounds)** — `bcrypt` runs $2^{10}$ (1,024) mixing rounds, making brute-force guessing slow for attackers while taking milliseconds for real users.

```text
Signup:  "abcd1234" ──► bcrypt.hash(password, 10)          ──► "$2b$10$..." (Saved in DB)
Login:   "abcd1234" ──► bcrypt.compare(input, dbHash)      ──► true / false
```

---

### 7.3 What is a JWT (JSON Web Token) & Why Do We Need It?
**The Problem:** HTTP is **stateless** — the server has zero memory of your previous request. Even if you logged in 5 seconds ago, the next request to `/admin` looks like a complete stranger unless you prove your identity again.

**The Solution (JWT):** On `/login`, the server gives you a digitally signed **"VIP wristband"** called a **JWT**. On future requests, you show that wristband instead of sending your email and password every single time.

A JWT is just 3 Base64 strings joined by dots (`Header.Payload.Signature`):
1. **Header**: Metadata — which signing algorithm is used (e.g., `HS256`) and token type (`JWT`).
2. **Payload**: The actual data (*claims*) inside the token, e.g. `{ email, id, role }`.
   - ⚠️ *Important:* Payload is **Base64-encoded, NOT encrypted!** Anyone who has the token can decode and read it, so **never put passwords or secrets inside the payload**.
3. **Signature**: `HMACSHA256(Header + Payload, JWT_SECRET)`
   - Only your server knows `JWT_SECRET`.
   - If a user edits the payload (e.g., changes `"Student"` to `"Admin"`), the signature no longer matches `JWT_SECRET`, and `jwt.verify()` immediately rejects it!

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                          JWT & COOKIE FORMULA                           │
├────────┬────────────────────────────────────────────────────────────────┤
│ Sign   │ jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "2h" }) │
│ Verify │ const decode = jwt.verify(token, process.env.JWT_SECRET)       │
│ Cookie │ res.cookie("name", token, { expires: ..., httpOnly: true })    │
└────────┴────────────────────────────────────────────────────────────────┘
```

---

### 7.4 What is a Cookie (`httpOnly`) & `cookie-parser`?
Once `/login` creates a JWT, how does the client store and send it back?
1. **Cookies (`res.cookie(...)`)**: A small piece of data the server asks the browser/Postman to store and **automatically attach** to future requests.
   - **`httpOnly: true`**: Tells the browser *"JavaScript (`document.cookie`) cannot read or steal this cookie"* — protects users from **XSS (Cross-Site Scripting)** attacks.
   - **Why `cookie-parser`?** Just like `express.json()` parses raw JSON into `req.body`, `cookie-parser` parses the raw `Cookie` header into a clean JavaScript object **`req.cookies`**.
2. **Authorization Header (`Bearer <token>`)**: Sending the token manually in HTTP headers (`Authorization: Bearer eyJ...`) — standard for mobile apps, SPAs, and APIs.
3. **Request Body (`req.body.token`)**: Sending the token inside JSON (handy when learning/testing in Postman).

---

### 7.5 What is Middleware? (`auth`, `isStudent`, `isAdmin`)
**Middleware** is a checkpoint function that runs **between** a request arriving at Express and the final route controller executing.

Every middleware receives **`(req, res, next)`**:
- **`req`**: The incoming request (we can attach data to it, like `req.user = decode`, so the *next* middleware/route can read `req.user.role`!).
- **`res`**: Used to stop the request early and send an error (`401` / `403`) if a check fails.
- **`next()`**: The "green light" function — passes control to the next middleware or route handler in the chain. Without calling `next()`, the request hangs forever.

```text
GET /api/v1/admin
       │
       ▼
 [1] cookieParser() & express.json()    ──► Parses cookies -> req.cookies, JSON -> req.body
       │
       ▼
 [2] auth(req, res, next)               ──► Reads token -> jwt.verify() -> sets req.user -> next()
       │  (Fails? -> 401 Unauthorized)
       ▼
 [3] isAdmin(req, res, next)            ──► Checks req.user.role === "Admin" -> next()
       │  (Fails? -> 403 Forbidden / 401)
       ▼
 [4] Route Handler                      ──► Sends 200 OK protected response
```

---

### 7.6 Module 05 API Endpoints Matrix
| Method | Endpoint | Middlewares | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/signup` | None | Hash password (`bcrypt`) & register user |
| `POST` | `/api/v1/login` | None | Verify password, sign JWT, set `httpOnly` cookie |
| `GET` | `/api/v1/test` | `auth` | Any logged-in user (AuthN only) |
| `GET` | `/api/v1/student` | `auth`, `isStudent` | Students only (AuthN + AuthZ) |
| `GET` | `/api/v1/admin` | `auth`, `isAdmin` | Admins only (AuthN + AuthZ) |

---

## Chapter 8: File Uploads, Cloudinary & Email Hooks (Module 06)

### 8.1 What is `express-fileupload`? (Local vs. Cloud)
`express.json()` only understands JSON text — it cannot read images or videos sent via `multipart/form-data`.
**`express-fileupload`** parses uploaded files and puts them inside **`req.files`** (e.g. `req.files.imageFile`).

- **Local Upload (`file.mv(path)`)**: Moves the uploaded file into a folder on your own server (`__dirname + "/files/..."`).
- **Cloud Upload (Cloudinary)**: We don't want to fill up our backend server's hard drive! Instead, we store media on **Cloudinary** and save only the returned **`secure_url`** string in MongoDB.
- **Why `useTempFiles: true`?** By default, `express-fileupload` keeps files in RAM. Setting `app.use(fileUpload({ useTempFiles: true, tempFileDir: "/tmp/" }))` writes a temporary file to disk so **`file.tempFilePath`** exists for Cloudinary to upload.

---

### 8.2 Cloudinary Upload, Video Support & Compression
```text
Postman (form-data) ──► req.files ──► Validate Extension ──► cloudinary.uploader.upload(tempFilePath, options)
                                                                       │
                                                                       ▼
                                                            Returns response.secure_url ──► Save in MongoDB (File.create)
```

| Feature | Cloudinary Option | Why? |
| :--- | :--- | :--- |
| **Folder organization** | `{ folder: "FileUploadApp" }` | Keeps uploads grouped inside one Cloudinary folder |
| **Videos / any file** | `options.resource_type = "auto"` | Cloudinary defaults to `"image"` — `"auto"` lets `.mp4`/`.mov` succeed |
| **Image compression** | `options.quality = 30` | Reduces file size before storing in `imageSizeReducer` |

---

### 8.3 What is a Mongoose `post` Hook & Nodemailer?
- **Mongoose Middleware (Hooks)**: Functions that run automatically **before** (`pre`) or **after** (`post`) a database action like `"save"`.
- **`fileSchema.post("save", async function(doc) { ... })`**: Every time `File.create(...)` finishes saving a new record in MongoDB, Mongoose automatically triggers this hook and passes the saved **`doc`** (`doc.email`, `doc.imageUrl`).
- **Nodemailer**: Sends automated emails from Node.js via an SMTP server (e.g., `smtp.gmail.com` + Gmail App Password):
  1. **Configure once (`config/nodemailer.js`)**: `nodemailer.createTransport({ host, auth: { user, pass } })`
  2. **Send in hook (`models/File.js`)**: `await transporter.sendMail({ from, to: doc.email, subject, html })`

---

### 8.4 Module 06 API Endpoints Matrix
| Method | Endpoint (`/api/v1/upload/...`) | `form-data` File Key | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/localfileupload` | `file` | Save file directly to local `/files/` folder |
| `POST` | `/imageupload` | `imageFile` | Upload `jpg`/`jpeg`/`png` to Cloudinary + save URL + email |
| `POST` | `/videoupload` | `videoFile` | Upload `mp4`/`mov` (`resource_type: "auto"`) + save URL + email |
| `POST` | `/imagesizereducer` | `imageFile` | Upload compressed image (`quality: 30`) + save URL + email |

---

## Chapter 9: Auth Flows, Nested Relations & CRUD Patterns

### 9.1 OTP Verification, TTL Indexes & `pre("save")` Hooks
```text
Signup Request ──► Generate 6-digit OTP ──► OTP.create() ──► pre("save") sends email ──► Saved in DB (5m TTL)
                                                                                                 │
User submits OTP ◄───────────────────────────────────────────────────────────────────────────────┘
        │
        ▼
OTP.find({ email }).sort({ createdAt: -1 }).limit(1) ──► Match? ──► Create User
```
- **TTL Index (`expires`)**: Setting `expires: 5 * 60` (in seconds) on a `Date` field tells MongoDB to automatically delete the document after 5 minutes — no manual cron job needed.
- **`pre("save")` vs `post("save")`**:
  - `pre("save")` runs **before** the document is written to MongoDB. If sending the verification email fails and throws an error, the OTP is **not** saved.
  - `post("save")` runs **after** the document is already saved (good for non-blocking notifications).
- **Latest OTP Query**: Always fetch the newest OTP when multiple requests happen:
  ```javascript
  const recentOtp = await OTP.find({ email }).sort({ createdAt: -1 }).limit(1);
  ```
- **`otp-generator`**: Generates numeric codes cleanly:
  ```javascript
  otpGenerator.generate(6, { upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false });
  ```

---

### 9.2 Password Reset Flow (`crypto.randomUUID()` & Token Expiry)
```text
1. POST /reset-password-token (email)
   └─► Generate token = crypto.randomUUID()
   └─► Save token + resetPasswordExpires (Date.now() + 5 * 60 * 1000) on User
   └─► Email frontend link: https://app.com/update-password/<token>

2. POST /reset-password (token, password, confirmPassword)
   └─► Find User by token
   └─► Check userDetails.resetPasswordExpires > Date.now()
   └─► Hash new password (bcrypt) & update User
```
- **Why `crypto.randomUUID()`?** Built into Node.js (no extra package), cryptographically strong, and URL-safe for one-time reset links.
- **Why store `resetPasswordExpires` in ms?** `Date.now() + 5 * 60 * 1000` makes expiry checks a simple timestamp comparison: `if (user.resetPasswordExpires < Date.now()) { /* expired */ }`.

---

### 9.3 Nested `.populate()` (Deep Relations)
When a document references an array of documents that themselves reference another collection (e.g. `Course` ➔ `Section` ➔ `SubSection`), chain a nested `populate`:
```javascript
const course = await Course.findById(courseId)
  .populate({
    path: "courseContent",
    populate: {
      path: "subSection",
    },
  })
  .exec();
```
- Without nested `populate`, `courseContent` returns full `Section` objects, while `subSection` inside each section stays as raw `ObjectId`s.

---

### 9.4 Partial Updates (`!== undefined`) & `doc.save()`
When an update endpoint receives optional fields (e.g., updating only `title` without sending `description` or a new video):
```javascript
if (title !== undefined) subSection.title = title;
if (description !== undefined) subSection.description = description;
await subSection.save();
```
- **Why `!== undefined`?** Prevents `if (title)` from accidentally skipping empty strings (`""`) or `0`, and ensures omitted fields aren't overwritten with `undefined`.

---

### 9.5 Cascading Deletes Across Linked Collections
In MongoDB, deleting a parent document does **not** automatically delete documents that reference it or are referenced by it.
- Example: Deleting a `User` must also clean up:
  1. Their linked `Profile` document (`await Profile.findByIdAndDelete(user.additionalDetails)`).
  2. Their enrollment references inside `Course.studentsEnrolled` (`$pull`).
  3. The `User` document itself (`await User.findByIdAndDelete(id)`).

---

## Chapter 10: Top Backend Interview Traps & Gotchas

Write these in red ink in your notebook:

1. **The `{ new: true }` Trap in `findByIdAndUpdate`**:
   - *Problem*: Mongoose defaults to returning the document **before** it was updated!
   - *Fix*: Always pass `{ new: true }` as the 3rd argument to receive the newly modified document.

2. **`127.0.0.1` vs `localhost` (Node 18+ bug)**:
   - *Problem*: Node 18+ resolves `localhost` to IPv6 `::1`. MongoDB defaults to IPv4 `127.0.0.1`. Result: `ECONNREFUSED`.
   - *Fix*: Always use `mongodb://127.0.0.1:27017/dbname` in `.env`.

3. **`req.params` vs `req.body`**:
   - `req.params`: Values inside the URL path (e.g., `/getTodos/:id` ➔ `req.params.id`).
   - `req.body`: Payload data sent in the request body (e.g., JSON in POST/PUT).

4. **Missing Leading Slash in Router**:
   - `app.use("api/v1", router)` will fail to match `/api/v1/route`. Must be `app.use("/api/v1", router)`.

5. **`404 Not Found` vs `500 Server Error`**:
   - If an ID does not exist in the DB, query returns `null`. This is a client error (`404`), not a server failure (`500`).

6. **Why `process.exit(1)` on DB Fail?**:
   - A backend without a working database cannot fulfill business requests. Exiting immediately prevents phantom requests from hanging.

7. **Why use `async / await`?**:
   - Network calls to MongoDB are asynchronous. Without `await`, JS continues executing before the query finishes, returning empty/unresolved promises.

8. **Why `try / catch` in Controllers?**:
   - An unhandled rejection crashes the entire Node process. `try/catch` catches the error, logs it, and sends a clean `500` response.

9. **Why `.env`?**:
   - Hides confidential keys/passwords from GitHub and allows different configurations per environment (Development vs Production).

10. **Case Sensitivity in Imports**:
    - On Windows, file paths are case-insensitive, but on Linux (production/Docker), `require("../controllers/LikeController")` will crash if the file is `likeController.js`. Always match exact file name casing!

11. **MongoDB Operators Need `$` Prefix**:
    - Writing `{ push: { likes: id } }` fails silently or creates a literal field named `push`. Always write `{ $push: ... }` and `{ $pull: ... }`.

12. **Mongoose `CastError` on Invalid `ObjectId`**:
    - An `ObjectId` must be a valid 24-character hexadecimal string (`0-9`, `a-f`). Passing a random string throws an immediate unhandled exception if not caught in `try/catch`.

13. **Mongoose `.toObject()` Before Mutating Result**:
    - `User.findOne()` returns a Mongoose Document, not a plain JS object. Attaching extra fields like `user.token = token` won't serialize into JSON unless you call `user = user.toObject()` first.

14. **Middleware Parameters `(req, res, next)` & Optional Chaining**:
    - Forgetting `next` in `(req, res, next)` throws `ReferenceError: next is not defined`.
    - On `GET` requests without a body or `Authorization` header, use optional chaining (`req.cookies?.token || req.body?.token || req.header("Authorization")?.replace("Bearer ", "")`) so `undefined` doesn't crash the `auth` middleware.
    - Make sure your cookie name in `res.cookie("...", token)` matches what you read in `req.cookies`.

15. **Cloudinary & File Upload Gotchas (`useTempFiles`, `.v2`, `resource_type`)**:
    - Missing `{ useTempFiles: true }` in `fileUpload(...)` leaves `file.tempFilePath` as `undefined`.
    - Missing `options.resource_type = "auto"` makes Cloudinary reject video uploads (`"Invalid image file"`).
    - Always import `require("cloudinary").v2`, use `nodemailer.createTransport(...)` (not `transporter`), and export with `module.exports = transporter`.
