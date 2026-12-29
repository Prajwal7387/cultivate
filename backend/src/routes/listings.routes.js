import express from 'express';
import mongoose from 'mongoose';
import mockListings from '../data/listings.mock.js';
import Listing from '../models/Listing.js';

const router = express.Router();

/**
 * Transform MongoDB listing document to match frontend contract
 * Converts camelCase MongoDB fields to snake_case for frontend compatibility
 */
function transformListing(listing) {
  const obj = listing.toObject ? listing.toObject({ virtuals: true }) : listing;
  return {
    ...obj,
    created_at: obj.createdAt || obj.created_at,
    updated_at: obj.updatedAt || obj.updated_at
  };
}

/**
 * @route   GET /api/listings
 * @desc    Get all produce listings (Mock Data)
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    let mongoListings = [];

    // Only attempt DB fetch if connected (readyState 1)
    if (mongoose.connection.readyState === 1) {
      const rawListings = await Listing.find({ status: 'active' }).sort({ createdAt: -1 });
      mongoListings = rawListings.map(transformListing);
    }

    // Merge MongoDB listings with legacy mock listings for a complete demo experience
    const allListings = [...mongoListings, ...mockListings];
    res.status(200).json({ success: true, data: allListings });
  } catch (error) {
    console.warn('DB Error fetching listings, falling back to mock:', error.message);
    res.status(200).json({ success: true, data: mockListings });
  }
});

/**
 * @route   GET /api/listings/:id
 * @desc    Get one produce listing from MongoDB or Mock Data
 * @access  Public
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Explicitly check for Mock ID format first (Performance & Safety)
    if (id.startsWith('lst-') || id.startsWith('mock-')) {
      const mock = mockListings.find(l => l.id === id);
      if (mock) return res.status(200).json({ success: true, data: mock });
      // If not found in mock but has mock prefix, return 404 immediately
      return res.status(404).json({ success: false, error: "Listing not found" });
    }

    // 2. Try MongoDB if connected
    if (mongoose.connection.readyState === 1) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        const listing = await Listing.findById(id);
        if (listing) return res.status(200).json({ success: true, data: transformListing(listing) });
      }
    }

    // 3. Last resort fallback (for hybrid IDs or legacy data)
    const fallbackMock = mockListings.find(l => l.id === id);
    if (fallbackMock) return res.status(200).json({ success: true, data: fallbackMock });

    return res.status(404).json({ success: false, error: "Listing not found" });

  } catch (err) {
    console.error(`Error fetching listing ${req.params.id}:`, err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});

/**
 * @route   POST /api/listings
 * @desc    Create new listing in MongoDB
 * @access  Public (TEMPORARY: Needs Authentication)
 */
router.post('/', async (req, res) => {
  try {
    let {
      crop_name,
      category,
      variety,
      quantity,
      unit,
      grade,
      moisture_percentage,
      description,
      expected_price,
      location,
      images
    } = req.body;

    // Basic validation
    if (!crop_name || !quantity || !unit || !expected_price || !location) {
      return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    // Auto-assign images using existing local assets or verified crop URLs
    if (!images || images.length === 0) {
      const lowerCrop = crop_name.toLowerCase();
      if (lowerCrop.includes("wheat")) {
        images = ["https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=600"];
      } else if (lowerCrop.includes("rice") || lowerCrop.includes("paddy")) {
        images = ["https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600"];
      } else if (lowerCrop.includes("maize") || lowerCrop.includes("corn")) {
        images = ["https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=600"];
      } else if (lowerCrop.includes("soy")) {
        images = ["/images/soybean.jpg"];
      } else if (lowerCrop.includes("chana") || lowerCrop.includes("chickpea")) {
        images = ["/images/chana.png"];
      } else {
        images = []; // Frontend renders clean emoji/gradient fallback
      }
    }

    // TEMPORARY: Hardcoded farmer ID until real auth is implemented
    const farmer_id = "000000000000000000000001";

    // 3. Persistent Create (only if DB is connected)
    if (mongoose.connection.readyState === 1) {
      const newListing = await Listing.create({
        farmer_id,
        crop_name,
        category: category || "Grains",
        variety,
        quantity,
        unit,
        grade,
        moisture_percentage,
        description,
        expected_price,
        currency: "INR",
        negotiable: true,
        location,
        images,
        certification_tags: [],
        status: "active"
      });
      return res.status(201).json({ success: true, data: transformListing(newListing) });
    }

    // 4. Mock Success for Demo (Fallback)
    const mockCreated = {
      id: `mock-lst-${Date.now()}`,
      farmer_id,
      crop_name,
      category: category || "Grains",
      variety,
      quantity,
      unit,
      grade,
      moisture_percentage,
      description,
      expected_price,
      location,
      images,
      status: "active",
      created_at: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    console.log("⚠️ DB Offline: Returning mock listing success with auto-image");
    return res.status(201).json({ success: true, data: mockCreated });

  } catch (err) {
    console.error("Error creating listing:", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
});

export default router;
