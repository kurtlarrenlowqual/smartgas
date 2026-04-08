# Smart Gas - Setup Guide

This project has been simplified to use **React** for the frontend and **basic Laravel** for the backend with minimal dependencies.

## Quick Setup

### 1. Install Dependencies
```bash
# Install PHP dependencies
composer install

# Install JavaScript dependencies
npm install
```

### 2. Environment Setup
```bash
# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Create SQLite database (or use another DB)
touch database/database.sqlite
```

### 3. Database Setup
```bash
# Run migrations
php artisan migrate

# Seed a default user (optional)
php artisan tinker
> App\Models\User::create(['name' => 'Demo User', 'email' => 'demo@example.com', 'password' => bcrypt('password')])
```

### 4. Build Frontend
```bash
# Development build
npm run dev

# Production build
npm run build
```

### 5. Run the Project
```bash
# Terminal 1: Start Laravel server
php artisan serve

# Terminal 2: Start Vite dev server (for hot reload)
npm run dev
```

Visit `http://localhost:8000` in your browser.

## Project Structure

### Backend (Laravel)
- `routes/api.php` - API endpoints
- `app/Http/Controllers/FuelController.php` - API controller
- `app/Models/FuelEntry.php` - Eloquent model
- `database/migrations/` - Database schema

### Frontend (React)
- `resources/js/app.js` - Entry point
- `resources/js/Pages/Dashboard.jsx` - Main component
- `resources/js/Components/` - Reusable components
- `resources/css/app.css` - Simple styling

## API Endpoints

### Fuel Entries
- `GET /api/fuel-entries` - Get all entries
- `POST /api/fuel-entries` - Create new entry
- `DELETE /api/fuel-entries/{id}` - Delete entry

## Key Features

✅ Simple React components  
✅ Basic Laravel API  
✅ No heavy dependencies (no Tailwind, no complex plugins)  
✅ SQLite database by default  
✅ Fetch API for requests (no Axios)  
✅ Clean CSS styling  

## Troubleshooting

**Issue: CSS not loading**
- Make sure `npm run dev` is running for hot reload during development

**Issue: API returns 404**
- Make sure migrations are run: `php artisan migrate`
- Check routes in `routes/api.php`

**Issue: Database not found**
- For SQLite: Create file manually in `database/database.sqlite`
- Or update `.env` to use MySQL/PostgreSQL

## Next Steps (Optional)

To add authentication later:
1. Uncomment auth middleware in `routes/api.php`
2. Update FuelController to use `auth()->id()`
3. Create login/register views
