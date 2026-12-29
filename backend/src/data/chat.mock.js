/**
 * Mock Chat & Negotiation Data
 * 
 * This file contains a sample negotiation thread between a buyer and farmer
 * about a Wheat listing priced at ₹2450/quintal.
 * 
 * Negotiation Flow:
 * 1. Buyer inquires about availability
 * 2. Farmer confirms availability
 * 3. Buyer makes initial offer (₹2350)
 * 4. Farmer counters (₹2400)
 * 5. Buyer asks about delivery
 * 6. Farmer responds
 * 7. Buyer accepts counter-offer
 */

// Chat Thread (One farmer ↔ One buyer about one listing)
export const mockThread = {
  id: "thread-001",
  listing_id: "lst-001", // Premium Wheat listing
  farmer_id: "frm-101",
  buyer_id: "byr-501",
  status: "OPEN",
  created_at: "2024-03-24T10:00:00Z",
  last_message_at: "2024-03-24T15:30:00Z"
};

// Messages in the thread (sorted by timestamp)
export const mockMessages = [
  {
    id: "msg-001",
    thread_id: "thread-001",
    sender_role: "BUYER",
    message_type: "TEXT",
    content: "Hello, is this Premium Wheat (500kg) still available?",
    timestamp: "2024-03-24T10:05:00Z"
  },
  {
    id: "msg-002",
    thread_id: "thread-001",
    sender_role: "FARMER",
    message_type: "TEXT",
    content: "Yes, it's available. Freshly harvested last week.",
    timestamp: "2024-03-24T10:12:00Z"
  },
  {
    id: "msg-003",
    thread_id: "thread-001",
    sender_role: "BUYER",
    message_type: "OFFER",
    content: "Can you do ₹2,350 per quintal for the full 500kg?",
    offered_price: 2350,
    timestamp: "2024-03-24T11:30:00Z"
  },
  {
    id: "msg-004",
    thread_id: "thread-001",
    sender_role: "FARMER",
    message_type: "TEXT",
    content: "₹2,350 is too low. This is Grade A quality.",
    timestamp: "2024-03-24T12:00:00Z"
  },
  {
    id: "msg-005",
    thread_id: "thread-001",
    sender_role: "FARMER",
    message_type: "OFFER",
    content: "I can do ₹2,400 per quintal. That's my best price.",
    offered_price: 2400,
    timestamp: "2024-03-24T12:05:00Z"
  },
  {
    id: "msg-006",
    thread_id: "thread-001",
    sender_role: "BUYER",
    message_type: "TEXT",
    content: "Can you deliver to Pune market?",
    timestamp: "2024-03-24T14:00:00Z"
  },
  {
    id: "msg-007",
    thread_id: "thread-001",
    sender_role: "FARMER",
    message_type: "TEXT",
    content: "Yes, I can arrange delivery to Pune. Transportation will be ₹500 extra.",
    timestamp: "2024-03-24T14:30:00Z"
  },
  {
    id: "msg-008",
    thread_id: "thread-001",
    sender_role: "BUYER",
    message_type: "TEXT",
    content: "Okay, ₹2,400/quintal works for me. I'll take the full 500kg with delivery to Pune.",
    timestamp: "2024-03-24T15:30:00Z"
  }
];

// Export for API routes
export default {
  thread: mockThread,
  messages: mockMessages
};
