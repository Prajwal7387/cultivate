/**
 * Trust, Ratings & Quality Contract (Backend)
 * 
 * Defines transaction-based trust system for grain marketplace.
 * 
 * Why trust is deal-based:
 * - Farmers earn reputation through actual transactions, not popularity
 * - Each rating tied to a completed grain deal with verified price
 * - Prevents fake reviews (must complete purchase to rate)
 * 
 * Why tags are descriptive, not authoritative:
 * - Legal liability: Platform doesn't certify quality
 * - Farmer declarations + buyer feedback = useful signals
 * - Avoids expensive certification infrastructure
 * 
 * Why simplicity matters for farmers:
 * - Most farmers have basic education
 * - Clear badges (✓ symbols) easier than complex scores
 * - Actionable feedback helps farmers improve
 * 
 * How this reduces buyer risk:
 * - Reputation visible before negotiation starts
 * - Quality tags help assess grain condition
 * - Price history shows fairness
 */

/**
 * Farmer Rating
 * 
 * Created after a buyer completes a deal with a farmer.
 * Links rating to specific grain transaction.
 */
const FarmerRatingContract = {
  // Identity
  id: "string", // Unique rating identifier

  farmer_id: "string", // Farmer being rated
  buyer_id: "string", // Buyer providing rating
  listing_id: "string", // Reference to completed listing/deal
  
  // Rating (1 to 5 stars)
  rating: "integer", // 1 = Poor, 5 = Excellent
  
  // Optional text review
  review_text: "string (optional)", // Max 500 characters, simple language
  
  // Transaction Context
  grain: "string", // Wheat | Paddy | Maize | etc.
  deal_price: "number", // Final agreed price (₹ per quintal)
  
  // Timestamp
  created_at: "ISO8601 string" // When rating was submitted
};

/**
 * Aggregated Trust Profile
 * 
 * Computed summary of farmer's reliability.
 * Updated whenever new rating is added.
 */
const FarmerTrustProfileContract = {
  farmer_id: "string",
  
  // Aggregate Metrics
  average_rating: "number", // 1.0 to 5.0 (average of all ratings)
  total_reviews: "integer", // Count of completed deals with ratings
  
  // Earned Badges (based on transaction history)
  verified_badges: "array of strings", // e.g., ['VERIFIED_FARMER', 'ON_TIME_DELIVERY']
  
  // Quality Descriptors
  quality_tags: "array of strings" // e.g., ['FAQ_GRADE', 'CLEAN_STORAGE']
};

/**
 * Verified Badges
 * 
 * Earned automatically based on farmer behavior:
 * - VERIFIED_FARMER: Identity verified by platform
 * - ON_TIME_DELIVERY: 90%+ on-time deliveries (10+ deals)
 * - QUALITY_CONSISTENT: 4.5+ avg rating (15+ deals)
 * - RESPONSIVE: Quick message responses (< 2 hours)
 * - FAIR_PRICING: Prices within 10% of market avg
 */

/**
 * Quality Tags
 * 
 * Informational tags describing grain quality.
 * NOT legal certifications - just helpful signals.
 * 
 * Examples:
 * - FAQ_GRADE: Fair Average Quality (industry standard)
 * - ORGANIC_SELF_DECLARED: Farmer claims organic (not certified)
 * - MOISTURE_TESTED: Moisture verified before storage
 * - CLEAN_STORAGE: Pest-free storage conditions
 * - FRESH_HARVEST: Harvested within last 30 days
 * - PREMIUM_GRADE: Superior quality (buyer-verified)
 */
const QualityTagContract = {
  tag_code: "string", // e.g., "FAQ_GRADE"
  label: "string", // e.g., "FAQ Grade"
  description: "string" // e.g., "Fair Average Quality (industry standard)"
};

/**
 * Design Rationale Summary:
 * 
 * This trust system empowers both farmers and buyers:
 * 
 * For Farmers:
 * - Clear path to build reputation through good deals
 * - Understand what buyers value (quality, timing, pricing)
 * - Earn visible badges that attract more buyers
 * 
 * For Buyers:
 * - Reduce risk when buying from new farmers
 * - Know grain quality before negotiating
 * - Fair pricing signals protect from exploitation
 * 
 * Platform Benefits:
 * - Transaction-based ratings prevent fake reviews
 * - Simple enough for low-literacy users
 * - No legal liability (tags are descriptive, not certifications)
 * - Encourages good behavior from farmers
 */

export default {
  FarmerRatingContract,
  FarmerTrustProfileContract,
  QualityTagContract
};
