import mongoose from 'mongoose';

/**
 * EscrowOrder Schema
 * 
 * Tracks the lifecycle of a secure transaction between a buyer and a farmer.
 * Integrates with Razorpay Orders and Payouts.
 */
const escrowOrderSchema = new mongoose.Schema({
    // Unique ID for internal tracking (separate from Razorpay order ID)
    escrowId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },

    // Razorpay Order ID from their Orders API
    orderId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },

    // Identity (supports both MongoDB ObjectId strings and demo/mock IDs)
    buyerId: {
        type: String,
        required: true,
        index: true
    },
    farmerId: {
        type: String,
        required: true,
        index: true
    },
    cropId: {
        type: String,
        required: true,
        index: true
    },

    // Financials
    amount: {
        type: Number,
        required: true,
        min: 0
    },
    currency: {
        type: String,
        default: 'INR'
    },

    // Status Lifecycle
    // payment_pending: Order created, waiting for payment
    // funds_held: Payment successful, held by platform
    // delivered: Farmer marked produce as delivered
    // released: Delivery confirmed, payout sent to farmer
    // cancelled: Order aborted or refunded
    status: {
        type: String,
        required: true,
        enum: ['payment_pending', 'funds_held', 'delivered', 'released', 'cancelled'],
        default: 'payment_pending',
        index: true
    },

    // Timestamps
    deliveredAt: {
        type: Date
    },
    payoutReleasedAt: {
        type: Date
    },

    // Metadata for auditing
    razorpay_payment_id: { type: String },
    razorpay_signature: { type: String },
    payout_id: { type: String }

}, {
    timestamps: true, // handles createdAt and updatedAt
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

escrowOrderSchema.virtual('escrow_id').get(function () {
    return this.escrowId;
});

const EscrowOrder = mongoose.model('EscrowOrder', escrowOrderSchema);

export default EscrowOrder;
