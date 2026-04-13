# Booking App API Documentation

## Base URL
`http://localhost:3000/api`

---

## Authentication
Most endpoints require authentication using Clerk JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## User Routes (`/api/users`)

### 1. Create User
- **POST** `/api/users/create`
- **Auth**: Not required
- **Body**:
```json
{
  "cler_id": "string",
  "username": "string",
  "email": "string",
  "image": "string (optional)",
  "role": "user | hotelOwner",
  "recentSearchedCities": ["string"]
}
```
- **Response**: `{ success: true, message: "User created", user: {...} }`

### 2. Get User Data
- **GET** `/api/users/data`
- **Auth**: Required
- **Response**: `{ success: true, role: "user", recentSearchedCities: [...] }`

### 3. Store Recent Searched Cities
- **POST** `/api/users/recent-cities`
- **Auth**: Required
- **Body**: `{ "recentSearchedCity": "string" }`
- **Response**: `{ success: true, message: "City added", recentSearchedCities: [...] }`

### 4. Get User by ID
- **GET** `/api/users/:id`
- **Auth**: Required
- **Response**: `{ success: true, user: {...} }`

### 5. Update User
- **PUT** `/api/users/:id`
- **Auth**: Required
- **Body**: `{ "username": "string", "email": "string", "image": "string", "role": "string" }`
- **Response**: `{ success: true, message: "User updated", user: {...} }`

### 6. Delete User
- **DELETE** `/api/users/:id`
- **Auth**: Required
- **Response**: `{ success: true, message: "User deleted" }`

---

## Hotel Routes (`/api/hotels`)

### 1. Register Hotel
- **POST** `/api/hotels/register`
- **Auth**: Required
- **Body**:
```json
{
  "name": "string",
  "address": "string",
  "contact": "string",
  "city": "string"
}
```
- **Response**: `{ success: true, message: "Hotel registered successfully" }`

### 2. Get All Hotels
- **GET** `/api/hotels`
- **Auth**: Not required
- **Query Params**: `?city=string` (optional)
- **Response**: `{ success: true, hotels: [...] }`

### 3. Get Hotel by ID
- **GET** `/api/hotels/:id`
- **Auth**: Not required
- **Response**: `{ success: true, hotel: {...} }`

### 4. Update Hotel
- **PUT** `/api/hotels/:id`
- **Auth**: Required (Owner only)
- **Body**: `{ "name": "string", "address": "string", "contact": "string", "city": "string" }`
- **Response**: `{ success: true, message: "Hotel updated successfully", hotel: {...} }`

### 5. Delete Hotel
- **DELETE** `/api/hotels/:id`
- **Auth**: Required (Owner only)
- **Response**: `{ success: true, message: "Hotel deleted successfully" }`

---

## Room Routes (`/api/rooms`)

### 1. Add Room
- **POST** `/api/rooms/add-room`
- **Auth**: Required
- **Content-Type**: `multipart/form-data`
- **Body**:
```
roomType: string
pricePerNight: number
amenities: JSON string array
images: file[] (max 4 images, 10MB each)
```
- **Response**: `{ success: true, message: "Room created successfully" }`

### 2. Get All Available Rooms
- **GET** `/api/rooms/rooms`
- **Auth**: Not required
- **Response**: `{ success: true, rooms: [...] }`

### 3. Get Owner Rooms
- **GET** `/api/rooms/owner`
- **Auth**: Required
- **Response**: `{ success: true, rooms: [...] }`

### 4. Toggle Room Availability
- **POST** `/api/rooms/toggle-availability`
- **Auth**: Required
- **Body**: `{ "roomId": "string" }`
- **Response**: `{ success: true, message: "Room availability updated" }`

### 5. Update Room
- **PUT** `/api/rooms/:id`
- **Auth**: Required (Owner only)
- **Content-Type**: `multipart/form-data`
- **Body**: Same as Add Room (all fields optional)
- **Response**: `{ success: true, message: "Room updated successfully", room: {...} }`

### 6. Delete Room
- **DELETE** `/api/rooms/:id`
- **Auth**: Required (Owner only)
- **Response**: `{ success: true, message: "Room deleted successfully" }`

---

## Booking Routes (`/api/booking`)

### 1. Check Availability
- **POST** `/api/booking/check-availability`
- **Auth**: Not required
- **Body**:
```json
{
  "room": "roomId",
  "checkInDate": "YYYY-MM-DD",
  "checkOutDate": "YYYY-MM-DD"
}
```
- **Response**: `{ success: true, isAvailable: true/false, message: "..." }`

### 2. Create Booking
- **POST** `/api/booking/book`
- **Auth**: Required
- **Body**:
```json
{
  "room": "roomId",
  "checkInDate": "YYYY-MM-DD",
  "checkOutDate": "YYYY-MM-DD",
  "guests": number
}
```
- **Response**: `{ success: true, message: "Booking created successfully", booking: {...} }`

### 3. Get User Bookings
- **GET** `/api/booking/user`
- **Auth**: Required
- **Response**: `{ success: true, bookings: [...] }`

### 4. Get Hotel Bookings (Dashboard)
- **GET** `/api/booking/hotel` or `/api/booking/owner/rooms`
- **Auth**: Required (Hotel Owner)
- **Response**: `{ success: true, dashboardData: { bookings: [...], totalBookings: number, totalRevenue: number } }`

### 5. Stripe Payment
- **POST** `/api/booking/stripe_payment`
- **Auth**: Required
- **Body**: `{ "bookingId": "string" }`
- **Response**: `{ success: true, url: "stripe_checkout_url" }`

### 6. Update Booking
- **PUT** `/api/booking/:id`
- **Auth**: Required (Booking owner only)
- **Body**: `{ "checkInDate": "YYYY-MM-DD", "checkOutDate": "YYYY-MM-DD", "guests": number }`
- **Response**: `{ success: true, message: "Booking updated successfully", booking: {...} }`

### 7. Cancel Booking
- **DELETE** `/api/booking/:id`
- **Auth**: Required (Booking owner only)
- **Response**: `{ success: true, message: "Booking canceled successfully" }`

---

## Error Responses

All endpoints return errors in the following format:
```json
{
  "success": false,
  "message": "Error description"
}
```

Common HTTP Status Codes:
- `200` - Success
- `400` - Bad Request (validation error)
- `401` - Unauthorized (authentication required)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

---

## Notes

1. **Authentication**: Use Clerk authentication. Get token from `getToken()` in client.
2. **File Uploads**: Maximum 4 images per room, 10MB per image.
3. **Date Format**: Use ISO 8601 format (YYYY-MM-DD) for dates.
4. **Booking Flow**: Check availability → Create booking → Make payment
5. **Owner Verification**: Hotel/Room operations verify ownership automatically.
