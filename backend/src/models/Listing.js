import mongoose from 'mongoose';

/**
 * Listing Schema
 * 
 * Mongoose schema for produce listings in the Cultiv8 platform.
 * Supports grains, pulses, and oilseeds with detailed quality and location data.
 */
const listingSchema = new mongoose.Schema({
    // Identity & Ownership
    farmer_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        index: true
        // ref: 'User' // To be added when User model is implemented
    },

    // Produce Information
    crop_name: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Grains', 'Oilseeds', 'Pulses'],
        index: true
    },
    variety: {
        type: String,
        trim: true
    },

    // Quantity & Units
    quantity: {
        type: Number,
        required: true,
        min: [0, 'Quantity cannot be negative']
    },
    unit: {
        type: String,
        required: true,
        enum: ['kg', 'quintal', 'ton']
    },

    // Quality & Specifications
    grade: {
        type: String,
        trim: true
    },
    moisture_percentage: {
        type: Number,
        min: [0, 'Moisture percentage cannot be negative'],
        max: [100, 'Moisture percentage cannot exceed 100']
    },
    description: {
        type: String,
        trim: true
    },

    // Pricing
    expected_price: {
        type: Number,
        required: true,
        min: [0, 'Price cannot be negative']
    },
    currency: {
        type: String,
        default: 'INR'
    },
    negotiable: {
        type: Boolean,
        default: true
    },

    // Location Details
    location: {
        village: { type: String },
        district: { type: String, required: true, index: true },
        state: { type: String, required: true, index: true },
        pincode: { type: String }
    },

    // Media & Attachments
    images: [{
        type: String
    }],

    // Trust & Compliance
    certification_tags: [{
        type: String
    }],

    // Lifecycle Status
    status: {
        type: String,
        required: true,
        enum: ['active', 'sold', 'pending', 'archived'],
        default: 'active',
        index: true
    }
}, {
    timestamps: true, // Automatically manage createdAt and updatedAt
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

/**
 * Virtual ID Mapping
 * Maps MongoDB's internal _id to a virtual 'id' field for frontend compatibility.
 */
listingSchema.virtual('id').get(function () {
    return this._id.toHexString();
});

const Listing = mongoose.model('Listing', listingSchema);

export default Listing;
