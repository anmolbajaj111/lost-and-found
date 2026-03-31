# Lost & Found Board

A full-stack college project built with Node.js, Express, MongoDB, Mongoose, EJS, and dotenv.
Follows the MVC (Model-View-Controller) folder structure as taught.

---

## Project Folder Structure

```
lost-and-found/
├── server.js                      ← Entry point — server setup, routes, EJS config
├── package.json                   ← Dependencies and scripts
├── .env                           ← Environment variables (MONGO_URI, PORT)
├── config/
│   └── dbConfig.js                ← MongoDB connection using Mongoose
├── models/
│   └── Item.js                    ← Mongoose Schema and Model
├── routes/
│   └── itemRoutes.js              ← All API route definitions
├── controllers/
│   └── itemController.js          ← All business logic functions
└── views/
    └── index.ejs                  ← EJS template — renders the full UI
```

---

## What Each File Does

### server.js
Entry point of the application. Uses the same pattern as the reference project:
- Loads `.env` with `require('dotenv').config()`
- Connects to MongoDB via `connectDB` (from `config/dbConfig.js`)
- Sets up middleware (`express.json`, `express.urlencoded`)
- Mounts all API routes under `/api` using `app.use('/api', itemRoutes)`
- Sets EJS as the view engine
- Renders the home page via `itemController.renderHome`
- Starts the server on the PORT from `.env`

### config/dbConfig.js
Connects to MongoDB using `mongoose.connect()` with the URI from `.env`.
Uses `.then()` to log success and `.catch()` to log errors and exit.
Exports the connection promise as `connectDB`.

### models/Item.js
Defines the Mongoose Schema for a lost/found item.
Contains all fields with types, required, enum, and default values.
Exports the `Item` model using `mongoose.model('Item', itemSchema)`.

### routes/itemRoutes.js
Defines all 9 API routes and maps them to controller functions.
Uses Express Router. Exported with `module.exports = router`.

### controllers/itemController.js
Contains all the logic — one exported function per operation.
Each function follows the `exports.functionName = async (req, res) => { try/catch }` pattern.

### views/index.ejs
The full UI rendered by EJS on the server. Contains:
- EJS tags `<% %>` to loop through items passed from `renderHome`
- Navbar, stats bar, filters, item cards grid
- Modal form for posting and editing items
- Inline JavaScript for all fetch API calls to the backend

---

## Prerequisites — Install These First

### 1. Node.js
Download from: https://nodejs.org (choose LTS version)

Verify in terminal:
```
node -v
npm -v
```

### 2. MongoDB Community Server
Download from: https://www.mongodb.com/try/download/community

Verify:
```
mongod --version
```

---

## How to Run the Project

### Step 1 — Open terminal inside the project folder
```
cd lost-and-found
```

### Step 2 — Install dependencies
```
npm install
```
Installs: `express`, `mongoose`, `ejs`, `dotenv`

### Step 3 — Start MongoDB in a new terminal
```
mongod
```
Keep this running. MongoDB must be active before starting the server.

### Step 4 — Start the server
```
npm start
```
You should see:
```
MongoDB connected successfully
Server is running on port 5000
```

### Step 5 — Open in browser
```
http://localhost:5000
```

---

## All API Routes

Base URL: `http://localhost:5000`
All routes are mounted under `/api` — e.g. `POST /api/create-item`

| Method | Route | Body / Params | Description |
|--------|-------|--------------|-------------|
| GET | /api/fetch-all-items | — | Get all items |
| POST | /api/create-item | `{ type, title, description, category, location, contactName, contactEmail }` | Create a new item |
| POST | /api/fetch-item | `{ id }` | Get one item by ID |
| POST | /api/search-items | `{ keyword }` | Search by title, location, description |
| POST | /api/fetch-by-type | `{ type }` | Filter by lost or found |
| POST | /api/update-item | `{ id, title, description, category, location, contactName, contactEmail }` | Update an item |
| POST | /api/resolve-item | `{ id }` | Mark item as resolved |
| DELETE | /api/delete-item/:id | ID in URL | Delete an item |
| GET | /api/stats | — | Get lost, found, resolved, total counts |
| GET | / | — | Renders the EJS home page |

---

## Sample Postman Requests

### Create an item
POST `http://localhost:5000/api/create-item`
Body → raw → JSON:
```json
{
    "type": "lost",
    "title": "Blue Water Bottle",
    "description": "Blue steel bottle with black lid",
    "category": "Other",
    "location": "Library",
    "contactName": "Arjun Singh",
    "contactEmail": "arjun@email.com"
}
```

