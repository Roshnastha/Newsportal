# NewsHub — Deepfake Detection News Portal

A modern news portal with AI-powered deepfake detection for images and videos. Includes role-based access, real-time article management, and media verification — all running without a database.

---

## Requirements

Before starting, make sure the following are installed:

- **Node.js** v18 or higher → [https://nodejs.org](https://nodejs.org)
- **Git** → [https://git-scm.com](https://git-scm.com)
- **npm** (comes with Node.js)

Check your versions:

```bash
node -v
npm -v
git --version
```

---

## Step 1 — Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/Roshnastha/Newsportal.git
```

This will download the project into a folder called `Newsportal`.

---

## Step 2 — Navigate into the Project Folder

```bash
cd Newsportal
```

---

## Step 3 — Install Dependencies

```bash
npm install
```

This installs all required packages into a `node_modules` folder. It may take 1–2 minutes the first time.

---

## Step 4 — Start the Development Server

```bash
npm run dev
```

You should see output like this:

```
▲ Next.js (Turbopack)
- Local:   http://localhost:3000

✓ Starting...
✓ Ready in ~2s
```

---

## Step 5 — Open the App in Your Browser

Go to:

```
http://localhost:3000
```

The homepage will load with all news articles. No database or extra setup is required.

---

## Step 6 — Login as Publisher (Optional)

To add, edit, or delete articles:

1. Go to `http://localhost:3000/login`
2. Click the **Publisher** button
3. Enter these credentials:

| Field    | Value             |
|----------|-------------------|
| Email    | `admin@gmail.com` |
| Password | `admin123`        |

4. Click **Sign In as Publisher**

Once logged in you will see:
- **Add News** button to publish new articles
- **Edit** and **Delete** buttons on each article card

### Extra Demo Account

| Field    | Value                   |
|----------|-------------------------|
| Email    | `publisher@newshub.com` |
| Password | `publisher123`          |
| Role     | Publisher               |

---

## Step 7 — Stop the Server

Press `Ctrl + C` in the terminal.

---

## Common Issues

### `npm install` fails or `node_modules` missing
Make sure Node.js v18+ is installed. Re-run `npm install`.

### `next` is not recognized
Run `npm install` first before starting the server.

### Port 3000 already in use
Run on a different port:

```bash
npm run dev -- -p 3001
```

Then open `http://localhost:3001` instead.

### Changes not reflecting
The dev server hot-reloads automatically. If a change is stuck, stop the server with `Ctrl + C` and run `npm run dev` again.

### Stale build errors
Delete the build cache and restart:

```bash
rm -rf .next
npm run dev
```

On Windows:

```bash
rmdir /s /q .next
npm run dev
```

---

## Project Structure

```
Newsportal/
├── app/                        # Next.js pages and API routes
│   ├── api/
│   │   ├── articles/           # GET articles (from hardcoded data)
│   │   └── auth/login/         # Hardcoded login (no database)
│   ├── login/                  # Login page
│   ├── news/[id]/              # Article detail page
│   └── category/[slug]/        # Category filter page
├── components/                 # Reusable UI components
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── DBNewsGrid.tsx          # Main news grid
│   ├── BreakingNews.tsx        # Scrolling ticker
│   └── Sidebar.tsx
├── context/
│   ├── NewsContext.tsx         # Global news state
│   └── AuthContext.tsx         # Global auth state
├── lib/
│   ├── news-data.ts            # Raw hardcoded articles
│   └── newsdata.ts             # Articles formatted for the UI
└── public/                     # Static assets
```

---

## Features

- 103 hardcoded news articles across multiple categories
- Breaking news scrolling ticker
- Hero section carousel
- Category filter pages
- Dark / Light mode toggle
- Publisher login with Add / Edit / Delete article controls
- AI deepfake result badges on articles
- Live weather widget (Kathmandu)
- Live NEPSE stock ticker
- Live gold & silver prices

---

## Technology Stack

| Layer      | Technology                       |
|------------|----------------------------------|
| Frontend   | Next.js, React 19, TypeScript    |
| Styling    | CSS Modules, next-themes         |
| Auth       | Hardcoded JWT (jose)             |
| Data       | Hardcoded in `lib/newsdata.ts`   |
| AI Backend | FastAPI + ONNX (optional)        |
