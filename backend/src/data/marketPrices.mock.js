/**
 * Mock Grain Market Prices Data Source
 * 
 * Contains 7-10 days of historical price records for major grains.
 * Standardized unit: ₹ per quintal.
 */

const marketPricesMock = [
  // --- WHEAT (PUNJAB/HARYANA) ---
  ...[15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map(day => ({
    id: `mp-wheat-${day}`,
    report_date: `2024-03-${day}`,
    location: { state: "Punjab", district: "Ludhiana", market: "Khanna" },
    commodity: { name: "Wheat", variety: "Kanak", grade: "FAQ" },
    prices: { min: 2200 + day * 5, max: 2300 + day * 10, modal: 2250 + day * 8, unit: "₹ per quintal" },
    analytics: { trend_direction: "UP", trend_label: "Rising", seven_day_avg: 2250 + (day-1) * 8 }
  })),

  // --- PADDY (HARYANA/WEST BENGAL) ---
  ...[15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map(day => ({
    id: `mp-paddy-${day}`,
    report_date: `2024-03-${day}`,
    location: { state: "Haryana", district: "Karnal", market: "Karnal" },
    commodity: { name: "Paddy", variety: "Basmati", grade: "FAQ" },
    prices: { min: 3500 + day * 10, max: 4000 + day * 15, modal: 3750 + day * 12, unit: "₹ per quintal" },
    analytics: { trend_direction: "UP", trend_label: "Rising", seven_day_avg: 3750 + (day-1) * 12 }
  })),

  // --- MAIZE (BIHAR/MAHARASHTRA) ---
  ...[15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map(day => ({
    id: `mp-maize-${day}`,
    report_date: `2024-03-${day}`,
    location: { state: "Maharashtra", district: "Nashik", market: "Lasalgaon" },
    commodity: { name: "Maize", variety: "Hybrid", grade: "FAQ" },
    prices: { min: 1800 + day * 2, max: 2100 + day * 5, modal: 1950 + day * 3, unit: "₹ per quintal" },
    analytics: { trend_direction: "STABLE", trend_label: "Stable", seven_day_avg: 1950 + (day-1) * 3 }
  })),

  // --- CHANA/CHICKPEA (MP/MAHARASHTRA) ---
  ...[15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map(day => ({
    id: `mp-chana-${day}`,
    report_date: `2024-03-${day}`,
    location: { state: "Maharashtra", district: "Nagpur", market: "Nagpur" },
    commodity: { name: "Chana", variety: "Desi", grade: "FAQ" },
    prices: { min: 5200 - day * 5, max: 5600 - day * 10, modal: 5400 - day * 8, unit: "₹ per quintal" },
    analytics: { trend_direction: "DOWN", trend_label: "Falling", seven_day_avg: 5400 - (day-1) * 8 }
  })),

  // --- SOYBEAN (MP/MAHARASHTRA) ---
  ...[15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map(day => ({
    id: `mp-soybean-${day}`,
    report_date: `2024-03-${day}`,
    location: { state: "Madhya Pradesh", district: "Indore", market: "Indore" },
    commodity: { name: "Soybean", variety: "Yellow", grade: "FAQ" },
    prices: { min: 4500 + day * 8, max: 4800 + day * 12, modal: 4650 + day * 10, unit: "₹ per quintal" },
    analytics: { trend_direction: "UP", trend_label: "Rising", seven_day_avg: 4650 + (day-1) * 10 }
  })),

  // --- MOONG (RAJASTHAN) ---
  ...[15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map(day => ({
    id: `mp-moong-${day}`,
    report_date: `2024-03-${day}`,
    location: { state: "Rajasthan", district: "Jaipur", market: "Jaipur" },
    commodity: { name: "Moong", variety: "Hybrid", grade: "FAQ" },
    prices: { min: 7800 + day * 15, max: 8500 + day * 20, modal: 8150 + day * 18, unit: "₹ per quintal" },
    analytics: { trend_direction: "UP", trend_label: "Rising", seven_day_avg: 8150 + (day-1) * 18 }
  })),

  // --- BAJRA (RAJASTHAN/HARYANA) ---
  ...[15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map(day => ({
    id: `mp-bajra-${day}`,
    report_date: `2024-03-${day}`,
    location: { state: "Rajasthan", district: "Nagaur", market: "Nagaur" },
    commodity: { name: "Bajra", variety: "Hybrid", grade: "FAQ" },
    prices: { min: 2100 + day * 3, max: 2400 + day * 6, modal: 2250 + day * 4, unit: "₹ per quintal" },
    analytics: { trend_direction: "STABLE", trend_label: "Stable", seven_day_avg: 2250 + (day-1) * 4 }
  }))
];

export default marketPricesMock;
