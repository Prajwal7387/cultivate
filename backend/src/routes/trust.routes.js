import express from 'express';
import { farmerTrustProfiles, farmerRatings } from '../data/trust.mock.js';

const router = express.Router();

/**
 * @route   GET /api/trust/profile/:farmerId
 * @desc    Get aggregated trust profile for a specific farmer
 * @access  Public (will be protected in production)
 */
router.get('/profile/:farmerId', (req, res) => {
  const { farmerId } = req.params;

  try {
    // Find farmer trust profile
    const profile = farmerTrustProfiles.find(p => p.farmer_id === farmerId);

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: `No trust profile found for farmer '${farmerId}'`
      });
    }

    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    console.error('Error fetching trust profile:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch trust profile' });
  }
});

/**
 * @route   GET /api/trust/ratings/:farmerId
 * @desc    Get all ratings/reviews for a specific farmer (latest first)
 * @access  Public (will be protected in production)
 */
router.get('/ratings/:farmerId', (req, res) => {
  const { farmerId } = req.params;

  try {
    // Filter ratings for this farmer
    const ratings = farmerRatings
      .filter(r => r.farmer_id === farmerId)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at)); // Latest first

    // Return empty array if no ratings (not an error)
    res.status(200).json({ success: true, data: ratings });
  } catch (error) {
    console.error('Error fetching ratings:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch ratings' });
  }
});

/**
 * Future Enhancement Notes:
 * 
 * When moving to production with database:
 * 1. Replace mock data with MongoDB/database queries
 * 2. Add POST /api/trust/ratings to submit new reviews
 * 3. Add authentication middleware (buyers only can rate)
 * 4. Prevent duplicate ratings (one review per deal)
 * 5. Compute trust profile metrics automatically on new ratings
 * 6. Add pagination for ratings (limit/offset)
 * 7. Add filtering by grain type, date range
 * 8. Implement badge earning logic based on transaction history
 * 9. Add moderation system for inappropriate reviews
 */

export default router;
