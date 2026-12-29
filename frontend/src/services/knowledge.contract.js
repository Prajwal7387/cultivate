/**
 * Knowledge & Advisory Article Contract (Frontend)
 * 
 * Reference contract for building Knowledge Hub UI components.
 * Ensures frontend rendering matches backend data structure.
 */

export const KnowledgeArticleContract = {
  id: "",
  title: "",
  summary: "",
  grain: "Wheat", // Wheat | Paddy | Maize | Jowar | Bajra | Soybean | Chickpea
  category: "STORAGE", // STORAGE | SELLING | PRICE_TIMING | SCHEMES | BEST_PRACTICES
  content_text: "",
  content_type: "TEXT", // TEXT | VIDEO | AUDIO
  language: "en", // en | hi | mr
  actionable_tip: "",
  last_updated: ""
};

/**
 * Category Display Names (for UI)
 */
export const CategoryLabels = {
  STORAGE: "🏪 Storage Tips",
  SELLING: "💰 Selling Guide",
  PRICE_TIMING: "📈 Price Timing",
  SCHEMES: "🎁 Government Schemes",
  BEST_PRACTICES: "🌾 Best Practices"
};

/**
 * Grain Display Names (for UI)
 */
export const GrainLabels = {
  Wheat: "गेहूं / Wheat",
  Paddy: "धान / Paddy",
  Maize: "मक्का / Maize",
  Jowar: "ज्वार / Jowar",
  Bajra: "बाजरा / Bajra",
  Soybean: "सोयाबीन / Soybean",
  Chickpea: "चना / Chickpea"
};

/**
 * Helper to create a blank article
 */
export const getBlankArticle = () => ({ ...KnowledgeArticleContract });

/**
 * UI Guidelines for Knowledge Articles:
 * 
 * - Display grain icon/badge prominently
 * - Show category with color coding
 * - Highlight actionable tip in a prominent box
 * - Keep content scannable (short paragraphs)
 * - Show last_updated date to build trust
 * - Allow filtering by grain and category
 * - Support language switching (en/hi/mr)
 * - Use large font sizes for readability
 * 
 * Example Card Layout:
 * ┌─────────────────────────────┐
 * │ 🌾 Wheat | 🏪 Storage        │
 * │ ───────────────────────────  │
 * │ Best Way to Store Wheat...  │
 * │ Learn how to protect...     │
 * │                             │
 * │ 💡 Quick Tip:               │
 * │ Dry wheat until grains...   │
 * │                             │
 * │ Updated: Mar 20, 2024       │
 * └─────────────────────────────┘
 */
