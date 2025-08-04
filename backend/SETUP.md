# 🚀 Quick Setup Guide

## Prerequisites

- Node.js (v18 or higher)
- MySQL Server
- npm or yarn

## Database Setup

### 1. Create MySQL Database

```sql
CREATE DATABASE futsal;
```

### 2. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=futsal
DB_PORT=3306

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

## Application Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The server will automatically:
- ✅ Connect to the database
- ✅ Create all necessary tables
- ✅ Insert default admin and sample user
- ✅ Start the API server

### 3. Verify Setup

Check the health endpoint:
```bash
curl http://localhost:3000/api/health
```

## Default Credentials

### Admin Access
- **Username**: `admin`
- **Password**: `admin123`
- **Endpoint**: `POST /api/auth/admin/login`

### Sample User
- **Username**: `testuser`
- **Password**: `password123`
- **Endpoint**: `POST /api/auth/user/login`

## Database Management

### Reset Database (Development)

```bash
npm run reset-db
```

This will:
- Drop all existing tables
- Recreate tables with fresh schema
- Insert default data

### Manual Database Reset

```sql
DROP TABLE IF EXISTS reservations;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS login;
```

Then restart the server to recreate tables.

## API Testing

### Test Admin Login
```bash
curl -X POST http://localhost:3000/api/auth/admin/login \
  -H "Content-Type: application/json" \
  -d '{"admin_name": "admin", "admin_password": "admin123"}'
```

### Test User Login
```bash
curl -X POST http://localhost:3000/api/auth/user/login \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
```

### Get Reservations (requires auth token)
```bash
curl -X GET http://localhost:3000/api/reservations \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Troubleshooting

### Database Connection Issues

1. **Check MySQL is running:**
   ```bash
   sudo systemctl status mysql
   ```

2. **Verify database exists:**
   ```sql
   SHOW DATABASES;
   ```

3. **Check credentials in .env file**

### Port Already in Use

Change the port in `.env`:
```env
PORT=3001
```

### Permission Denied

Make sure your MySQL user has proper permissions:
```sql
GRANT ALL PRIVILEGES ON futsal.* TO 'your_user'@'localhost';
FLUSH PRIVILEGES;
```

## Development Workflow

1. **Start the server:** `npm run dev`
2. **Make changes** to your code
3. **Server auto-restarts** with nodemon
4. **Test endpoints** using curl or Postman
5. **Reset database** if needed: `npm run reset-db`

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Use a strong `JWT_SECRET`
3. Configure proper database credentials
4. Set up reverse proxy (nginx)
5. Use PM2 or similar for process management

```bash
npm start
``` 