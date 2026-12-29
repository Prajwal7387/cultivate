import GrainPrice from '../models/GrainPrice.js';
import marketPricesMock from '../data/marketPrices.mock.js';

/**
 * Market Data Service
 * 
 * Handles fetching, cleaning, analyzing, and persisting grain mandi prices.
 * Uses lightweight JavaScript math for analytics computation.
 */

// Supported grains (domain constraint)
const SUPPORTED_GRAINS = ['Wheat', 'Paddy', 'Maize', 'Jowar', 'Bajra', 'Soybean', 'Chickpea', 'Chana', 'Moong', 'Tur'];

/**
 * Fetch grain mandi prices from external API
 * 
 * For demo purposes, this uses mock data as a fallback.
 * In production, this would call data.gov.in or Agmarknet API.
 */
async function fetchGrainPricesFromAPI() {
  try {
    // TODO: Replace with actual API call
    // const response = await axios.get('https://api.data.gov.in/resource/...');
    // return response.data;

    // For now, use mock data as demonstration
    console.log('📡 Using mock data (replace with real API in production)');
    return marketPricesMock;
  } catch (error) {
    console.error('❌ Failed to fetch from external API:', error.message);
    return [];
  }
}

/**
 * Clean and normalize raw price data
 */
function cleanPriceData(rawData) {
  return rawData
    .filter(record => {
      // Skip invalid records
      if (!record.commodity?.name || !record.prices?.modal) return false;
      
      // Only process supported grains
      if (!SUPPORTED_GRAINS.includes(record.commodity.name)) return false;
      
      return true;
    })
    .map(record => ({
      ...record,
      prices: {
        ...record.prices,
        min: Number(record.prices.min),
        max: Number(record.prices.max),
        modal: Number(record.prices.modal),
        unit: record.prices.unit || '₹ per quintal'
      }
    }));
}

/**
 * Compute 7-day average for a commodity-market pair
 */
async function compute7DayAverage(commodity, market, currentDate) {
  try {
    const sevenDaysAgo = new Date(currentDate);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const historicalPrices = await GrainPrice.find({
      'commodity.name': commodity,
      'location.market': market,
      report_date: { $gte: sevenDaysAgo, $lt: currentDate }
    }).sort({ report_date: 1 }).limit(7);

    if (historicalPrices.length === 0) return null;

    const sum = historicalPrices.reduce((acc, p) => acc + p.prices.modal, 0);
    return Math.round(sum / historicalPrices.length);
  } catch (error) {
    console.error('Error computing 7-day average:', error);
    return null;
  }
}

/**
 * Compute price trend using simple slope logic
 * 
 * Logic: Compare recent 3 days average vs older 4 days average
 * - If recent > older by 2%: UP
 * - If recent < older by 2%: DOWN
 * - Otherwise: STABLE
 */
async function computeTrendDirection(commodity, market, currentDate) {
  try {
    const sevenDaysAgo = new Date(currentDate);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const historicalPrices = await GrainPrice.find({
      'commodity.name': commodity,
      'location.market': market,
      report_date: { $gte: sevenDaysAgo, $lt: currentDate }
    }).sort({ report_date: 1 }).limit(7);

    if (historicalPrices.length < 7) {
      return { direction: 'STABLE', label: 'Insufficient data' };
    }

    const prices = historicalPrices.map(p => p.prices.modal);
    
    // Recent 3 days vs older 4 days
    const recentAvg = prices.slice(-3).reduce((s, p) => s + p, 0) / 3;
    const olderAvg = prices.slice(0, 4).reduce((s, p) => s + p, 0) / 4;

    let direction, label;
    if (recentAvg > olderAvg * 1.02) {
      direction = 'UP';
      label = 'Prices rising';
    } else if (recentAvg < olderAvg * 0.98) {
      direction = 'DOWN';
      label = 'Prices falling';
    } else {
      direction = 'STABLE';
      label = 'Prices stable';
    }

    return { direction, label };
  } catch (error) {
    console.error('Error computing trend:', error);
    return { direction: 'STABLE', label: 'Stable' };
  }
}

/**
 * Persist price record with analytics to MongoDB
 */
async function persistPriceRecord(record) {
  try {
    const reportDate = new Date(record.report_date);
    
    // Compute analytics
    const sevenDayAvg = await compute7DayAverage(
      record.commodity.name,
      record.location.market,
      reportDate
    );
    
    const trend = await computeTrendDirection(
      record.commodity.name,
      record.location.market,
      reportDate
    );

    // Prepare document
    const priceDoc = {
      report_date: reportDate,
      location: record.location,
      commodity: record.commodity,
      prices: record.prices,
      analytics: {
        trend_direction: trend.direction,
        trend_label: trend.label,
        seven_day_avg: sevenDayAvg
      }
    };

    // Upsert (idempotent - prevents duplicates)
    await GrainPrice.updateOne(
      {
        report_date: reportDate,
        'commodity.name': record.commodity.name,
        'location.market': record.location.market
      },
      priceDoc,
      { upsert: true }
    );

    return true;
  } catch (error) {
    if (error.code === 11000) {
      // Duplicate key error - already exists
      console.log(`⏭️  Record already exists: ${record.commodity.name} - ${record.location.market} - ${record.report_date}`);
    } else {
      console.error('❌ Error persisting record:', error.message);
    }
    return false;
  }
}

/**
 * Main ingestion pipeline
 * 
 * Orchestrates: fetch → clean → analyze → persist
 */
export async function ingestGrainPrices() {
  console.log('\n🌾 Starting grain mandi price ingestion...');
  const startTime = Date.now();

  try {
    // Step 1: Fetch raw data
    const rawData = await fetchGrainPricesFromAPI();
    console.log(`📥 Fetched ${rawData.length} raw records`);

    // Step 2: Clean and normalize
    const cleanedData = cleanPriceData(rawData);
    console.log(`✅ Cleaned to ${cleanedData.length} valid grain records`);

    // Step 3: Persist with analytics
    let successCount = 0;
    for (const record of cleanedData) {
      const success = await persistPriceRecord(record);
      if (success) successCount++;
    }

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`✅ Ingestion complete: ${successCount}/${cleanedData.length} records processed in ${duration}s\n`);
    
    return { success: true, processed: successCount, total: cleanedData.length };
  } catch (error) {
    console.error('❌ Ingestion failed:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Query grain prices from MongoDB
 * 
 * Used by the API route to fetch stored data
 */
export async function queryGrainPrices(commodity, market = null) {
  try {
    const query = { 'commodity.name': commodity };
    if (market) {
      query['location.market'] = market;
    }

    const prices = await GrainPrice.find(query)
      .sort({ report_date: -1 })
      .limit(30); // Last 30 days

    return prices;
  } catch (error) {
    console.error('Error querying prices:', error);
    return [];
  }
}
