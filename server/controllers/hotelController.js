import Hotel from "../models/Hotel.js";
import User from "../models/User.js";

export const registerHotel = async (req, res) => {
  try {
    const { name, address, contact, city } = req.body;
    const owner = req.user.cler_id;

    const existingHotel = await Hotel.findOne({ owner });
    if (existingHotel) {
      return res.json({ success: false, message: "Hotel already registered" });
    }

    await Hotel.create({ name, address, contact, city, owner });
    await User.findOneAndUpdate({ cler_id: owner }, { role: "hotelOwner" });

    res.json({ success: true, message: "Hotel registered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to register hotel" });
  }
};

export const getHotels = async (req, res) => {
  try {
    const { city } = req.query;
    const filter = city ? { city } : {};
    const hotels = await Hotel.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, hotels });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to fetch hotels" });
  }
};

export const getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ success: false, message: "Hotel not found" });
    }
    res.json({ success: true, hotel });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to fetch hotel" });
  }
};

export const updateHotel = async (req, res) => {
  try {
    const { name, address, contact, city } = req.body;
    const hotel = await Hotel.findById(req.params.id);
    
    if (!hotel) {
      return res.status(404).json({ success: false, message: "Hotel not found" });
    }

    if (hotel.owner !== req.user.cler_id) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    hotel.name = name || hotel.name;
    hotel.address = address || hotel.address;
    hotel.contact = contact || hotel.contact;
    hotel.city = city || hotel.city;
    await hotel.save();

    res.json({ success: true, message: "Hotel updated successfully", hotel });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to update hotel" });
  }
};

export const deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    
    if (!hotel) {
      return res.status(404).json({ success: false, message: "Hotel not found" });
    }

    if (hotel.owner !== req.user.cler_id) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    await Hotel.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Hotel deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to delete hotel" });
  }
};

