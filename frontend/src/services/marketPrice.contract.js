/**
 * Grain Market Price Contract (Frontend)
 * 
 * This file serves as a reference contract for building Market Price UI components,
 * Price Tickers, and Trend Indicators.
 * 
 * Cultiv8 currently supports ONLY Grains for stability and reliable data sourcing.
 */

export const MarketPriceContract = {
  id: "",
  report_date: "",
  
  location: {
    state: "",
    district: "",
    market: ""
  },

  commodity: {
    name: "", // Wheat, Paddy, maize, etc.
    variety: "",
    grade: ""
  },

  prices: {
    min: 0,
    max: 0,
    modal: 0,
    unit: "₹ per quintal"
  },

  analytics: {
    trend_direction: "STABLE", // UP | DOWN | STABLE
    trend_label: "",
    seven_day_avg: 0
  }
};

/**
 * Why Grains Only?
 * Grains are non-perishable and have more structured mandi reporting compared to 
 * local vegetable markets. This allows Cultiv8 to provide high-accuracy data
 * to farmers who need to decide whether to sell now or store their harvest.
 */

export const getBlankPriceRecord = () => ({ ...MarketPriceContract });
