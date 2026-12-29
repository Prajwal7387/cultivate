import axios from 'axios';
import mongoose from 'mongoose';
import EscrowOrder from '../models/EscrowOrder.js';

/**
 * Escrow Service
 *
 * Handles Razorpay API interactions and full escrow lifecycle:
 * payment_pending → funds_held → delivered → released
 * Includes MongoDB offline fallback for demo/testing without database.
 */
class EscrowService {
    constructor() {
        this.razorpayKeyId = process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder';
        this.razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET || 'secret_placeholder';
        this.authHeader = `Basic ${Buffer.from(`${this.razorpayKeyId}:${this.razorpayKeySecret}`).toString('base64')}`;

        // In-memory store for offline mode
        this.mockOrders = new Map();
    }

    isDbConnected() {
        return mongoose.connection.readyState === 1;
    }

    /**
     * 1. Create Escrow Order (Buyer Checkout)
     */
    async createOrder({ buyerId, farmerId, cropId, amount }) {
        try {
            let rzpOrder;

            if (this.razorpayKeyId.includes('placeholder')) {
                console.log('[Escrow] Sandbox Mode: Simulating Razorpay Order Creation');
                rzpOrder = { id: `order_${Math.random().toString(36).substring(2, 10)}`, amount: Math.round(amount * 100) };
            } else {
                const response = await axios.post('https://api.razorpay.com/v1/orders', {
                    amount: Math.round(amount * 100),
                    currency: 'INR',
                    receipt: `escrow_${Date.now()}`
                }, {
                    headers: { 'Authorization': this.authHeader }
                });
                rzpOrder = response.data;
            }

            const escrowId = `ESC-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
            let escrowOrder;

            if (this.isDbConnected()) {
                escrowOrder = await EscrowOrder.create({
                    escrowId,
                    orderId: rzpOrder.id,
                    buyerId: String(buyerId),
                    farmerId: String(farmerId),
                    cropId: String(cropId),
                    amount: Number(amount),
                    status: 'payment_pending'
                });
            } else {
                console.warn('[Escrow] MongoDB offline. Creating mock escrow order.');
                escrowOrder = {
                    escrowId,
                    escrow_id: escrowId,
                    orderId: rzpOrder.id,
                    buyerId: String(buyerId),
                    farmerId: String(farmerId),
                    cropId: String(cropId),
                    amount: Number(amount),
                    currency: 'INR',
                    status: 'payment_pending',
                    createdAt: new Date(),
                    _id: `mock_${Date.now()}`
                };
                this.mockOrders.set(escrowId, escrowOrder);
            }

            return escrowOrder;
        } catch (error) {
            const errMsg = error.response?.data || error.message;
            console.error('[EscrowService] Create Order Error:', errMsg);
            throw new Error(`Failed to create escrow order: ${typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg)}`);
        }
    }

    /**
     * 2. Capture Payment Success (Funds Held)
     */
    async handlePaymentSuccess(orderId, paymentId, signature) {
        try {
            let order;

            if (this.isDbConnected()) {
                order = await EscrowOrder.findOneAndUpdate(
                    { orderId },
                    {
                        status: 'funds_held',
                        razorpay_payment_id: paymentId,
                        razorpay_signature: signature
                    },
                    { new: true }
                );
                if (!order) throw new Error('Order not found.');
            } else {
                console.warn('[Escrow] MongoDB offline. Updating mock order.');
                for (const mockOrder of this.mockOrders.values()) {
                    if (mockOrder.orderId === orderId) {
                        mockOrder.status = 'funds_held';
                        mockOrder.razorpay_payment_id = paymentId;
                        mockOrder.razorpay_signature = signature;
                        order = mockOrder;
                        break;
                    }
                }
                if (!order) throw new Error('Order not found in mock store.');
            }

            console.log(`[Escrow] Funds held for Order ${orderId}.`);
            return order;
        } catch (error) {
            console.error('[EscrowService] Payment Success Error:', error.message);
            throw error;
        }
    }

    /**
     * 3. Farmer Marks Produce as Delivered
     */
    async markDelivered(escrowId) {
        try {
            let order;

            if (this.isDbConnected()) {
                order = await EscrowOrder.findOne({ escrowId, status: 'funds_held' });
                if (!order) throw new Error('Escrow order not found or not in funds_held state.');

                order.status = 'delivered';
                order.deliveredAt = new Date();
                await order.save();
            } else {
                order = this.mockOrders.get(escrowId);
                if (!order || order.status !== 'funds_held') {
                    throw new Error('Escrow order not found or not in funds_held state.');
                }
                order.status = 'delivered';
                order.deliveredAt = new Date();
            }

            console.log(`[Escrow] Order ${escrowId} marked as delivered.`);
            return order;
        } catch (error) {
            console.error('[EscrowService] Mark Delivered Error:', error.message);
            throw error;
        }
    }

    /**
     * 4. Trigger Farmer Payout (Buyer Confirms Delivery & Releases Funds)
     */
    async releaseFunds(escrowId) {
        try {
            let order;
            const payoutResponse = { id: `pout_${Math.random().toString(36).substring(2, 10)}`, status: 'processed' };

            if (this.isDbConnected()) {
                order = await EscrowOrder.findOne({ escrowId, status: { $in: ['funds_held', 'delivered'] } });
                if (!order) throw new Error('Valid order not found for payout.');

                order.status = 'released';
                order.payout_id = payoutResponse.id;
                order.payoutReleasedAt = new Date();
                await order.save();
            } else {
                order = this.mockOrders.get(escrowId);
                if (!order || !['funds_held', 'delivered'].includes(order.status)) {
                    throw new Error('Valid order not found for payout.');
                }
                order.status = 'released';
                order.payout_id = payoutResponse.id;
                order.payoutReleasedAt = new Date();
            }

            console.log(`[Escrow] Payout released for Farmer ${order.farmerId}, amount ₹${order.amount}`);
            return order;
        } catch (error) {
            console.error('[EscrowService] Release Funds Error:', error.message);
            throw error;
        }
    }

    /**
     * 5. Lookup latest escrow order for a listing
     */
    async getOrderByListing(listingId) {
        if (this.isDbConnected()) {
            return await EscrowOrder.findOne({ cropId: String(listingId) }).sort({ createdAt: -1 });
        }

        const matches = Array.from(this.mockOrders.values())
            .filter(o => o.cropId === String(listingId))
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        return matches[0] || null;
    }

    /**
     * 6. Auto-Release Logic (Fallback for stale orders)
     */
    async autoReleaseStaleOrders() {
        try {
            const threshold = new Date(Date.now() - 48 * 60 * 60 * 1000);
            let staleOrders = [];

            if (this.isDbConnected()) {
                staleOrders = await EscrowOrder.find({
                    status: { $in: ['funds_held', 'delivered'] },
                    createdAt: { $lte: threshold }
                });
            } else {
                for (const order of this.mockOrders.values()) {
                    if (['funds_held', 'delivered'].includes(order.status) && order.createdAt <= threshold) {
                        staleOrders.push(order);
                    }
                }
            }

            console.log(`[Escrow] Auto-release checking. Found ${staleOrders.length} stale orders.`);

            for (const order of staleOrders) {
                await this.releaseFunds(order.escrowId);
                console.log(`[Escrow] Auto-released order: ${order.escrowId}`);
            }

            return { count: staleOrders.length };
        } catch (error) {
            console.error('[EscrowService] Auto-release Error:', error.message);
            return { count: 0, error: error.message };
        }
    }
}

export default new EscrowService();
