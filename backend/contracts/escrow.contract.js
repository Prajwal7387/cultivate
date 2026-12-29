/**
 * Escrow Data Contract
 * Defines the structure for Escrow transactions in the Cultiv8 platform.
 * 
 * Escrow Flow:
 * 1. Buyer pays → Status: FUNDS_HELD (Money is secured by the platform)
 * 2. Farmer delivers produce → Status: DELIVERED (Awaiting buyer confirmation)
 * 3. Buyer confirms receipt → Status: RELEASED (Funds transferred to Farmer)
 * 4. Issues? → Status: REFUNDED (Funds returned to Buyer)
 */

const EscrowStatus = {
  INITIATED: 'INITIATED',     // Payment process started
  FUNDS_HELD: 'FUNDS_HELD',   // Buyer has paid, money held by Cultiv8
  DELIVERED: 'DELIVERED',     // Farmer has marked the produce as delivered
  RELEASED: 'RELEASED',       // Buyer has confirmed, money sent to Farmer
  REFUNDED: 'REFUNDED'        // Transaction cancelled, money returned to Buyer
};

const EscrowContract = {
  escrow_id: String,          // Unique identifier for the escrow transaction
  listing_id: String,         // Reference to the produce listing
  farmer_id: String,          // Reference to the seller (farmer)
  buyer_id: String,           // Reference to the buyer
  amount: Number,             // Total transaction amount in INR
  status: String,             // Current state (from EscrowStatus)
  created_at: Date,           // Timestamp of initiation
  updated_at: Date            // Timestamp of last update
};

export { EscrowStatus, EscrowContract };
