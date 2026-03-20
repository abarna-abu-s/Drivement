import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import { applySecurityHeaders, globalLimiter } from './middleware/globalSecurity.js';
import authRoutes from './routes/auth.js';
import studentRoutes from './routes/students.js';
import companyRoutes from './routes/companies.js';
import placementRoutes from './routes/placements.js';
import statsRoutes from './routes/stats.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// LAYER 2 & 3: Global security headers & API rate limiting (API Gateway emulator)
applySecurityHeaders(app);
app.use('/api', globalLimiter);

// Routes Mount
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/placements', placementRoutes);
app.use('/api/stats', statsRoutes);

app.get('/', (req, res) => {
  res.send('Placement Management API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server running on port ${PORT}`);
});
