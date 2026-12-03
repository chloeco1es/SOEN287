# DashWise

*Today's assignments, at a glance.*

© 2026 DashWise

## Team

Created by Chloe Coles (solo project)

For SOEN 287 Q 2262 - Fall 2026 - Dr. Yuhong Yan

## Branches

This repository has two versions of DashWise. They share the same features and code, except for where data is saved and how the server starts.

| Branch   | Use it to                         | Data is saved in      | Instructions                                              |
|----------|-----------------------------------|-----------------------|-----------------------------------------------------------|
| `main`   | Run DashWise on your own computer | JSON files in `data/` | [Running locally](#running-locally-main-branch)           |
| `vercel` | Deploy DashWise to Vercel         | Vercel Blob storage   | [Deploying to Vercel](#deploying-to-vercel-vercel-branch) |

**For grading, use `main`.** The `final` tag points to `main`.

The `vercel` branch only changes two files:
- `lib/store.js` reads and writes the same JSON data in Vercel Blob instead of local files, because Vercel can't save files permanently.
- `server.js` exports the app for Vercel and only starts its own server (`app.listen`) when it's not running on Vercel.

The `vercel` branch does **not** work with the local instructions below. Without a Blob token, every request that reads or saves data fails.

## Tech stack

- **Front end:** HTML5, CSS, vanilla JavaScript (DOM + `fetch`)
- **Back end:** Node.js with Express 5
- **Authentication:** JWT stored in an `httpOnly` cookie (`jsonwebtoken`, `cookie-parser`); passwords hashed with `bcryptjs`
- **Data storage:** JSON files (`data/users.json`, `data/tasks.json`) on `main`; the same JSON in Vercel Blob on the `vercel` branch
- **Config:** environment variables loaded with `dotenv`

## Features

- Public landing page with a feature overview, plus registration and login pages
- User accounts with bcrypt-hashed passwords; login sends a JWT in an httpOnly cookie that expires after 2 hours; log out
- Protected dashboard: add, edit in place, check off, and delete tasks
- Optional due dates and lists: tasks are grouped by list and sorted by due date, with list name suggestions
- Live stats with no page reload: tasks checked off today, tasks still to do, and current and best streak
- Live validation on the register, login and add-task forms; every submission is validated again on the server
- Per-user data isolation: every task request is checked against the logged-in user
- Responsive layout that works at phone width
- Persistence using JSON documents (files on `main`, Vercel Blob on `vercel`)

## Running locally (`main` branch)

### Requirements
- Git
- Node.js
- npm

### Instructions
These steps use the `main` branch, which is the default when you clone. If you've switched branches, run `git checkout main` first.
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

## Deploying to Vercel (`vercel` branch)

Live version: <https://dashwise-app.vercel.app>

### Instructions
1. Import the GitHub repository into a new Vercel project and set its **production branch** to `vercel`.
2. In the Vercel project, create a **Blob** store and connect it to the project. Vercel adds the `BLOB_READ_WRITE_TOKEN` environment variable automatically.
3. In **Settings → Environment Variables**, add `JWT_SECRET` with a long random string (see step 4 of [Running locally](#running-locally-main-branch) for how to generate one).
4. Push to the `vercel` branch. Vercel redeploys automatically.

You don't need `npm start` or a `.env` file on Vercel: Vercel starts the app and supplies the environment variables. User data is kept in the Blob store, not in the repository.

## Credits

**Colour palette:** [Carolyn Cochrane](https://carolyncochrane.com/blogs/nature-photography-blog/62500675-new-color-schemes-free-palette-guide)
