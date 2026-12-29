import express from 'express';
import mongoose from 'mongoose';
import escrowService from '../services/escrowService.js';
import EscrowOrder from '../models/EscrowOrder.js';

const router = express.Router();

/**
 * POST /api/escrow/create
 * Creates a Razorpay Order and initializes an EscrowOrder in the DB.
 */
router.post('/create', async (req, res) => {
    try {
        const { buyerId, farmerId, cropId, amount } = req.body;

        if (!buyerId || !farmerId || !cropId || !amount || Number(amount) <= 0) {
            return res.status(400).json({ success: false, error: 'Missing or invalid required fields' });
        }

        const escrowOrder = await escrowService.createOrder({ buyerId, farmerId, cropId, amount: Number(amount) });
        res.status(201).json(escrowOrder);
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * POST /api/escrow/initiate
 * Convenience endpoint (used by Chat UI) that creates order & marks sandbox funds held.
 */
router.post('/initiate', async (req, res) => {
    try {
        const listingId = req.body.listing_id || req.body.cropId;
        const farmerId = req.body.farmer_id || req.body.farmerId;
        const buyerId = req.body.buyer_id || req.body.buyerId;
        const amount = Number(req.body.amount);

        if (!listingId || !farmerId || !buyerId || !amount || amount <= 0) {
            return res.status(400).json({ success: false, error: 'Missing or invalid escrow details' });
        }

        const created = await escrowService.createOrder({ buyerId, farmerId, cropId: listingId, amount });
        const held = await escrowService.handlePaymentSuccess(
            created.orderId,
            `pay_escrow_${Date.now()}`,
            `sig_sandbox_${Math.random().toString(36).substring(2, 10)}`
        );

        res.status(201).json({ success: true, data: held });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * POST /api/escrow/payment-success
 * Updates EscrowOrder status to "funds_held" after successful payment.
 */
router.post('/payment-success', async (req, res) => {
    try {
        const { orderId, paymentId, signature } = req.body;

        if (!orderId || !paymentId || !signature) {
            return res.status(400).json({ success: false, error: 'Missing payment details' });
        }

        const updatedOrder = await escrowService.handlePaymentSuccess(orderId, paymentId, signature);
        res.status(200).json({ success: true, message: 'Funds held in escrow', order: updatedOrder });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * POST /api/escrow/deliver/:escrowId
 * Farmer marks the produce as delivered.
 */
router.post('/deliver/:escrowId', async (req, res) => {
    try {
        const updatedOrder = await escrowService.markDelivered(req.params.escrowId);
        res.status(200).json({ success: true, message: 'Marked as delivered', data: updatedOrder });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
});

/**
 * POST /api/escrow/release/:escrowId
 * Buyer confirms delivery and releases funds to farmer.
 */
router.post('/release/:escrowId', async (req, res) => {
    try {
        const releasedOrder = await escrowService.releaseFunds(req.params.escrowId);
        res.status(200).json({ success: true, message: 'Payout released to farmer', data: releasedOrder });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
});

/**
 * POST /api/escrow/confirm-delivery
 * Triggered by the buyer to release funds to the farmer.
 */
router.post('/confirm-delivery', async (req, res) => {
    try {
        const { escrowId } = req.body;
        if (!escrowId) {
            return res.status(400).json({ success: false, error: 'Escrow ID is required' });
        }

        const releasedOrder = await escrowService.releaseFunds(escrowId);
        res.status(200).json({ success: true, message: 'Payout released to farmer', order: releasedOrder });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * GET /api/escrow/listing/:listingId
 * Fetch latest escrow order associated with a listing.
 */
router.get('/listing/:listingId', async (req, res) => {
    try {
        const order = await escrowService.getOrderByListing(req.params.listingId);
        if (!order) return res.status(404).json({ success: false, error: 'No escrow order found for this listing' });
        res.status(200).json({ success: true, data: order });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * GET /api/escrow/status/:escrowId
 * Returns the current progress of an escrow transaction.
 */
router.get('/status/:escrowId', async (req, res) => {
    try {
        let order;
        if (mongoose.connection.readyState === 1) {
            order = await EscrowOrder.findOne({ escrowId: req.params.escrowId });
        } else {
            order = escrowService.mockOrders.get(req.params.escrowId);
        }

        if (!order) return res.status(404).json({ success: false, error: 'Escrow order not found' });
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * POST /api/escrow/auto-release
 * Manually trigger the stale order check.
 */
router.post('/auto-release', async (req, res) => {
    try {
        const result = await escrowService.autoReleaseStaleOrders();
        res.status(200).json({ success: true, message: 'Auto-release process completed', ...result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
