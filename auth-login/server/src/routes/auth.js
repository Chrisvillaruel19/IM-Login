import express from 'express';
const router = express.Router();

// Example user
const users = [
  { username: 'chris', password: 'villaruel' }
];

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    res.json({ message: 'Login successful', user: { username } });
  } else {
    res.status(401).json({ message: 'Invalid username or password' });
  }
});

export default router;
