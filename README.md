# DashWise

*Today's assignments, at a glance.*

© 2026 DashWise

## Team

Created by Chloe Coles (solo project)

For SOEN 287 Q 2262 - Fall 2026 - Dr. Yuhong Yan

## Tech stack

- **Front end:** HTML5, CSS, vanilla JavaScript (DOM + `fetch`)
- **Back end:** Node.js with Express 5
- **Authentication:** JWT stored in an `httpOnly` cookie (`jsonwebtoken`, `cookie-parser`); passwords hashed with `bcryptjs`
- **Data storage:** JSON files (`data/users.json`, `data/tasks.json`)
- **Config:** environment variables loaded with `dotenv`

## Features

- Public landing page, plus registration and login pages
- User accounts: registration and login using hashed passwords
- An authenticated dashboard where a signed-in user manages their own data (create, read, update, delete).
- Per-user data isolation: every task request is checked against the logged-in user, so you can only see or change your own tasks
- Dynamic client-side features built with JavaScript and the DOM (search/filtering as you type, drag-and-drop reordering, live counters/totals)
- Server-side validation of every form submission
- Persistence using JSON documents
- JWT-based authentication

## Setup and running locally

### Requirements
- Git
- Node.js
- npm

### Instructions
1. Clone the repository:
    ```bash
    git clone https://github.com/chloeco1es/SOEN287.git
    ```
2. Go into the folder:
    ```bash
    cd SOEN287
    ```
3. Install dependencies:
    ```bash
    npm install
    ```
4. Create your `.env` file by copying the example:
    ```bash
    cp .env.example .env
    ```

    Open `.env` and replace `JWT_SECRET` with a long random string. You can generate one with:
    ```bash
    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
    ```
5. Start the server:
    ```bash
    npm start
    ```
    Or, to restart automatically when you change a file:
    ```bash
    npm run dev
    ```
6. Open <http://localhost:3000> in your browser, register an account, and log in.

The `data/` folder is created automatically the first time someone registers. It's listed in `.gitignore`, so user data is never committed.

## Credits

**Colour palette:** [Carolyn Cochrane](https://carolyncochrane.com/blogs/nature-photography-blog/62500675-new-color-schemes-free-palette-guide)