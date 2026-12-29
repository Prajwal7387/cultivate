/**
 * Knowledge & Advisory Article Contract (Backend)
 * 
 * Defines data structures for farmer knowledge articles.
 * 
 * Why grain-specific?
 * - Each grain has unique storage, selling, and timing needs
 * - Wheat storage differs from Paddy storage
 * - Price timing for Soybean differs from Chickpea
 * 
 * Why short & actionable?
 * - Farmers need quick answers, not textbooks
 * - Low-end smartphones have limited screen space
 * - Farmers prefer practical steps over theory
 * 
 * Why multilingual?
 * - India has 22 official languages
 * - Most grain farmers prefer regional languages over English
 * - Accessibility drives adoption
 */

const KnowledgeArticleContract = {
  // Identity & Meta
  id: "string", // Unique identifier (e.g., "ka-wheat-storage-001")
  title: "string", // Clear, descriptive title
  summary: "string", // One-line summary to help farmers decide relevance
  
  /**
   * Grain Type
   * Only major grains supported:
   * - Wheat, Paddy, Maize, Jowar, Bajra, Soybean, Chickpea
   * 
   * No vegetables, fruits, or other crops
   */
  grain: "Wheat | Paddy | Maize | Jowar | Bajra | Soybean | Chickpea",
  
  /**
   * Category
   * 
   * - STORAGE: Post-harvest storage techniques
   * - SELLING: When and how to sell for better prices
   * - PRICE_TIMING: Understanding market price patterns
   * - SCHEMES: Government schemes and subsidies
   * - BEST_PRACTICES: Farming techniques for better yield
   */
  category: "STORAGE | SELLING | PRICE_TIMING | SCHEMES | BEST_PRACTICES",
  
  // Content
  content_text: "string", // Main article content (simple, practical language)
  
  /**
   * Content Type
   * Currently TEXT only
   * VIDEO and AUDIO planned for future (low-data formats)
   */
  content_type: "TEXT | VIDEO | AUDIO",
  
  /**
   * Language
   * ISO 639-1 codes:
   * - en: English
   * - hi: Hindi
   * - mr: Marathi
   * 
   * More languages can be added based on farmer demographics
   */
  language: "en | hi | mr",
  
  // Practical Guidance
  /**
   * Actionable Tip
   * 1-2 lines maximum
   * Must be something farmers can do immediately
   * Example: "Dry wheat until grains break cleanly when you bite them"
   */
  actionable_tip: "string",
  
  /**
   * Last Updated
   * Important for farmer trust
   * Agriculture practices and government schemes change frequently
   */
  last_updated: "ISO8601 string"
};

/**
 * Design Rationale:
 * 
 * This contract empowers farmers by:
 * 1. Providing grain-specific knowledge (not generic farming advice)
 * 2. Offering actionable steps (not just information)
 * 3. Supporting regional languages (accessibility for all)
 * 4. Optimizing for low-end devices (short text, simple layout)
 * 5. Building trust (showing when content was last updated)
 * 
 * Knowledge + Market Prices = Better Farmer Decisions
 */

export default KnowledgeArticleContract;
