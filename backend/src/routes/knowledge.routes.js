import express from 'express';
import mongoose from 'mongoose';
import KnowledgeArticle from '../models/KnowledgeArticle.js';
import { generateDailyArticles } from '../services/knowledgeIngestionService.js';
import mockKnowledge from '../data/knowledge.mock.js';

const router = express.Router();

/**
 * @route   GET /api/knowledge
 * @desc    Get daily updated knowledge articles
 * @query   grain, category, language
 */
router.get('/', async (req, res) => {
  try {
    const { grain, category, language } = req.query;

    // 1. Check if DB is connected
    if (mongoose.connection.readyState !== 1) {
      console.warn('⚠️ DB Offline: Falling back to mock knowledge');
      return res.status(200).json({ success: true, data: applyMockFilters(mockKnowledge, req.query) });
    }

    // 2. Fetch from MongoDB
    const query = {};
    if (grain) query.grain = new RegExp(grain, 'i');
    if (category) query.category = category.toUpperCase();
    if (language) query.language = language;

    // Fetch articles from last 48 hours for abundance
    const fortyEightHoursAgo = new Date();
    fortyEightHoursAgo.setHours(fortyEightHoursAgo.getHours() - 48);
    query.createdAt = { $gte: fortyEightHoursAgo };

    let articles = await KnowledgeArticle.find(query).sort({ createdAt: -1 });

    // 3. Trigger generation if sparse (less than 3 for a specific grain, or 0 total)
    if (articles.length === 0 && !grain && !category) {
      console.log('📚 Articles sparse, triggering on-demand generation...');
      await generateDailyArticles();
      articles = await KnowledgeArticle.find(query).sort({ createdAt: -1 });
    }

    // 4. Ultimate Fallback to mock if still empty (e.g. for niche filters)
    if (articles.length === 0) {
      return res.status(200).json({ success: true, data: applyMockFilters(mockKnowledge, req.query) });
    }

    res.status(200).json({ success: true, data: articles });

  } catch (error) {
    console.error('❌ Error fetching knowledge:', error);
    // Fallback on total failure
    res.status(200).json({ success: true, data: applyMockFilters(mockKnowledge, req.query) });
  }
});

/**
 * Helper to filter mock data for consistency
 */
function applyMockFilters(data, filters) {
  let filtered = [...data];
  if (filters.grain) {
    filtered = filtered.filter(a => a.grain.toLowerCase() === filters.grain.toLowerCase());
  }
  if (filters.category) {
    filtered = filtered.filter(a => a.category.toUpperCase() === filters.category.toUpperCase());
  }
  if (filters.language) {
    filtered = filtered.filter(a => a.language === filters.language);
  }
  return filtered;
}

export default router;
