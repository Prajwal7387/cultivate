import express from 'express';
import mongoose from 'mongoose';
import chatData from '../data/chat.mock.js';
import mockListings from '../data/listings.mock.js';
import ChatThread from '../models/ChatThread.js';
import ChatMessage from '../models/ChatMessage.js';

const router = express.Router();

// In-memory fallback stores for when MongoDB is offline
const mockThreadsStore = new Map([[chatData.thread.id, { ...chatData.thread, listing_title: 'Premium Wheat', listing_price: 2400, listing_quantity: 500, listing_unit: 'kg' }]]);
const mockMessagesStore = new Map([[chatData.thread.id, chatData.messages.map(m => ({ ...m, offer_status: m.message_type === 'OFFER' ? 'PENDING' : undefined }))]]);

const isDbConnected = () => mongoose.connection.readyState === 1;

async function findThreadById(threadId) {
  if (isDbConnected()) {
    if (mongoose.Types.ObjectId.isValid(threadId)) {
      const dbThread = await ChatThread.findById(threadId);
      if (dbThread) return { thread: dbThread, source: 'db' };
    }
    const listingThread = await ChatThread.findOne({ listing_id: threadId });
    if (listingThread) return { thread: listingThread, source: 'db' };
  }
  const mockThread = mockThreadsStore.get(threadId);
  if (mockThread) return { thread: mockThread, source: 'mock' };
  return { thread: null, source: null };
}

/**
 * @route   GET /api/chat/threads
 * @desc    List all active negotiation threads
 */
router.get('/threads', async (req, res) => {
  try {
    let dbThreads = [];
    if (isDbConnected()) {
      dbThreads = await ChatThread.find().sort({ last_message_at: -1, updatedAt: -1 }).limit(50);
    }

    const dbList = dbThreads.map(t => t.toJSON());
    const dbListingIds = new Set(dbList.map(t => t.listing_id));

    const mockList = Array.from(mockThreadsStore.values()).filter(t => !dbListingIds.has(t.listing_id));

    // Attach latest message preview
    const allThreads = [...dbList, ...mockList];
    const enriched = await Promise.all(allThreads.map(async (t) => {
      const tid = t.id || t._id?.toString();
      let lastMsg = null;
      if (isDbConnected() && mongoose.Types.ObjectId.isValid(tid)) {
        lastMsg = await ChatMessage.findOne({ thread_id: tid }).sort({ timestamp: -1 });
      } else {
        const list = mockMessagesStore.get(tid) || [];
        lastMsg = list[list.length - 1] || null;
      }
      return {
        ...t,
        id: tid,
        last_message: lastMsg ? (lastMsg.toJSON ? lastMsg.toJSON() : lastMsg) : null
      };
    }));

    res.status(200).json({ success: true, data: enriched });
  } catch (error) {
    console.error('Error listing chat threads:', error);
    res.status(200).json({ success: true, data: Array.from(mockThreadsStore.values()) });
  }
});

/**
 * @route   POST /api/chat/thread
 * @desc    Find or create a chat thread for a negotiation
 */
