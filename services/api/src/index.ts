import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'What2Eat API is running - Milestone A' });
});

app.listen(PORT, () => {
  console.log(`What2Eat API running on port ${PORT}`);
});
