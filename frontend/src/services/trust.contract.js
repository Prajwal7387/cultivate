/**
 * Trust, Ratings & Quality Contract (Frontend)
 * 
 * Reference contract for building trust/rating UI components.
 */

export const FarmerRatingContract = {
  id: "",
  farmer_id: "",
  buyer_id: "",
  listing_id: "",
  rating: 5, // 1-5
  review_text: "",
  grain: "Wheat",
  deal_price: 0,
  created_at: ""
};

export const FarmerTrustProfileContract = {
  farmer_id: "",
  average_rating: 0.0,
  total_reviews: 0,
  verified_badges: [], // Array of badge codes
  quality_tags: [] // Array of tag codes
};

/**
 * Verified Badges Display
 */
export const BadgeLabels = {
  VERIFIED_FARMER: { emoji: "✓", label: "Verified Farmer", color: "blue" },
  ON_TIME_DELIVERY: { emoji: "⏰", label: "On-Time Delivery", color: "green" },
  QUALITY_CONSISTENT: { emoji: "⭐", label: "Consistent Quality", color: "gold" },
  RESPONSIVE: { emoji: "💬", label: "Quick Response", color: "cyan" },
  FAIR_PRICING: { emoji: "💰", label: "Fair Pricing", color: "green" }
};

/**
 * Quality Tags Display
 */
export const QualityTagLabels = {
  FAQ_GRADE: { icon: "📋", label: "FAQ Grade", description: "Fair Average Quality" },
  ORGANIC_SELF_DECLARED: { icon: "🌱", label: "Organic", description: "Self-declared" },
  MOISTURE_TESTED: { icon: "💧", label: "Moisture Tested", description: "Verified moisture" },
  CLEAN_STORAGE: { icon: "🏪", label: "Clean Storage", description: "Pest-free" },
  FRESH_HARVEST: { icon: "🌾", label: "Fresh Harvest", description: "< 30 days old" },
  PREMIUM_GRADE: { icon: "⭐", label: "Premium Grade", description: "Buyer-verified" }
};

/**
 * Rating Stars Helper
 */
export const getRatingStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  
  return {
    full,
    half,
    empty,
    display: '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty)
  };
};

/**
 * Helper Functions
 */
export const getBlankRating = () => ({ ...FarmerRatingContract });
export const getBlankProfile = () => ({ ...FarmerTrustProfileContract });

/**
 * UI Guidelines for Trust Display:
 * 
 * Farmer Profile Card:
 * ┌─────────────────────────────────┐
 * │ 👨‍🌾 Ramesh Kumar               │
 * │ ⭐ 4.7 (23 reviews)             │
 * │                                 │
 * │ ✓ Verified  ⏰ On-Time  ⭐ Quality│
 * │                                 │
 * │ 📋 FAQ Grade  🏪 Clean Storage  │
 * └─────────────────────────────────┘
 * 
 * Rating Component:
 * - Show 1-5 stars clearly
 * - Display total review count
 * - Recent reviews first
 * 
 * Badge Display:
 * - Use emojis for visual recognition
 * - Tooltip explains badge criteria
 * - Color-coded for quick scanning
 * 
 * Quality Tags:
 * - Small chips/pills
 * - Icons for recognition
 * - Click for description
 * 
 * Trust building tips:
 * - Show "New Farmer" badge if < 5 reviews
 * - Highlight improvement over time
 * - Encourage buyers to leave reviews
 */