router.post('/thread', async (req, res) => {
  const { listing_id, farmer_id, buyer_id, listing_title, listing_price, listing_quantity, listing_unit } = req.body;

  try {
    if (!listing_id || !farmer_id || !buyer_id) {
      return res.status(400).json({ success: false, error: 'Missing required fields: listing_id, farmer_id, buyer_id' });
    }

    const mockMeta = mockListings.find(l => l.id === listing_id);
    const meta = {
      listing_title: listing_title || mockMeta?.crop_name || 'Produce Listing',
      listing_price: listing_price ?? mockMeta?.expected_price ?? 0,
      listing_quantity: listing_quantity ?? mockMeta?.quantity ?? 0,
      listing_unit: listing_unit || mockMeta?.unit || 'quintal'
    };

    if (isDbConnected()) {
      let thread = await ChatThread.findOne({ listing_id, farmer_id, buyer_id }).sort({ updatedAt: -1 });

      if (!thread) {
        thread = await ChatThread.create({
          listing_id,
          farmer_id,
          buyer_id,
          ...meta,
          status: 'OPEN',
          last_message_at: new Date()
        });

        // Seed demo conversation for default mock listing lst-001 on first visit
        if (listing_id === chatData.thread.listing_id) {
          const seeded = chatData.messages.map(m => ({
            thread_id: thread.id,
            sender_role: m.sender_role,
            message_type: m.message_type,
            content: m.content,
            offered_price: m.offered_price,
            offer_status: m.message_type === 'OFFER' ? 'PENDING' : undefined,
            timestamp: new Date(m.timestamp)
          }));
          await ChatMessage.insertMany(seeded);
        }
      }

      return res.status(200).json({ success: true, data: thread });
    }

    // Offline fallback
    for (const existing of mockThreadsStore.values()) {
      if (existing.listing_id === listing_id && existing.farmer_id === farmer_id && existing.buyer_id === buyer_id) {
        return res.status(200).json({ success: true, data: existing });
      }
    }

    const newThread = {
      id: `thread-${Date.now()}`,
      listing_id,
      farmer_id,
      buyer_id,
      ...meta,
      status: 'OPEN',
      agreed_price: null,
      created_at: new Date().toISOString(),
      last_message_at: new Date().toISOString()
    };
    mockThreadsStore.set(newThread.id, newThread);
    mockMessagesStore.set(newThread.id, []);
    res.status(201).json({ success: true, data: newThread });
  } catch (error) {
    console.error('Chat thread error:', error.message);
    res.status(500).json({ success: false, error: 'Failed to find or create chat thread' });
  }
});

/**
 * @route   GET /api/chat/thread/:listingId
 * @desc    Get chat thread metadata for a specific listing
 */
router.get('/thread/:listingId', async (req, res) => {
  const { listingId } = req.params;

  try {
    if (isDbConnected()) {
      const thread = await ChatThread.findOne({ listing_id: listingId }).sort({ updatedAt: -1 });
      if (thread) {
        return res.status(200).json({ success: true, data: thread });
      }
    }

    for (const mockThread of mockThreadsStore.values()) {
      if (mockThread.listing_id === listingId) {
        return res.status(200).json({ success: true, data: mockThread });
      }
    }

    res.status(404).json({
      success: false,
      error: `No chat thread found for listing '${listingId}'`
    });
  } catch (error) {
    console.error('Error fetching thread:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch chat thread' });
  }
});

/**
 * @route   GET /api/chat/messages/:threadId
 * @desc    Get all messages in a chat thread, sorted oldest → newest
 */
router.get('/messages/:threadId', async (req, res) => {
  const { threadId } = req.params;

  try {
    if (isDbConnected()) {
      const dbMessages = await ChatMessage.find({ thread_id: threadId }).sort({ timestamp: 1 });
      if (dbMessages.length > 0 || mongoose.Types.ObjectId.isValid(threadId)) {
        return res.status(200).json({ success: true, data: dbMessages });
      }
    }

    const mockMsgs = (mockMessagesStore.get(threadId) || [])
      .slice()
      .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    res.status(200).json({ success: true, data: mockMsgs });
  } catch (error) {
    console.error('Messages fetch error:', error.message);
    res.status(500).json({ success: false, error: 'Failed to fetch messages' });
  }
});

/**
 * @route   POST /api/chat/messages
 * @desc    Create a new message or price offer in a chat thread
 */
