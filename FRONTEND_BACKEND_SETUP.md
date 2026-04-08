# Smart Gas - Separated Frontend & Backend Setup

This project now has **separate frontend and backend** for better development and deployment.

## Project Structure

```
smartgas/
├── frontend/              # React SPA (port 5173)
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── [Laravel Backend]      # API Server (port 8000)
    ├── routes/api.php
    ├── app/Http/Controllers/FuelController.php
    ├── app/Models/FuelEntry.php
    ├── database/
    └── .env
```

## Quick Setup

### Backend (Laravel API)

**1. Install PHP dependencies:**
```bash
composer install
```

**2. Setup environment:**
```bash
cp .env.example .env
php artisan key:generate
```

**3. Create database:**
```bash
type nul > database/database.sqlite
```

**4. Run migrations:**
```bash
php artisan migrate
```

**5. Start Laravel server:**
```bash
php artisan serve
```
✅ Backend running on `http://localhost:8000`

---

### Frontend (React SPA)

**1. Go to frontend folder:**
```bash
cd frontend
```

**2. Install dependencies:**
```bash
npm install
```

**3. Start dev server:**
```bash
npm run dev
```
✅ Frontend running on `http://localhost:5173`

---

## How It Works

- **Frontend** (React): Runs on port 5173
- **Backend** (Laravel): Runs on port 8000
- **Proxy**: Frontend automatically proxies `/api/*` requests to backend
- **CORS**: Configured and working

### Making API Calls

In React components, use relative paths - they'll automatically proxy:

```javascript
// Automatically goes to http://localhost:8000/api/fuel-entries
const response = await fetch('/api/fuel-entries');
```

---

## Running Both Servers

**Terminal 1 (Backend):**
```bash
php artisan serve
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Then visit: **http://localhost:5173**

---

## API Endpoints

From the frontend, call these endpoints:

- `GET /api/fuel-entries` - Get all entries
- `POST /api/fuel-entries` - Create new entry
- `DELETE /api/fuel-entries/{id}` - Delete entry

---

## Building for Production

### Frontend
```bash
cd frontend
npm run build
```
Output: `frontend/dist/`

### Backend
```bash
npm run build  # builds frontend
php artisan serve  # serves API + frontend assets
```

---

## Troubleshooting

**Issue: Frontend shows "Connecting to backend..."**
- Make sure Laravel backend is running: `php artisan serve`
- Check browser console for errors (F12)

**Issue: 404 on API calls**
- Ensure migrations ran: `php artisan migrate`
- Check that backend is on port 8000

**Issue: Port already in use**
- Change frontend port in `frontend/vite.config.js`
- Change backend port: `php artisan serve --port=8001`

**Issue: CORS errors in console**
- Middleware is enabled, should work
- Check backend is running

---

## Benefits of This Structure

✅ **Independent deployment** - frontend and backend separate  
✅ **Better development** - hot reload on both  
✅ **Cleaner separation** - no Blade templates in React  
✅ **Easier testing** - test frontend and backend independently  
✅ **Production-ready** - can use different servers/CDN for frontend
