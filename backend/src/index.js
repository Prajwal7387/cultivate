import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cron from 'node-cron';
import listingsRoute from './routes/listings.routes.js';
import marketPricesRoute from './routes/marketPrices.routes.js';
import chatRoutes from './routes/chat.routes.js';
import knowledgeRoutes from './routes/knowledge.routes.js';
import trustRoutes from './routes/trust.routes.js';
import escrowRoutes from './routes/escrow.routes.js';
import { ingestGrainPrices } from './services/marketDataService.js';
import { generateDailyArticles } from './services/knowledgeIngestionService.js';
import escrowService from './services/escrowService.js';
import KnowledgeArticle from './models/KnowledgeArticle.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cultiv8';

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully');

    // 1. Initial Price Ingestion
    console.log('🌾 Running initial price ingestion...');
    ingestGrainPrices()
      .then(result => {
        if (result.success) console.log(`✅ Initial price ingestion complete`);
      })
      .catch(err => console.error('❌ Price ingestion failed:', err.message));

    // 2. Initial Knowledge check/load
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    KnowledgeArticle.countDocuments({ createdAt: { $gte: startOfDay } })
      .then(count => {
        if (count < 7) {
          console.log(`📚 Fresh knowledge articles missing (${count}/7). Generating now...`);
          return generateDailyArticles();
        } else {
          console.log(`📚 Knowledge Hub is fresh (${count} articles found today).`);
        }
      })
      .catch(err => console.error('❌ Knowledge startup check failed:', err.message));
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    console.log('⚠️  Server will continue with limited functionality');
  });

// Routes
app.use('/api/listings', listingsRoute);
app.use('/api/market-prices', marketPricesRoute);
app.use('/api/chat', chatRoutes);
app.use('/api/knowledge', knowledgeRoutes);
app.use('/api/trust', trustRoutes);
app.use('/api/escrow', escrowRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    port: Number(PORT),
    dbConnected: mongoose.connection.readyState === 1,
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.send('Cultiv8 Backend API is running on port ' + PORT);
});

// --- CRON JOBS ---

// Cron: Daily price ingestion at 6 PM IST
cron.schedule('0 18 * * *', async () => {
  console.log('⏰ Cron: Daily grain price ingestion triggered');
  try { await ingestGrainPrices(); } catch (e) { console.error(e); }
}, { timezone: "Asia/Kolkata" });

// Cron: Daily Knowledge Hub Generation at 6 AM & 6 PM IST
cron.schedule('0 6,18 * * *', async () => {
  console.log('⏰ Cron: Daily knowledge ingestion triggered');
  try { await generateDailyArticles(); } catch (e) { console.error(e); }
}, { timezone: "Asia/Kolkata" });

// Cron: Escrow Auto-Release at Midnight
cron.schedule('0 0 * * *', async () => {
  console.log('⏰ Cron: Escrow auto-release check triggered');
  try { await escrowService.autoReleaseStaleOrders(); } catch (e) { console.error(e); }
}, { timezone: "Asia/Kolkata" });

// Start Server
app.listen(PORT, () => {
  console.log(`\n🚀 Cultiv8 Backend Started! Port: ${PORT}`);
  console.log(`--------------------------------------------------`);
});
