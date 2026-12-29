/**
 * Grain Market Price Contract
 * 
 * Defines the structure for Mandi prices of major grains (Wheat, Paddy, Maize, etc.).
 * Prices are measured in ₹ per quintal (100kg).
 * 
 * Optimized for:
 * - Low-bandwidth farmers (categorical trends instead of raw charts)
 * - Historical tracking of grain prices
 * - Precomputed analytics for instant decision support
 */

const MarketPriceContract = {
  // Identity & Time
  id: "string", // Unique ID for the price record
  report_date: "YYYY-MM-DD", // Date of the mandi report

  // Location
  location: {
    state: "string",
    district: "string",
    market: "string" // Mandi Name
  },

  // Commodity (Focused on Grains)
  commodity: {
    name: "string", // e.g., "Wheat", "Paddy", "Maize"
    variety: "string", // e.g., "Sharbati", "Basmati", "1121"
    grade: "string" // e.g., "FAQ", "Medium", "Premium"
  },

  // Prices (Standardized to ₹ per quintal)
  prices: {
    min: "number",
    max: "number",
    modal: "number", // The dominant price today
    unit: "₹ per quintal" // Fixed unit for consistency
  },

  // Analytics (Stored in backend for performance/low-end devices)
  analytics: {
    /**
     * Categorical trend for easy visualization
     * UP     -> Prices rising
     * DOWN   -> Prices falling
     * STABLE -> No significant change
     */
    trend_direction: "UP | DOWN | STABLE",
    trend_label: "string", // Farmer-friendly label (e.g., "Rising slightly")
    seven_day_avg: "number" // For baseline comparison
  }
};

/**
 * Design Rationale:
 * - Analytics are stored in the backend because farmers often use low-range devices
 *   with limited processing power. Calculating trends on the fly is heavy for thin clients.
 * - Grain focus allows us to standardize units (quintal) which might vary for perishables.
 */

export default MarketPriceContract;