### Search items
POST `http://localhost:5000/api/search-items`
```json
{ "keyword": "bottle" }
```

### Resolve an item
POST `http://localhost:5000/api/resolve-item`
```json
{ "id": "paste_mongodb_id_here" }
```

### Delete an item
DELETE `http://localhost:5000/api/delete-item/paste_mongodb_id_here`

---

## MongoDB Schema — Item

| Field | Type | Required | Default | Allowed Values |
|-------|------|----------|---------|----------------|
| type | String | Yes | — | 'lost', 'found' |
| title | String | Yes | — | any text |
| description | String | Yes | — | any text |
| category | String | No | 'Other' | Electronics, Clothing, Books, ID/Cards, Keys, Bag, Jewellery, Other |
| location | String | Yes | — | any text |
| contactName | String | Yes | — | any text |
| contactEmail | String | Yes | — | any email |
| status | String | No | 'open' | 'open', 'resolved' |
| date | Date | No | Date.now | auto set |

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Server-side JavaScript runtime |
| Express.js | Web framework for routing and middleware |
| MongoDB | NoSQL database |
| Mongoose | ODM — connects Node.js to MongoDB with Schemas |
| EJS | Templating engine — renders dynamic HTML on the server |
| dotenv | Loads environment variables from .env file |
| Bootstrap 5 | Frontend CSS framework |

---

## Features

- Post lost or found items via a modal form
- View all items rendered by EJS on page load
- Search by keyword (title, location, description)
- Filter by Lost / Found / All
- Filter by category and status
- Edit an existing item
- Mark item as Resolved
- Delete an item
- Live stats bar (Lost / Found / Resolved / Total)
- Toast notifications for every action

---

## Common Errors and Fixes

| Error | Fix |
|-------|-----|
| `MongoDB connection error` | Make sure `mongod` is running in a separate terminal |
| `Cannot find module 'express'` | Run `npm install` first |
| `Port already in use` | Change PORT value in `.env` file |
| EJS template error | Check that `views/index.ejs` exists and has no syntax errors |
| Blank page | Open browser console (F12) and check for errors |

---

## Viva Preparation — Questions and Answers

### General Questions

**Q: What is Node.js?**
A: Node.js is a JavaScript runtime built on Chrome's V8 engine. It lets us run JavaScript on the server side, outside the browser. It is non-blocking and event-driven, making it fast for building web servers.

**Q: What is Express.js?**
A: Express is a minimal and flexible Node.js web framework. It simplifies creating a server, defining routes, and handling HTTP requests and responses.

**Q: What is MongoDB?**
A: MongoDB is a NoSQL database that stores data as JSON-like documents. Instead of tables and rows like SQL, it uses collections and documents.

**Q: What is Mongoose?**
A: Mongoose is an ODM (Object Data Modelling) library for MongoDB and Node.js. It lets us define a Schema for our data and provides methods like `.save()`, `.find()`, `.findById()`, `.findByIdAndUpdate()`, `.findByIdAndDelete()` to interact with MongoDB.

**Q: What is EJS?**
A: EJS stands for Embedded JavaScript. It is a templating engine that allows us to write HTML with JavaScript embedded using `<% %>` tags. We use it to dynamically render data from the server in an HTML page.

**Q: What is dotenv?**
A: dotenv is a package that loads environment variables from a `.env` file into `process.env`. This keeps sensitive values like database URLs and port numbers out of the main code.

---

### Project-Specific Questions

**Q: Explain the MVC structure of your project.**
A: My project follows the MVC pattern:
- **Model** (`models/Item.js`) — defines the data structure using a Mongoose schema
- **View** (`views/index.ejs`) — the EJS template that renders the HTML page with data
- **Controller** (`controllers/itemController.js`) — contains all logic: create, fetch, search, update, resolve, delete
- **Routes** (`routes/itemRoutes.js`) — maps each URL to the correct controller function
- **Server** (`server.js`) — the entry point that connects everything together

**Q: What does `require('dotenv').config()` do?**
A: It reads the `.env` file and loads all variables into `process.env`. After calling it, we can access `process.env.MONGO_URI` and `process.env.PORT` anywhere in the project.

**Q: What is `connectDB;` in server.js?**
A: In `dbConfig.js`, we call `mongoose.connect()` and store the result in a variable called `connectDB`, then export it. When `server.js` does `require('./config/dbConfig')`, Node.js runs that file immediately, which starts the MongoDB connection. Writing `connectDB;` ensures the module is loaded and the connection is triggered.

