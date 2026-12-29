/**
 * Chat & Negotiation Contract (Frontend)
 * 
 * Reference contract for building chat UI components.
 * This ensures frontend and backend stay aligned.
 */

/**
 * Chat Thread
 * 
 * Represents a negotiation conversation between farmer and buyer.
 */
export const ChatThreadContract = {
  id: "",
  listing_id: "",
  farmer_id: "",
  buyer_id: "",
  status: "OPEN", // OPEN | DEAL_CLOSED | EXPIRED
  created_at: "",
  last_message_at: ""
};

/**
 * Message
 * 
 * Individual message in a chat thread.
 */
export const MessageContract = {
  id: "",
  thread_id: "",
  sender_role: "BUYER", // FARMER | BUYER
  message_type: "TEXT", // TEXT | OFFER
  content: "",
  offered_price: null, // Number (optional, ₹/quintal)
  timestamp: ""
};

/**
 * Helper to create a blank thread
 */
export const getBlankThread = () => ({ ...ChatThreadContract });

/**
 * Helper to create a blank message
 */
export const getBlankMessage = () => ({ ...MessageContract });

/**
 * UI Guidelines for Chat:
 * 
 * - Show farmer name and listing details at top
 * - Highlight OFFER messages differently from TEXT
 * - Display offered_price prominently in ₹/quintal
 * - Show thread status badge (OPEN in green, DEAL_CLOSED in blue)
 * - Sort messages by timestamp (oldest first)
 * - Allow farmers to mark thread as DEAL_CLOSED
 */
