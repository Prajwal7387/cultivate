import mongoose from 'mongoose';

/**
 * ChatThread Schema
 * 
 * Represents an ongoing negotiation session between a farmer and a buyer
 * regarding a specific produce listing.
 */
const chatThreadSchema = new mongoose.Schema({
    listing_id: {
        type: String,
        required: true,
        index: true
    },
    listing_title: {
        type: String,
        trim: true
    },
    listing_price: {
        type: Number
    },
    listing_quantity: {
        type: Number
    },
    listing_unit: {
        type: String,
        default: 'quintal'
    },
    farmer_id: {
        type: String,
        required: true,
        index: true
    },
    buyer_id: {
        type: String,
        required: true,
        index: true
    },
    status: {
        type: String,
        enum: ['OPEN', 'DEAL_CLOSED', 'EXPIRED'],
        default: 'OPEN',
        index: true
    },
    agreed_price: {
        type: Number,
        default: null
    },
    last_message_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true, // Manages createdAt and updatedAt
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

/**
 * Virtual ID Mapping
 * Maps MongoDB's internal _id to a virtual 'id' field for frontend compatibility.
 */
chatThreadSchema.virtual('id').get(function () {
    return this._id.toHexString();
});

const ChatThread = mongoose.model('ChatThread', chatThreadSchema);

export default ChatThread;
