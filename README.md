# Booking App - Fixed & Enhanced

## 🔧 Issues Fixed

### Backend (Server)

1. **Complete CRUD Operations Added**
   - ✅ User routes: Create, Read, Update, Delete
   - ✅ Hotel routes: Register, Get All, Get by ID, Update, Delete
   - ✅ Room routes: Create, Read, Update, Delete, Toggle Availability
   - ✅ Booking routes: Create, Read, Update, Cancel

2. **API Fixes**
   - ✅ Fixed auth middleware undefined `userId` variable
   - ✅ Fixed Booking model schema (String → ObjectId references)
   - ✅ Added user controller routes (getUserData, storeRecentSearchedCities)
   - ✅ Fixed hotel registration to update user role
   - ✅ Fixed Stripe payment success URL
   - ✅ Removed duplicate room route

3. **Security & Validation**
   - ✅ Added ownership verification for hotel/room operations
   - ✅ Added proper error handling and status codes
   - ✅ Added validation for all CRUD operations

### Frontend (Client)

- ✅ All API integrations are working properly
- ✅ Backend URL configured via environment variable

---

## 📁 Project Structure

```
BookingApp/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # App context & state
│   │   ├── Page/          # Page components
│   │   └── assets/        # Images & icons
│   ├── .env               # Environment variables
│   └── package.json
│
├── server/                # Node.js backend
│   ├── configs/          # Database & service configs
│   ├── controllers/      # Business logic
│   ├── middleware/       # Auth & upload middleware
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   ├── .env              # Environment variables
│   └── server.js         # Entry point
│
└── API_DOCUMENTATION.md  # Complete API docs
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account
- Clerk account (for authentication)
- Cloudinary account (for image uploads)
- Stripe account (for payments)

### 1. Clone Repository
```bash
cd BookingApp-main-main
```

### 2. Server Setup

```bash
cd server
npm install
```

Create `.env` file (use `.env.example` as reference):
```env
MONGODB_URI=your_mongodb_connection_string
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
PORT=3000
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

Start server:
```bash
npm run server    # Development with nodemon
# or
npm start         # Production
```

### 3. Client Setup

```bash
cd client
npm install
```

Create `.env` file (use `.env.example` as reference):
```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_BACKEND_URL=http://localhost:3000
VITE_CURRENCY=$
```

Start client:
```bash
npm run dev
```

---

## 🔑 API Endpoints Summary

### Users
- `POST /api/users/create` - Create user
- `GET /api/users/data` - Get user data (auth)
- `POST /api/users/recent-cities` - Store recent cities (auth)
- `GET /api/users/:id` - Get user by ID (auth)
- `PUT /api/users/:id` - Update user (auth)
- `DELETE /api/users/:id` - Delete user (auth)

### Hotels
- `POST /api/hotels/register` - Register hotel (auth)
- `GET /api/hotels` - Get all hotels
- `GET /api/hotels/:id` - Get hotel by ID
- `PUT /api/hotels/:id` - Update hotel (auth, owner)
- `DELETE /api/hotels/:id` - Delete hotel (auth, owner)

### Rooms
- `POST /api/rooms/add-room` - Add room (auth, multipart)
- `GET /api/rooms/rooms` - Get all available rooms
- `GET /api/rooms/owner` - Get owner rooms (auth)
- `POST /api/rooms/toggle-availability` - Toggle availability (auth)
- `PUT /api/rooms/:id` - Update room (auth, owner)
- `DELETE /api/rooms/:id` - Delete room (auth, owner)

### Bookings
- `POST /api/booking/check-availability` - Check room availability
- `POST /api/booking/book` - Create booking (auth)
- `GET /api/booking/user` - Get user bookings (auth)
- `GET /api/booking/hotel` - Get hotel bookings (auth, owner)
- `POST /api/booking/stripe_payment` - Process payment (auth)
- `PUT /api/booking/:id` - Update booking (auth, owner)
- `DELETE /api/booking/:id` - Cancel booking (auth, owner)

See `API_DOCUMENTATION.md` for detailed documentation.

---

## 🧪 Testing the APIs

### Using Postman/Thunder Client

1. **Create User** (First step)
```
POST http://localhost:3000/api/users/create
Body: {
  "cler_id": "clerk_user_id",
  "username": "John Doe",
  "email": "john@example.com",
  "role": "user"
}
```

