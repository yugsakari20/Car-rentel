# Client-Server Connection Guide

## ✅ Setup Complete!

Your frontend is now configured to connect to the backend API.

## Quick Start

### 1. Install Frontend Dependencies

```bash
cd client
npm install
```

### 2. Start Backend (Port 5000)

In a new terminal:

```bash
cd server
npm run dev
```

Expected output:

```
✓ MongoDB connected successfully
🚗 Car Rental Server is running on port 5000
```

### 3. Start Frontend (Port 5173/5174)

In another terminal:

```bash
cd client
npm run dev
```

Expected output:

```
Local:   http://localhost:5173
```

### 4. Test Connection

Open browser: `http://localhost:5173`

## Configuration Files

### Backend (.env)

Located: `server/.env`

```
PORT=5000
MONGODB_URI=mongodb+srv://... (your MongoDB connection)
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
```

### Frontend (.env)

Located: `client/.env`

```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Files Created

### Frontend API Service

- **`client/src/services/api.js`** - Axios client with all API endpoints
- **`client/src/context/AuthContext.jsx`** - Authentication context for global state

### API Organization

```javascript
// Authentication
authAPI.register(data);
authAPI.login(data);
authAPI.getCurrentUser();
authAPI.logout();

// Cars
carsAPI.getAllCars(params);
carsAPI.getCarById(id);
carsAPI.createCar(data);
carsAPI.updateCar(id, data);
carsAPI.deleteCar(id);

// Bookings
bookingsAPI.createBooking(data);
bookingsAPI.getUserBookings();
bookingsAPI.cancelBooking(id);

// Users
usersAPI.getUserProfile();
usersAPI.updateUserProfile(data);
```

## Using in Components

### With AuthContext (Global State)

```javascript
import { useAuth } from "../context/AuthContext";

function MyComponent() {
  const { user, token, login, logout, isAuthenticated } = useAuth();

  return <div>{user?.name}</div>;
}
```

### Direct API Calls

```javascript
import { carsAPI } from "../services/api";

async function getCars() {
  try {
    const response = await carsAPI.getAllCars({ page: 1, limit: 10 });
    console.log(response.data.cars);
  } catch (error) {
    console.error("Error:", error);
  }
}
```

## Error Handling

The API client automatically:

- ✓ Adds JWT token to all requests
- ✓ Handles 401 errors (redirects to login)
- ✓ Removes token on logout
- ✓ Shows proper error messages

## Environment Variables

### VITE_API_BASE_URL

- `http://localhost:5000/api` - Development
- Update to production URL when deploying

### JWT Token

- Stored in `localStorage` as `token`
- Automatically sent in Authorization header
- Valid for 7 days (configurable in backend)

## Testing API Endpoints

### Test Health Check

```bash
curl http://localhost:5000/api/health
```

### Test Register

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "user"
  }'
```

### Test Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

## Troubleshooting

### "Cannot find module 'axios'"

```bash
cd client
npm install
```

### API Returns 404

- Check backend is running on port 5000
- Verify `VITE_API_BASE_URL` in client/.env
- Check route paths in server

### CORS Errors

- Backend already has CORS enabled for all origins
- If issues persist, check browser console for full error

### Token Expires After Login

- Check `JWT_EXPIRE` in server/.env (default: 7d)
- Clear localStorage and login again if needed

## Next Steps

1. ✓ Backend created and running
2. ✓ Frontend connected to backend
3. Update Login/Register pages to use `useAuth()` hook
4. Update Car pages to use `carsAPI`
5. Update Booking pages to use `bookingsAPI`
6. Deploy to production

## Ports Summary

| Service  | Port  | URL                      |
| -------- | ----- | ------------------------ |
| Backend  | 5000  | http://localhost:5000    |
| Frontend | 5173  | http://localhost:5173    |
| MongoDB  | 27017 | (local) or Atlas (cloud) |

Happy coding! 🚗
