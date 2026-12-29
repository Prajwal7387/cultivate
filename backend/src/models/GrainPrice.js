import mongoose from 'mongoose';

/**
 * GrainPrice Schema
 * 
 * Mongoose schema for storing grain mandi prices with computed analytics.
 * Optimized for efficient querying and time-series analysis.
 */
const grainPriceSchema = new mongoose.Schema({
  // Time
  report_date: {
    type: Date,
    required: true,
    index: true
  },

  // Location
  location: {
    state: { type: String, required: true },
    district: { type: String, required: true },
    market: { type: String, required: true, index: true }
  },

  // Commodity (Grain-only)
  commodity: {
    name: {
      type: String,
      required: true,
      index: true,
      enum: ['Wheat', 'Paddy', 'Maize', 'Jowar', 'Bajra', 'Soybean', 'Chickpea']
    },
    variety: { type: String },
    grade: { type: String }
  },

  // Prices (₹ per quintal)
  prices: {
    min: { type: Number, required: true },
    max: { type: Number, required: true },
    modal: { type: Number, required: true },
    unit: { type: String, default: '₹ per quintal' }
  },

  // Analytics (Precomputed)
  analytics: {
    trend_direction: {
      type: String,
      enum: ['UP', 'DOWN', 'STABLE'],
      required: true
    },
    trend_label: { type: String },
    seven_day_avg: { type: Number }
  }
}, {
  timestamps: true, // Adds createdAt and updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

/**
 * Virtual ID Mapping
 * Maps MongoDB's internal _id to a virtual 'id' field for frontend compatibility.
 */
grainPriceSchema.virtual('id').get(function () {
  return this._id.toHexString();
});

// Compound index for efficient querying
grainPriceSchema.index({
  'commodity.name': 1,
  'location.market': 1,
  report_date: -1
});

// Unique constraint to prevent duplicate records
grainPriceSchema.index({
  report_date: 1,
  'commodity.name': 1,
  'location.market': 1
}, { unique: true });

const GrainPrice = mongoose.model('GrainPrice', grainPriceSchema);

export default GrainPrice;
