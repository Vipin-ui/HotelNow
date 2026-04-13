import express from "express";
import {protect} from "../middleware/authMiddleware.js";
import { registerHotel, getHotels, getHotelById, updateHotel, deleteHotel } from "../controllers/hotelController.js";

const hotelRouter = express.Router();

hotelRouter.post("/register", protect, registerHotel);
hotelRouter.get("/", getHotels);
hotelRouter.get("/:id", getHotelById);
hotelRouter.put("/:id", protect, updateHotel);
hotelRouter.delete("/:id", protect, deleteHotel);

export default hotelRouter;
