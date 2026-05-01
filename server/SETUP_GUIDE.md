# Backend Setup Guide

This guide will help you set up and run the Car Rental Backend.

## Quick Start

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Configure Environment

Create `.env` file from template:

```bash
copy .env.example .env
```

Edit `.env` with your settings:

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/car-rental
JWT_SECRET=your_secure_secret_key_12345
JWT_EXPIRE=7d
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

**Windows (if MongoDB is installed):**

```bash
mongod
```

**Or use MongoDB Atlas (Cloud):**

- Create account at https://www.mongodb.com/cloud/atlas
- Create a cluster and get connection string
- Update MONGODB_URI in .env

### 4. Run Backend

Development mode (with auto-restart):

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Expected output:

```
✓ MongoDB connected successfully

🚗 Car Rental Server is running on port 5000
Environment: development
```

## Testing the API

### Health Check

```
GET http://localhost:5000/api/health
```

### Register User

```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

### Login

```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Response will include JWT token:

```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Get Current User (Protected)

```
GET http://localhost:5000/api/auth/me
Authorization: Bearer <your_token>
```

## API Tools

Use these tools to test the API:

- **Postman**: https://www.postman.com/downloads/
- **Insomnia**: https://insomnia.rest/download
- **Thunder Client** (VS Code Extension)
- **REST Client** (VS Code Extension)

## MongoDB Local Setup

### Windows

1. Download MongoDB Community: https://www.mongodb.com/try/download/community
2. Run installer and follow installation wizard
3. MongoDB will run as a service automatically
4. Access MongoDB shell: `mongosh`

### Test MongoDB Connection

```bash
mongosh
```

You should see MongoDB connected. Then test with:

```mongodb
show dbs
use car-rental
show collections
```

## Database Models

The backend uses these MongoDB collections:

1. **Users** - User accounts with authentication
2. **Cars** - Car inventory managed by owners
3. **Bookings** - Rental bookings with dates and pricing

## Folder Structure

```
server/
├── models/
│   ├── User.js         # User schema
│   ├── Car.js          # Car schema
│   └── Booking.js      # Booking schema
├── controllers/
│   ├── authController.js
│   ├── carsController.js
│   ├── bookingsController.js
│   └── usersController.js
├── routes/
│   ├── auth.routes.js
│   ├── cars.routes.js
│   ├── bookings.routes.js
│   └── users.routes.js
├── middleware/
│   └── auth.js         # JWT authentication
├── config/             # Configuration files
├── utils/              # Utility functions
├── .env.example        # Environment template
├── .gitignore         # Git ignore rules
├── package.json        # Dependencies
├── server.js           # Main entry point
└── README.md          # API documentation
```

## Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running
- Check MONGODB_URI in .env
- For MongoDB Atlas, check IP whitelist

### Port Already in Use

```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (Windows)
taskkill /PID <PID> /F
```

### Module Not Found

```bash
# Reinstall dependencies
rm -r node_modules
npm install
```

### JWT Token Issues

- Ensure JWT_SECRET is set in .env
- Token expires after JWT_EXPIRE time
- Include "Bearer " before token in Authorization header

## Environment Setup

### For Development

```
NODE_ENV=development
```

### For Production

```
NODE_ENV=production
```

## Next Steps

1. ✓ Backend server is ready
2. Next: Connect frontend to backend
3. Update API base URL in frontend `.env`:
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

## Support

For issues or questions:

- Check README.md in server folder
- Review error logs in console
- Verify MongoDB connection
- Check .env file configuration
