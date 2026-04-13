import express from 'express';
import {protect}  from '../middleware/authMiddleware.js';
import { checkAvailabilityAPI, createBooking, getHotelBookings, getUserBookings, stripePayment, updateBooking, cancelBooking } from '../controllers/bookingController.js';

const bookingRouter = express.Router();

bookingRouter.post('/check-availability', checkAvailabilityAPI);
bookingRouter.post("/book", protect, createBooking);
bookingRouter.get('/user', protect, getUserBookings);
bookingRouter.get('/hotel', protect, getHotelBookings);
bookingRouter.get('/owner/rooms', protect, getHotelBookings);
bookingRouter.post('/stripe_payment', protect, stripePayment);
bookingRouter.put('/:id', protect, updateBooking);
bookingRouter.delete('/:id', protect, cancelBooking);

export default bookingRouter;

