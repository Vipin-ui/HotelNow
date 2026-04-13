# 🚀 Quick Start Guide

Get your Booking App running in 5 minutes!

---

## ⚡ Prerequisites Check

Before starting, make sure you have:
- [ ] Node.js installed (v16 or higher)
- [ ] MongoDB Atlas account (free tier works)
- [ ] Clerk account (free tier works)
- [ ] Cloudinary account (free tier works)
- [ ] Stripe account (test mode works)

---

## 🏃 Quick Setup (5 Steps)

### Step 1: Install Dependencies (2 minutes)

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Step 2: Configure Server Environment (1 minute)

Create `server/.env` file:
```env
MONGODB_URI=your_mongodb_uri
CLERK_SECRET_KEY=your_clerk_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
PORT=3000
```

### Step 3: Configure Client Environment (30 seconds)

Create `client/.env` file:
```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_BACKEND_URL=http://localhost:3000
VITE_CURRENCY=$
```

### Step 4: Start Server (30 seconds)

```bash
cd server
npm run server
```

You should see:
```
Database Connected
Cloudinary Connected
Server is running on port http://localhost:3000
```

### Step 5: Start Client (30 seconds)

Open a new terminal:
```bash
cd client
npm run dev
```

You should see:
```
VITE ready in XXX ms
Local: http://localhost:5173/
```

---

## ✅ Verify Everything Works

### 1. Check Server Health
Open browser: `http://localhost:3000`
Expected: "API is working now"

### 2. Check Client
Open browser: `http://localhost:5173`
Expected: Booking App homepage

### 3. Test API (Optional)
```bash
curl http://localhost:3000/api/rooms/rooms
```
Expected: `{"success":true,"rooms":[]}`

---

## 🎯 First Time Usage

### For Regular Users:
1. Sign up using Clerk authentication
2. Browse available rooms
3. Check room availability
4. Book a room
5. Make payment via Stripe

### For Hotel Owners:
1. Sign up using Clerk authentication
2. Register your hotel
3. Add rooms with images
4. Manage room availability
5. View bookings dashboard

---

## 🔑 Getting API Keys

### MongoDB Atlas (Free)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create account → Create cluster
3. Click "Connect" → "Connect your application"
4. Copy connection string
5. Replace `<password>` with your password

### Clerk (Free)
1. Go to https://clerk.com
2. Create account → Create application
3. Copy "Publishable Key" for client
4. Copy "Secret Key" for server

### Cloudinary (Free)
1. Go to https://cloudinary.com
2. Create account
3. Dashboard shows: Cloud Name, API Key, API Secret

### Stripe (Free Test Mode)
1. Go to https://stripe.com
2. Create account
3. Developers → API Keys
4. Copy "Secret key" (starts with sk_test_)

---

## 🐛 Common Issues

### Issue: "Cannot connect to MongoDB"
**Fix**: Check your MongoDB URI and network access settings

### Issue: "Clerk authentication failed"
**Fix**: Verify Clerk keys are correct in both client and server .env

### Issue: "Images not uploading"
**Fix**: Check Cloudinary credentials and ensure images are under 10MB

### Issue: "Port already in use"
**Fix**: Change PORT in server/.env or kill the process using the port

### Issue: CORS errors
**Fix**: Ensure VITE_BACKEND_URL in client/.env matches server URL

---

## 📚 Next Steps

1. **Read Documentation**
   - `README.md` - Complete guide
   - `API_DOCUMENTATION.md` - All API endpoints
   - `API_TESTING.md` - Testing examples

2. **Test APIs**
   - Use Postman or Thunder Client
   - Follow examples in API_TESTING.md

3. **Customize**
   - Add your branding
   - Modify UI components
   - Add new features

---

## 🎉 You're All Set!

Your Booking App is now running with:
- ✅ Complete CRUD operations
- ✅ User authentication
- ✅ Hotel management
- ✅ Room booking
- ✅ Payment processing
- ✅ Image uploads

---

## 📞 Need Help?

1. Check `FIXES_SUMMARY.md` for all changes made
2. Review `API_DOCUMENTATION.md` for endpoint details
3. Check console logs for detailed error messages
4. Verify all environment variables are set correctly

---

## 🔗 Useful Links

- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Clerk: https://clerk.com
- Cloudinary: https://cloudinary.com
- Stripe: https://stripe.com
- Node.js: https://nodejs.org

---

**Happy Coding! 🚀**
