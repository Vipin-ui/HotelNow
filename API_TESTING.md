# API Testing Guide

## Quick Test Checklist

### 1. Server Health Check
```bash
curl http://localhost:3000/
# Expected: "API is working now"
```

---

## User APIs

### Create User
```bash
curl -X POST http://localhost:3000/api/users/create \
  -H "Content-Type: application/json" \
  -d '{
    "cler_id": "test_clerk_123",
    "username": "Test User",
    "email": "test@example.com",
    "role": "user"
  }'
```

### Get User Data (Requires Auth)
```bash
curl -X GET http://localhost:3000/api/users/data \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Hotel APIs

### Register Hotel (Requires Auth)
```bash
curl -X POST http://localhost:3000/api/hotels/register \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Grand Plaza Hotel",
    "address": "123 Main Street, Downtown",
    "contact": "1234567890",
    "city": "New York"
  }'
```

### Get All Hotels
```bash
curl -X GET http://localhost:3000/api/hotels
```

### Get Hotels by City
```bash
curl -X GET "http://localhost:3000/api/hotels?city=New York"
```

### Get Hotel by ID
```bash
curl -X GET http://localhost:3000/api/hotels/HOTEL_ID_HERE
```

### Update Hotel (Requires Auth - Owner Only)
```bash
curl -X PUT http://localhost:3000/api/hotels/HOTEL_ID_HERE \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Hotel Name",
    "contact": "9876543210"
  }'
```

### Delete Hotel (Requires Auth - Owner Only)
```bash
curl -X DELETE http://localhost:3000/api/hotels/HOTEL_ID_HERE \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Room APIs

### Add Room (Requires Auth - Multipart Form)
Use Postman/Thunder Client for file uploads:
```
POST http://localhost:3000/api/rooms/add-room
Headers:
  Authorization: Bearer YOUR_TOKEN_HERE
  Content-Type: multipart/form-data

Body (form-data):
  roomType: "Double Bed"
  pricePerNight: 150
  amenities: ["Free WiFi", "Free Breakfast", "Pool Access"]
  images: [file1.jpg, file2.jpg]
```

### Get All Available Rooms
```bash
curl -X GET http://localhost:3000/api/rooms/rooms
```

### Get Owner Rooms (Requires Auth)
```bash
curl -X GET http://localhost:3000/api/rooms/owner \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Toggle Room Availability (Requires Auth)
```bash
curl -X POST http://localhost:3000/api/rooms/toggle-availability \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": "ROOM_ID_HERE"
  }'
```

### Update Room (Requires Auth - Owner Only)
Use Postman/Thunder Client:
```
PUT http://localhost:3000/api/rooms/ROOM_ID_HERE
Headers:
  Authorization: Bearer YOUR_TOKEN_HERE
  Content-Type: multipart/form-data

Body (form-data):
  roomType: "Luxury Suite"
  pricePerNight: 250
  amenities: ["Free WiFi", "Free Breakfast", "Room Service"]
  images: [newfile1.jpg] (optional)
```

### Delete Room (Requires Auth - Owner Only)
```bash
curl -X DELETE http://localhost:3000/api/rooms/ROOM_ID_HERE \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Booking APIs

### Check Availability
```bash
curl -X POST http://localhost:3000/api/booking/check-availability \
  -H "Content-Type: application/json" \
  -d '{
    "room": "ROOM_ID_HERE",
    "checkInDate": "2024-12-20",
    "checkOutDate": "2024-12-22"
  }'
```

### Create Booking (Requires Auth)
```bash
curl -X POST http://localhost:3000/api/booking/book \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "room": "ROOM_ID_HERE",
    "checkInDate": "2024-12-20",
    "checkOutDate": "2024-12-22",
    "guests": 2
  }'
```

### Get User Bookings (Requires Auth)
```bash
curl -X GET http://localhost:3000/api/booking/user \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Get Hotel Bookings - Dashboard (Requires Auth - Owner)
```bash
curl -X GET http://localhost:3000/api/booking/hotel \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Stripe Payment (Requires Auth)
```bash
curl -X POST http://localhost:3000/api/booking/stripe_payment \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "bookingId": "BOOKING_ID_HERE"
  }'
```

### Update Booking (Requires Auth - Booking Owner)
```bash
curl -X PUT http://localhost:3000/api/booking/BOOKING_ID_HERE \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "checkInDate": "2024-12-21",
    "checkOutDate": "2024-12-23",
    "guests": 3
  }'
```

### Cancel Booking (Requires Auth - Booking Owner)
```bash
curl -X DELETE http://localhost:3000/api/booking/BOOKING_ID_HERE \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Testing Flow

### Complete User Flow:
1. Create user account
2. Browse available rooms
3. Check room availability
4. Create booking
5. Make payment
6. View bookings

### Complete Hotel Owner Flow:
1. Create user account
2. Register hotel
3. Add rooms with images
4. View room listings
5. Toggle room availability
6. View dashboard with bookings
7. Update/Delete rooms

---

## Expected Responses

### Success Response:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {...}
}
```

### Error Response:
```json
{
  "success": false,
  "message": "Error description"
}
```

---

## Status Codes

- `200` - Success
- `400` - Bad Request (validation error)
- `401` - Unauthorized (authentication required)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

---

## Notes

1. Replace `YOUR_TOKEN_HERE` with actual Clerk JWT token
2. Replace `ROOM_ID_HERE`, `HOTEL_ID_HERE`, `BOOKING_ID_HERE` with actual IDs
3. For file uploads, use Postman or Thunder Client
4. Dates must be in YYYY-MM-DD format
5. All authenticated requests need Authorization header

---

## Postman Collection

Import these endpoints into Postman for easier testing:
1. Create a new collection "Booking App"
2. Add environment variables:
   - `base_url`: http://localhost:3000
   - `token`: Your Clerk JWT token
3. Use `{{base_url}}` and `{{token}}` in requests
