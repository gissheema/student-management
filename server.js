import 'dotenv/config'
import express from 'express';
import routes from './routes/index.js';
import cors from 'cors';

const app = express();

const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({
  origin: clientOrigin
}));
app.use(express.json());
app.use('/api', routes);




// Connect to the database

import * as database from './database.js';
database.connectDatabase().catch(err => {
  console.error('Failed to connect to the database:', err);
  process.exit(1);
});





const PORT = process.env.PORT || 8500;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});