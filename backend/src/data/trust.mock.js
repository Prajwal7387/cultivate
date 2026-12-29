/**
 * Mock Trust, Ratings & Quality Data
 * 
 * This file contains sample farmer trust profiles and reviews
 * demonstrating the transaction-based trust system.
 * 
 * Data Structure:
 * - Trust Profiles: Aggregated reputation metrics per farmer
 * - Ratings/Reviews: Individual buyer feedback from completed deals
 * 
 * Why static data:
 * - Demonstrates trust system behavior without DB complexity
 * - Easy to replace with real database queries later
 * - Helps frontend developers understand data structure
 */

// ============================================================
// FARMER TRUST PROFILES (Aggregated)
// ============================================================

/**
 * Trust profiles show farmer reputation summary.
 * Computed from all their completed deals and ratings.
 */
export const farmerTrustProfiles = [
  {
    farmer_id: "frm-101",
    average_rating: 4.7,
    total_reviews: 23,
    verified_badges: [
      "VERIFIED_FARMER",
      "ON_TIME_DELIVERY",
      "QUALITY_CONSISTENT"
    ],
    quality_tags: [
      "FAQ_GRADE",
      "CLEAN_STORAGE",
      "MOISTURE_TESTED"
    ]
  },
  {
    farmer_id: "frm-102",
    average_rating: 4.2,
    total_reviews: 12,
    verified_badges: [
      "VERIFIED_FARMER",
      "RESPONSIVE"
    ],
    quality_tags: [
      "FAQ_GRADE",
      "FRESH_HARVEST"
    ]
  },
  {
    farmer_id: "frm-103",
    average_rating: 4.9,
    total_reviews: 35,
    verified_badges: [
      "VERIFIED_FARMER",
      "ON_TIME_DELIVERY",
      "QUALITY_CONSISTENT",
      "FAIR_PRICING",
      "RESPONSIVE"
    ],
    quality_tags: [
      "PREMIUM_GRADE",
      "ORGANIC_SELF_DECLARED",
      "CLEAN_STORAGE",
      "MOISTURE_TESTED"
    ]
  }
];

// ============================================================
// FARMER RATINGS / REVIEWS (Transaction-Based)
// ============================================================

/**
 * Individual ratings from buyers after completed deals.
 * Each rating linked to specific grain transaction.
 */