2. **Register Hotel** (Requires auth token)
```
POST http://localhost:3000/api/hotels/register
Headers: Authorization: Bearer <token>
Body: {
  "name": "Grand Hotel",
  "address": "123 Main St",
  "contact": "1234567890",
  "city": "New York"
}
```

3. **Add Room** (Requires auth token)
```
POST http://localhost:3000/api/rooms/add-room
Headers: Authorization: Bearer <token>
Content-Type: multipart/form-data
Body: 
  roomType: "Double Bed"
  pricePerNight: 150
  amenities: ["Free WiFi", "Free Breakfast"]
  images: [file1, file2]
```

4. **Check Availability**
```
POST http://localhost:3000/api/booking/check-availability
Body: {
  "room": "room_id",
  "checkInDate": "2024-12-20",
  "checkOutDate": "2024-12-22"
}
```

5. **Create Booking** (Requires auth token)
```
POST http://localhost:3000/api/booking/book
Headers: Authorization: Bearer <token>
Body: {
  "room": "room_id",
  "checkInDate": "2024-12-20",
  "checkOutDate": "2024-12-22",
  "guests": 2
}
```

---

## 🎯 Features

### User Features
- ✅ Browse available rooms
- ✅ Check room availability
- ✅ Book rooms
- ✅ View booking history
- ✅ Make payments via Stripe
- ✅ Search by city

### Hotel Owner Features
- ✅ Register hotel
- ✅ Add/Edit/Delete rooms
- ✅ Upload room images (max 4, 10MB each)
- ✅ Toggle room availability
- ✅ View bookings dashboard
- ✅ Track revenue

---

## 🛠️ Technologies Used

### Frontend
- React + Vite
- Tailwind CSS
- Clerk (Authentication)
- Axios
- React Router
- React Hot Toast

### Backend
- Node.js + Express
- MongoDB + Mongoose
- Clerk (Authentication)
- Cloudinary (Image storage)
- Stripe (Payments)
- Multer (File uploads)

---

## 📝 Environment Variables

### Server (.env)
```
MONGODB_URI              # MongoDB connection string
CLERK_PUBLISHABLE_KEY    # Clerk public key
CLERK_SECRET_KEY         # Clerk secret key
CLOUDINARY_CLOUD_NAME    # Cloudinary cloud name
CLOUDINARY_API_KEY       # Cloudinary API key
CLOUDINARY_API_SECRET    # Cloudinary API secret
PORT                     # Server port (default: 3000)
STRIPE_SECRET_KEY        # Stripe secret key
STRIPE_WEBHOOK_SECRET    # Stripe webhook secret
```

### Client (.env)
```
VITE_CLERK_PUBLISHABLE_KEY  # Clerk public key
VITE_BACKEND_URL            # Backend API URL
VITE_CURRENCY               # Currency symbol
```

---

## 🐛 Common Issues & Solutions

### Issue: "User not authenticated"
**Solution**: Ensure Clerk is properly configured and user is logged in. Check if token is being sent in Authorization header.

### Issue: "Hotel not found"
**Solution**: Register a hotel first before adding rooms. One hotel per owner.

### Issue: "File too large"
**Solution**: Compress images to under 10MB each. Maximum 4 images per room.

### Issue: "Room not available"
**Solution**: Check if room dates conflict with existing bookings or if room is marked unavailable.

### Issue: CORS errors
**Solution**: Server already has CORS enabled with `origin: "*"`. Check if backend URL is correct in client .env.

---

## 📊 Database Models

### User
- cler_id (Clerk ID)
- username
- email
- image
- role (user/hotelOwner)
- recentSearchedCities

### Hotel
- name
- address
- contact
- city
- owner (Clerk ID)

### Room
- hotel (ObjectId → Hotel)
- roomType
- pricePerNight
- amenities
- images
- isAvailable

### Booking
- user (ObjectId → User)
- room (ObjectId → Room)
- hotel (ObjectId → Hotel)
- checkInDate
- checkOutDate
- totalPrice
- guests
- status (pending/confirmed/canceled)
- isPaid

---

## 🔐 Security Features

- ✅ JWT authentication via Clerk
- ✅ Protected routes with middleware
- ✅ Ownership verification for CRUD operations
- ✅ Input validation
- ✅ Secure file uploads
- ✅ Environment variables for sensitive data

---

## 📞 Support

For issues or questions:
1. Check API_DOCUMENTATION.md
2. Review this README
3. Check console logs for detailed errors
4. Verify environment variables are set correctly

---

## 🎉 All APIs are now working properly with complete CRUD operations!
