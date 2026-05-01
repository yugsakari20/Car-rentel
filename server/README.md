# Car Rental API Backend

A Node.js backend server for the Car Rental Application built with Express.js, MongoDB, and JWT authentication.

## Features

- User authentication (Register, Login, JWT tokens)
- User role management (User, Owner, Admin)
- Car management (CRUD operations for owners)
- Booking system with availability checking
- Review and rating system
- User profile management
- Payment status tracking
- Booking status management

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Development**: Nodemon for auto-restart

## Prerequisites

- Node.js (v14+)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. Navigate to the server directory:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

4. Update `.env` with your configuration:

```
PORT=5000
NODE_ENV=development
SERVER_NAME=Car Rental Server
MONGODB_URI=mongodb://localhost:27017/car-rental
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
```

## Running the Server

### Development Mode (with auto-restart)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user (protected)

### Cars

- `GET /api/cars` - Get all available cars
- `GET /api/cars/:id` - Get car details
- `POST /api/cars` - Create new car (owner/admin)
- `PUT /api/cars/:id` - Update car (owner/admin)
- `DELETE /api/cars/:id` - Delete car (owner/admin)
- `GET /api/cars/owner/my-cars` - Get owner's cars (owner/admin)
- `POST /api/cars/:id/review` - Add review to car (protected)

### Bookings

- `POST /api/bookings` - Create booking (protected)
- `GET /api/bookings/user/my-bookings` - Get user's bookings (protected)
- `GET /api/bookings/owner/my-bookings` - Get owner's bookings (owner/admin)
- `GET /api/bookings/:id` - Get booking details (protected)
- `PUT /api/bookings/:id/status` - Update booking status (owner/admin)
- `PUT /api/bookings/:id/cancel` - Cancel booking (protected)
- `PUT /api/bookings/:id/payment` - Update payment status (protected)

### Users

- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update user profile (protected)
- `POST /api/users/change-password` - Change password (protected)
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `DELETE /api/users/:id` - Delete user (admin)

### Health Check

- `GET /api/health` - Server health check

## Project Structure

```
server/
├── config/          # Configuration files
├── controllers/     # Business logic
├── middleware/      # Express middleware
├── models/          # Mongoose models
├── routes/          # API routes
├── utils/           # Utility functions
├── .env.example     # Environment variables template
├── .gitignore       # Git ignore file
├── package.json     # Dependencies
└── server.js        # Main server file
```

## Environment Variables

| Variable    | Description               | Default                              |
| ----------- | ------------------------- | ------------------------------------ |
| PORT        | Server port               | 5000                                 |
| NODE_ENV    | Environment mode          | development                          |
| SERVER_NAME | Server display name       | Car Rental Server                    |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/car-rental |
| JWT_SECRET  | JWT signing secret        | -                                    |
| JWT_EXPIRE  | Token expiration time     | 7d                                   |

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## User Roles

- **user**: Regular customer who can book cars
- **owner**: Car owner who can manage cars and bookings
- **admin**: Administrator with full access

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error message",
  "error": {} // Only in development mode
}
```

## Development Tips

- Use Postman or Insomnia to test API endpoints
- Check MongoDB connection before starting server
- Keep `.env` file private and never commit it
- Use nodemon for automatic server restart during development

## License

ISC
