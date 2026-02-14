import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ 
    name: 'What2Eat API', 
    version: '1.0.0',
    message: 'What2Eat API is running',
    endpoints: {
      health: '/health',
      preferences: '/preferences',
      restaurants: '/restaurants/search',
      meals: '/meals',
      recommendations: '/recommendations/today'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'What2Eat API is running - Milestone A' });
});

app.listen(PORT, () => {
  console.log(`What2Eat API running on port ${PORT}`);
});