router.post('/messages', async (req, res) => {
  const { thread_id, sender_role, message_type, content, offered_price } = req.body;

  try {
    if (!thread_id || !sender_role || !message_type) {
      return res.status(400).json({ success: false, error: 'Missing required fields: thread_id, sender_role, message_type' });
    }

    if (!['FARMER', 'BUYER'].includes(sender_role)) {
      return res.status(400).json({ success: false, error: 'Invalid sender_role. Must be FARMER or BUYER' });
    }

    if (!['TEXT', 'OFFER'].includes(message_type)) {
      return res.status(400).json({ success: false, error: 'Invalid message_type. Must be TEXT or OFFER' });
    }

    if (message_type === 'TEXT' && (!content || !content.trim())) {
      return res.status(400).json({ success: false, error: 'Content is required for TEXT messages' });
    }

    if (message_type === 'OFFER' && (!offered_price || Number(offered_price) <= 0)) {
      return res.status(400).json({ success: false, error: 'Valid offered_price is required for OFFER messages' });
    }

    const { thread, source } = await findThreadById(thread_id);
    if (!thread) {
      return res.status(404).json({ success: false, error: `Chat thread with ID '${thread_id}' not found` });
    }

    if (source === 'db' && isDbConnected()) {
      const now = new Date();
      const newMessage = await ChatMessage.create({
        thread_id: thread.id,
        sender_role,
        message_type,
        content: content?.trim() || `Offered ₹${offered_price}`,
        offered_price: message_type === 'OFFER' ? Number(offered_price) : undefined,
        offer_status: message_type === 'OFFER' ? 'PENDING' : undefined,
        timestamp: now
      });

      thread.last_message_at = now;
      await thread.save();

      return res.status(201).json({ success: true, data: newMessage });
    }

    // Mock fallback
    const mockMessage = {
      id: `mock-msg-${Date.now()}`,
      thread_id,
      sender_role,
      message_type,
      content: content?.trim() || `Offered ₹${offered_price}`,
      offered_price: message_type === 'OFFER' ? Number(offered_price) : undefined,
      offer_status: message_type === 'OFFER' ? 'PENDING' : undefined,
      timestamp: new Date().toISOString()
    };
    const existing = mockMessagesStore.get(thread_id) || [];
    existing.push(mockMessage);
    mockMessagesStore.set(thread_id, existing);
    thread.last_message_at = mockMessage.timestamp;
    res.status(201).json({ success: true, data: mockMessage });
  } catch (error) {
    console.error('POST /messages error:', error);
    res.status(500).json({ success: false, error: 'Failed to create message' });
  }
});

/**
 * @route   PATCH /api/chat/messages/:messageId/respond
 * @desc    Accept or reject a price offer message
 */
router.patch('/messages/:messageId/respond', async (req, res) => {
  const { messageId } = req.params;
  const { action } = req.body; // 'ACCEPTED' or 'REJECTED'

  if (!['ACCEPTED', 'REJECTED'].includes(action)) {
    return res.status(400).json({ success: false, error: "Action must be 'ACCEPTED' or 'REJECTED'" });
  }

  try {
    if (isDbConnected() && mongoose.Types.ObjectId.isValid(messageId)) {
      const msg = await ChatMessage.findById(messageId);
      if (!msg) return res.status(404).json({ success: false, error: 'Message not found' });
      if (msg.message_type !== 'OFFER') {
        return res.status(400).json({ success: false, error: 'Only OFFER messages can be accepted or rejected' });
      }

      msg.offer_status = action;
      await msg.save();

      let updatedThread = null;
      if (action === 'ACCEPTED' && mongoose.Types.ObjectId.isValid(msg.thread_id)) {
        updatedThread = await ChatThread.findByIdAndUpdate(
          msg.thread_id,
          { status: 'DEAL_CLOSED', agreed_price: msg.offered_price, last_message_at: new Date() },
          { new: true }
        );
      }

      return res.status(200).json({ success: true, data: { message: msg, thread: updatedThread } });
    }

    // Mock fallback
    for (const [tid, msgs] of mockMessagesStore.entries()) {
      const found = msgs.find(m => m.id === messageId);
      if (found) {
        found.offer_status = action;
        const thread = mockThreadsStore.get(tid);
        if (action === 'ACCEPTED' && thread) {
          thread.status = 'DEAL_CLOSED';
          thread.agreed_price = found.offered_price;
        }
        return res.status(200).json({ success: true, data: { message: found, thread } });
      }
    }

    res.status(404).json({ success: false, error: 'Offer message not found' });
  } catch (error) {
    console.error('Offer respond error:', error);
    res.status(500).json({ success: false, error: 'Failed to update offer status' });
  }
});

export default router;