export const farmerRatings = [
  // Ratings for Farmer frm-101
  {
    id: "rating-1001",
    farmer_id: "frm-101",
    buyer_id: "byr-501",
    listing_id: "lst-001",
    rating: 5,
    review_text: "Excellent quality wheat, properly dried and clean. Delivery on time.",
    grain: "Wheat",
    deal_price: 2400,
    created_at: "2024-03-20T10:00:00Z"
  },
  {
    id: "rating-1002",
    farmer_id: "frm-101",
    buyer_id: "byr-502",
    listing_id: "lst-005",
    rating: 5,
    review_text: "Very good quality. Grain was exactly as described. Would buy again.",
    grain: "Wheat",
    deal_price: 2420,
    created_at: "2024-03-18T14:30:00Z"
  },
  {
    id: "rating-1003",
    farmer_id: "frm-101",
    buyer_id: "byr-503",
    listing_id: "lst-009",
    rating: 4,
    review_text: "Good wheat. Minor delay in delivery but quality was fine.",
    grain: "Wheat",
    deal_price: 2380,
    created_at: "2024-03-15T09:15:00Z"
  },
  {
    id: "rating-1004",
    farmer_id: "frm-101",
    buyer_id: "byr-504",
    listing_id: "lst-012",
    rating: 5,
    review_text: "Premium quality paddy. Well-dried, no moisture issues. Highly recommended.",
    grain: "Paddy",
    deal_price: 1950,
    created_at: "2024-03-12T11:00:00Z"
  },
  {
    id: "rating-1005",
    farmer_id: "frm-101",
    buyer_id: "byr-505",
    listing_id: "lst-018",
    rating: 4,
    review_text: "Good quality but packaging could be better. Grain itself was excellent.",
    grain: "Wheat",
    deal_price: 2410,
    created_at: "2024-03-08T16:45:00Z"
  },
  
  // Ratings for Farmer frm-102
  {
    id: "rating-2001",
    farmer_id: "frm-102",
    buyer_id: "byr-506",
    listing_id: "lst-020",
    rating: 4,
    review_text: "Fresh maize, good quality. Fair price for the quality received.",
    grain: "Maize",
    deal_price: 1850,
    created_at: "2024-03-19T10:30:00Z"
  },
  {
    id: "rating-2002",
    farmer_id: "frm-102",
    buyer_id: "byr-507",
    listing_id: "lst-023",
    rating: 5,
    review_text: "Very responsive farmer. Quick delivery. Grain was exactly as shown.",
    grain: "Maize",
    deal_price: 1820,
    created_at: "2024-03-16T12:00:00Z"
  },
  {
    id: "rating-2003",
    farmer_id: "frm-102",
    buyer_id: "byr-508",
    listing_id: "lst-027",
    rating: 3,
    review_text: "Quality was okay but not premium. Price was fair though.",
    grain: "Maize",
    deal_price: 1800,
    created_at: "2024-03-13T09:00:00Z"
  },
  {
    id: "rating-2004",
    farmer_id: "frm-102",
    buyer_id: "byr-509",
    listing_id: "lst-031",
    rating: 5,
    review_text: "Excellent wheat. Clean and well-stored. Would definitely buy again.",
    grain: "Wheat",
    deal_price: 2390,
    created_at: "2024-03-10T14:20:00Z"
  },
  {
    id: "rating-2005",
    farmer_id: "frm-102",
    buyer_id: "byr-510",
    listing_id: "lst-035",
    rating: 4,
    review_text: "Good quality grain. Minor impurities but overall satisfied.",
    grain: "Wheat",
    deal_price: 2370,
    created_at: "2024-03-07T11:30:00Z"
  },
  
  // Ratings for Farmer frm-103 (High Trust)
  {
    id: "rating-3001",
    farmer_id: "frm-103",
    buyer_id: "byr-511",
    listing_id: "lst-040",
    rating: 5,
    review_text: "Outstanding quality! Best wheat I've purchased. Premium grade, worth every rupee.",
    grain: "Wheat",
    deal_price: 2500,
    created_at: "2024-03-21T10:00:00Z"
  },
  {
    id: "rating-3002",
    farmer_id: "frm-103",
    buyer_id: "byr-512",
    listing_id: "lst-043",
    rating: 5,
    review_text: "Organic wheat as claimed. Clean, well-dried, excellent storage. Highly professional.",
    grain: "Wheat",
    deal_price: 2650,
    created_at: "2024-03-19T15:30:00Z"
  },
  {
    id: "rating-3003",
    farmer_id: "frm-103",
    buyer_id: "byr-513",
    listing_id: "lst-046",
    rating: 5,
    review_text: "Always consistent quality. This is my third purchase from this farmer. Never disappointed.",
    grain: "Wheat",
    deal_price: 2520,
    created_at: "2024-03-17T09:45:00Z"
  },
  {
    id: "rating-3004",
    farmer_id: "frm-103",
    buyer_id: "byr-514",
    listing_id: "lst-050",
    rating: 5,
    review_text: "Premium soybean. Moisture tested and certified. Very fair pricing for such quality.",
    grain: "Soybean",
    deal_price: 4200,
    created_at: "2024-03-14T12:00:00Z"
  },
  {
    id: "rating-3005",
    farmer_id: "frm-103",
    buyer_id: "byr-515",
    listing_id: "lst-054",
    rating: 4,
    review_text: "Excellent quality as always. Slight delay in delivery but communicated well in advance.",
    grain: "Wheat",
    deal_price: 2480,
    created_at: "2024-03-11T16:20:00Z"
  },
  {
    id: "rating-3006",
    farmer_id: "frm-103",
    buyer_id: "byr-516",
    listing_id: "lst-058",
    rating: 5,
    review_text: "Top-notch chickpea. Clean, uniform size, properly dried. Best in the market.",
    grain: "Chickpea",
    deal_price: 5100,
    created_at: "2024-03-08T10:30:00Z"
  }
];

export default {
  farmerTrustProfiles,
  farmerRatings
};
