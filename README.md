# Personal Portfolio Website

This is a beginner full-stack portfolio project using:

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js and Express.js
- Database: JSON file used like a simple beginner database

## How to Run

1. Install Node.js from https://nodejs.org/
2. Open this project folder in VS Code.
3. Open the VS Code terminal.
4. Run:

```bash
npm install
```

5. Start the project:

```bash
npm start
```

6. Open this in your browser:

```text
http://localhost:3000
```

## How to Deploy on Netlify

Netlify is mainly for static frontend websites. This project keeps the Express backend for learning locally, and it also includes a static fallback so the portfolio can run on Netlify.

### Step 1: Push to GitHub

Create a GitHub repository, then upload this whole project folder.

### Step 2: Import in Netlify

1. Go to https://app.netlify.com/
2. Click `Add new site`.
3. Click `Import an existing project`.
4. Choose GitHub.
5. Select your portfolio repository.

### Step 3: Use These Build Settings

```text
Base directory: leave empty, or choose personal-portfolio-website if this folder is inside another repo
Build command: leave empty
Publish directory: public
```

This project also includes `netlify.toml`, so Netlify can detect the publish folder automatically.

### Step 4: Deploy

Click `Deploy site`.

After deployment, Netlify gives you a live website link. You can rename the site from:

```text
Site configuration > Site details > Change site name
```

## What to Edit

- Change your name in `public/index.html`.
- Change skills in the skills section.
- Change projects in `data/projects.json`.
- Change colors and design in `public/style.css`.

## How the Project Works

The browser opens `public/index.html`.

The frontend JavaScript file `public/script.js` asks the backend for project data using:

```javascript
fetch("/api/projects")
```

The backend file `server.js` reads project data from:

```text
data/projects.json
```

Then it sends the data back to the frontend.

The contact form sends data to:

```text
/api/contact
```

For this beginner version, contact messages are only checked and returned as a success response.
