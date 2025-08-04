# Backend API Server

A Node.js/Express.js REST API server for the Futsal Reservation System.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MySQL database
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your database credentials and JWT secret.

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The server will automatically:
   - Connect to the database
   - Create all necessary tables
   - Insert default admin and sample user
   - Start the API server

4. **Start the production server:**
   ```bash
   npm start
   ```

### 🗄️ Database Setup

The application automatically creates all necessary database tables on startup:

- **users** - User accounts and authentication
- **login** - Admin authentication
- **reservations** - Futsal court reservations

**Default Credentials:**
- **Admin**: `admin` / `admin123`
- **Sample User**: `testuser` / `password123`

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── controllers/
│   │   ├── authController.js   # Authentication logic
│   │   ├── passwordController.js
│   │   ├── reservationController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── auth.js            # JWT authentication
│   │   ├── role.js            # Role-based access control
│   │   ├── validation.js      # Input validation
│   │   └── rateLimit.js       # Rate limiting
│   ├── models/
│   │   └── user.js            # User model
│   ├── routes/
│   │   ├── admin.js           # Admin routes
│   │   ├── auth.js            # Authentication routes
│   │   ├── password.js        # Password reset routes
│   │   ├── reservations.js    # Reservation routes
│   │   └── users.js           # User management routes
│   └── index.js               # Main server file
├── test/
│   ├── auth.test.js           # Authentication tests
│   └── reservations.test.js   # Reservation tests
├── .env.example               # Environment variables template
├── package.json
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/user/login` - User login
- `POST /api/auth/admin/login` - Admin login

### Reservations
- `GET /api/reservations` - Get all reservations (requires auth)
- `GET /api/reservations/:id` - Get specific reservation (requires auth)
- `POST /api/reservations` - Create reservation (requires auth)
- `PUT /api/reservations/:id` - Update reservation (requires auth)
- `DELETE /api/reservations/:id` - Delete reservation (requires auth)

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Admin
- `GET /api/admin/dashboard` - Admin dashboard (requires admin role)
- `GET /api/admin/users` - Get all users (requires admin role)

### Password Reset
- `POST /api/password/reset` - Request password reset
- `POST /api/password/reset/:token` - Reset password with token

## 🛡️ Security Features

- **JWT Authentication** - Secure token-based authentication
- **Role-based Access Control** - Admin and user role separation
- **Input Validation** - Comprehensive validation using express-validator
- **Rate Limiting** - Protection against API abuse
- **CORS Configuration** - Secure cross-origin requests
- **Environment Variables** - Secure configuration management

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Run tests with coverage:
```bash
npm run test:coverage
```

## 🔍 Environment Variables

Create a `.env` file with the following variables:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=futsal

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
AUTH_RATE_LIMIT_MAX_REQUESTS=5
PASSWORD_RESET_RATE_LIMIT_MAX_REQUESTS=3
```

## 📊 Health Check

The API includes a health check endpoint:
- `GET /api/health` - Returns server status and timestamp

## 🚨 Error Handling

The API includes comprehensive error handling:
- Validation errors (400)
- Authentication errors (401)
- Authorization errors (403)
- Not found errors (404)
- Server errors (500)

## 🔄 Development

The server uses nodemon for development, which automatically restarts when files change.

## 📝 Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Run ESLint
