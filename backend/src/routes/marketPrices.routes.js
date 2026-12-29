import express from 'express';
import { queryGrainPrices } from '../services/marketDataService.js';
import marketPricesMock from '../data/marketPrices.mock.js';

const router = express.Router();

// Supported grains as per the domain constraint
const SUPPORTED_GRAINS = ['wheat', 'paddy', 'maize', 'jowar', 'bajra', 'soybean', 'chickpea', 'chana', 'moong', 'tur'];

/**
 * @route   GET /api/market-prices
 * @desc    Get historical grain market prices and insights (MongoDB with mock fallback)
 * @access  Public
 */
router.get('/', async (req, res) => {
  const { commodity, market } = req.query;

  // 1. Validation: Commodity is required
  if (!commodity) {
    return res.status(400).json({ success: false, error: "Missing required parameter: 'commodity'" });
  }

  // 2. Validation: Only support grains
  if (!SUPPORTED_GRAINS.includes(commodity.toLowerCase())) {
    return res.status(400).json({
      success: false,
      error: `Unsupported commodity: '${commodity}'. Cultiv8 currently supports major grains only: ${SUPPORTED_GRAINS.join(', ')}.`
    });
  }

  try {
    // 3. Query MongoDB for grain prices
    const commodityName = commodity.charAt(0).toUpperCase() + commodity.slice(1).toLowerCase();
    let priceRecords = await queryGrainPrices(commodityName, market);

    // 4. FALLBACK: If no MongoDB data, use mock data for demo
    if (priceRecords.length === 0) {
      console.log(`⚠️  No MongoDB data for ${commodityName}, using mock data fallback`);

      // Filter mock data by commodity and market
      priceRecords = marketPricesMock.filter(record => {
        const matchesCommodity = record.commodity.name.toLowerCase() === commodityName.toLowerCase();
        const matchesMarket = !market || record.location.market.toLowerCase() === market.toLowerCase();
        return matchesCommodity && matchesMarket;
      });

      // If still no data after filtering mock, return 404
      if (priceRecords.length === 0) {
        return res.status(404).json({
          success: false,
          error: `No price data found for '${commodity}'${market ? ` in '${market}' market` : ''}.`
        });
      }
    }

    // 5. Order data from oldest to newest for chart
    const orderedData = [...priceRecords].reverse();

    // 6. Get latest record (first in original array, assuming desc order)
    const latestRecord = priceRecords[0];

    // 7. Construct response matching the frontend contract
    const responseData = {
      commodity: latestRecord.commodity?.name || commodityName,
      market: market || latestRecord.location?.market || "All Markets",
      unit: "₹/quintal",
      chartData: orderedData.map(record => ({
        id: record._id?.toString() || record.id,
        report_date: record.report_date,
        location: record.location,
        commodity: record.commodity,
        prices: record.prices,
        analytics: record.analytics
      })),
      insight: {
        currentPrice: latestRecord.prices.modal,
        trend: latestRecord.analytics.trend_direction,
        avgPrice: latestRecord.analytics.seven_day_avg || latestRecord.prices.modal
      }
    };

    res.status(200).json({ success: true, data: responseData });
  } catch (error) {
    console.error('Error fetching market prices:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch market prices' });
  }
});

export default router;
