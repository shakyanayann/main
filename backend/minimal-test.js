import express from 'express';

const app = express();

app.use(express.json());

// Basic route
app.get('/test', (req, res) => {
  res.json({ message: 'Test route working' });
});

// Route with parameter
app.get('/test/:id', (req, res) => {
  res.json({ message: 'Parameter route working', id: req.params.id });
});

// 404 handler
app.use('/*', (req, res) => {
  res.status(404).json({ message: 'Not found' });
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`🚀 Minimal test server running on port ${PORT}`);
});

export default app; 