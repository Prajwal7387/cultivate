import mongoose from 'mongoose';

/**
 * ChatMessage Schema
 * 
 * Individual message or offer sent within a specific chat thread.
 */
const chatMessageSchema = new mongoose.Schema({
    thread_id: {
        type: String,
        required: true,
        index: true
    },
    sender_role: {
        type: String,
        enum: ['FARMER', 'BUYER'],
        required: true
    },
    message_type: {
        type: String,
        enum: ['TEXT', 'OFFER'],
        required: true
    },
    content: {
        type: String,
        required: function () { return this.message_type === 'TEXT'; },
        trim: true
    },
    offered_price: {
        type: Number,
        required: function () { return this.message_type === 'OFFER'; },
        min: [0, 'Offered price cannot be negative']
    },
    offer_status: {
        type: String,
        enum: ['PENDING', 'ACCEPTED', 'REJECTED'],
        default: 'PENDING'
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    }
}, {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

/**
 * Virtual ID Mapping
 * Maps MongoDB's internal _id to a virtual 'id' field for frontend compatibility.
 */
chatMessageSchema.virtual('id').get(function () {
    return this._id.toHexString();
});

const ChatMessage = mongoose.model('ChatMessage', chatMessageSchema);

export default ChatMessage;
