PROJECT: HELLO WORLD FULLSTACK (BACKEND + FRONTEND + SQLITE)
PLATFORM: NODE.JS + EXPRESS + SQLITE + SIMPLE HTML FRONTEND
EDITOR: VISUAL STUDIO CODE ON WINDOWS
HOSTING EXAMPLE: RENDER.COM

------------------------------------------------------------
1. PROJECT DESCRIPTION
------------------------------------------------------------

This project is a very small fullstack "Hello World" application.
- Backend: Node.js + Express
- Frontend: Simple HTML
- Database: SQLite
- UI allows saving and listing messages
- Shows the full flow from creation to hosting online

------------------------------------------------------------
2. TECHNOLOGIES AND MODULES USED
------------------------------------------------------------
Node.js, npm, Express, SQLite3, path, VSCode, Git/GitHub, Render.com

Node.js
    Node.js is a JavaScript runtime built on top of Chrome’s V8 engine.
    It allows you to run JavaScript outside the browser, making it possible to write backend servers, CLIs, scripts, automations, etc.
    In this project, Node.js runs our backend server (server.js) and handles requests, responses, and database operations.


npm (Node Package Manager)
    npm comes installed with Node.js.
    It is used to:
    Install libraries (“packages”)
    Manage project dependencies
    Create scripts such as npm start
    example: npm install express sqlite3

Express
    Express is a very small and simple web framework for Node.js.
    It helps you easily create:
    HTTP routes (GET, POST, etc.)
    API endpoints
    Static file hosting (HTML/CSS/JS)
    Middleware to process JSON or form data
    In this project, Express powers both:
    The backend API (/api/messages)
    Serving the HTML frontend from the public folder

SQLite3
    SQLite is a lightweight SQL database stored in a single file (e.g., data.db).
    It doesn’t require a server like MySQL or PostgreSQL — the whole database is just a file next to your project.
    The Node.js module sqlite3 allows us to:
    Create tables
    Insert rows
    Read rows
    Execute SQL queries directly from JavaScript
    Great for small apps, demos, prototypes, and local tools.


------------------------------------------------------------
3. PREREQUISITES ON WINDOWS
------------------------------------------------------------
Install Node.js, VSCode, Git (optional)

------------------------------------------------------------
4. CREATE THE PROJECT FOLDER AND OPEN IN VSCode
------------------------------------------------------------
Steps for creating folder and opening it in VSCode.

------------------------------------------------------------
5. INITIALIZE NODE PROJECT AND INSTALL MODULES
------------------------------------------------------------

Commands:
npm init -y  (generates package.json using yes (-y) to all questions)
npm install express sqlite3

------------------------------------------------------------
6. CREATE BACKEND FILE: server.js
------------------------------------------------------------

Full server.js code included in previous message.

------------------------------------------------------------
7. CONFIGURE package.json START SCRIPT
------------------------------------------------------------

Add:
"scripts": { "start": "node server.js" }

------------------------------------------------------------
8. CREATE FRONTEND (public/index.html)
------------------------------------------------------------

Full minimal HTML code included.

------------------------------------------------------------
9. RUN THE PROJECT LOCALLY
------------------------------------------------------------
npm start
Open http://localhost:3000

------------------------------------------------------------
10. OPTIONAL: CHECK SQLITE DB
------------------------------------------------------------

Use DB Browser for SQLite if desired.

------------------------------------------------------------
11. GIT + GITHUB
------------------------------------------------------------

git init
git add .
git commit -m "initial"
git push...

------------------------------------------------------------
12. DEPLOY TO RENDER
------------------------------------------------------------

Connect GitHub repo, set npm install + npm start

------------------------------------------------------------
13. SUMMARY
------------------------------------------------------------

You created a complete end‑to‑end fullstack Hello World project.
