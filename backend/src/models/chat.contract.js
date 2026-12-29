/**
 * Chat & Negotiation Contract (Backend)
 * 
 * Defines data structures for transactional chat between farmers and buyers.
 * Chat is:
 * - One-to-one only
 * - Always linked to a grain listing
 * - Focused on price negotiation
 */

/**
 * Chat Thread
 * 
 * Represents an ongoing negotiation between one farmer and one buyer
 * about a specific grain listing.
 */
const ChatThreadContract = {
  id: "string", // Unique thread identifier
  listing_id: "string", // Reference to the grain listing
  farmer_id: "string", // User ID of the farmer (seller)
  buyer_id: "string", // User ID of the buyer
  
  /**
   * Thread Status:
   * - OPEN: Active negotiation
   * - DEAL_CLOSED: Agreement reached
   * - EXPIRED: Listing no longer available
   */
  status: "OPEN | DEAL_CLOSED | EXPIRED",
  
  created_at: "ISO8601 string", // When negotiation started
  last_message_at: "ISO8601 string" // Last activity timestamp
};

/**
 * Message
 * 
 * Individual message within a chat thread.
 * Can be plain text or a price offer.
 */
const MessageContract = {
  id: "string", // Unique message identifier
  thread_id: "string", // Parent thread reference
  
  /**
   * Sender Role:
   * - FARMER: The seller
   * - BUYER: The interested buyer
   */
  sender_role: "FARMER | BUYER",
  
  /**
   * Message Type:
   * - TEXT: Regular message ("Is this still available?")
   * - OFFER: Price negotiation with offered_price field
   */
  message_type: "TEXT | OFFER",
  
  content: "string", // Message text
  
  /**
   * Optional: Price offer in ₹ per quintal
   * Only present when message_type is OFFER
   */
  offered_price: "number (optional)",
  
  timestamp: "ISO8601 string" // When message was sent
};

/**
 * Design Rationale:
 * 
 * - One-to-one only: Simplifies grain trade negotiations
 * - Listing-centric: Every chat is about a specific grain deal
 * - Status tracking: Helps farmers manage multiple negotiations
 * - Offer tracking: Makes price negotiation transparent
 * - Simple roles: Only FARMER and BUYER (no admin/moderator)
 */

export default {
  ChatThreadContract,
  MessageContract
};
