import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';

const app = express();
const PORT = 5000;

// This allows your backend to accept JSON from frontend
app.use(express.json());

// This allows your frontend to talk to your backend
app.use(cors({
  origin: 'http://localhost:3001', // frontend URL
  credentials: true
}));

// Login route
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
