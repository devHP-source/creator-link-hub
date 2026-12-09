import express from 'express';
import healthRouter from './routes/health.js';

const DEFAULT_PORT = 3001;
const port = Number(process.env.PORT) || DEFAULT_PORT;

const app = express();

app.use('/api/health', healthRouter);

app.use((req, res) => { // Unknown routes: JSON 404 instead of Express's default HTML page.
  res.status(404).json({ error: 'Not found' });
});


app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});


app.listen(port, (error) => {
  if (error) throw error;
  console.log(`Server listening on http://localhost:${port}`);
});