**Q: What does `app.use('/api', itemRoutes)` do?**
A: It mounts the itemRoutes router under the `/api` prefix. So a route defined as `/create-item` inside `itemRoutes.js` becomes accessible at `/api/create-item`.

**Q: What does `app.set('view engine', 'ejs')` do?**
A: It tells Express to use EJS as the default templating engine. When we call `res.render('index', { items })`, Express automatically looks for `views/index.ejs` and renders it with the data we pass.

**Q: What is `res.render('index', { items })` doing?**
A: It renders the `views/index.ejs` file and passes the `items` array to it. Inside the EJS file, we access this array using `<% items.forEach(item => { %> ... <% }) %>` to dynamically generate HTML cards for each item.

**Q: What is `exports.createItem` in the controller?**
A: It is a named export. We attach functions to `exports` so that `itemRoutes.js` can import and use them. For example, `itemController.createItem` refers to this specific function.

**Q: What does `async/await` do?**
A: MongoDB operations are asynchronous — they take time. `async` marks a function as asynchronous. `await` pauses execution until the operation finishes, making the code clean to read.

**Q: What is `try/catch` for?**
A: If a database operation fails, `try/catch` prevents the server from crashing. The `try` block runs the normal code, and `catch` catches any error and sends a proper error response (status 500) to the client.

**Q: What is `{ new: true }` in `findByIdAndUpdate`?**
A: By default `findByIdAndUpdate` returns the old document. Passing `{ new: true }` makes it return the updated document instead.

**Q: What is `module.exports` at the end of each file?**
A: It makes the file's content available to other files using `require()`. Without it, nothing from that file can be imported elsewhere.

**Q: What is a Mongoose Schema and what does `enum` do?**
A: A Schema defines the structure of a MongoDB document — field names, types, required fields, defaults, and allowed values. `enum` restricts a field to only accept specific values. For example `enum: ['lost', 'found']` means only those two values are accepted for the `type` field.

**Q: What is `$or` and `$regex` in searchItems?**
A: `$or` is a MongoDB operator that matches documents where at least one condition is true. `$regex` allows pattern/contains matching. Together they let us search a keyword across multiple fields — title, location, and description — in one query.

**Q: What is `Item.countDocuments()` used for?**
A: It counts how many documents match a given filter. In `getStats`, it is called four times — total, open-lost, open-found, and resolved — to show the numbers in the stats bar.

**Q: How does the frontend load items on first page visit?**
A: When the browser opens `http://localhost:5000`, Express calls `itemController.renderHome`, which fetches all items from MongoDB and passes them to `res.render('index', { items })`. EJS loops through the items and generates the HTML cards on the server before sending the page to the browser.

**Q: How does the frontend update items after that (without reloading)?**
A: The `<script>` block inside `index.ejs` uses the browser Fetch API to call the `/api` routes directly. For example, when a user clicks Edit or searches, JavaScript calls `fetch('/api/fetch-item', ...)` and re-renders the items grid dynamically without a full page reload.

---

## Quick Revision — Key Terms

| Term | One-line Definition |
|------|---------------------|
| Node.js | JavaScript runtime for running JS on the server |
| Express | Framework to build web servers in Node.js |
| MongoDB | NoSQL database storing data as JSON-like documents |
| Mongoose | Library connecting Node.js to MongoDB using Schemas |
| EJS | HTML templating engine with embedded JavaScript |
| dotenv | Loads secret config from a .env file into process.env |
| MVC | Model (data) + View (UI) + Controller (logic) pattern |
| Schema | Blueprint defining the structure of a MongoDB document |
| Model | JS class created from a Schema to interact with MongoDB |
| Middleware | Functions running between request and response |
| req.body | Data sent by the client in the request body |
| req.params | Variables extracted from the URL path |
| async/await | Syntax to handle async operations cleanly |
| try/catch | Error handling to prevent server crashes |
| module.exports | Makes a file's content available via require() |
| connectDB | Exported MongoDB connection promise from dbConfig.js |
| res.render | Renders an EJS view and sends HTML to the browser |
| app.use('/api', routes) | Mounts routes under a URL prefix |
| enum | Restricts a field to only specific allowed values |
| $or / $regex | MongoDB operators for flexible search queries |
| countDocuments | Counts matching documents in a collection |
