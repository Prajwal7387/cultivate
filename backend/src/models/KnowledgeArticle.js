import mongoose from 'mongoose';

/**
 * KnowledgeArticle Schema
 * Stores daily agricultural advisories, market trends, and gov schemes.
 */
const knowledgeArticleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    grain: {
        type: String,
        required: true,
        index: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: ['STORAGE', 'SELLING', 'PRICE_TIMING', 'SCHEMES', 'BEST_PRACTICES', 'WEATHER', 'MSP_UPDATE'],
        index: true
    },
    content_text: {
        type: String,
        required: true
    },
    actionable_tip: {
        type: String,
        required: true
    },
    source: {
        type: String,
        required: true,
        enum: ['gov', 'market', 'weather', 'ai-generator', 'manual'],
        default: 'ai-generator'
    },
    language: {
        type: String,
        required: true,
        default: 'en',
        index: true
    }
}, {
    timestamps: true // includes createdAt, updatedAt
});

// Index for daily freshness and filtering
knowledgeArticleSchema.index({ createdAt: -1 });

const KnowledgeArticle = mongoose.model('KnowledgeArticle', knowledgeArticleSchema);

export default KnowledgeArticle;
