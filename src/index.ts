import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

import authRoute from './roots/authRoute.js';
import eventRoute from './roots/eventRoute.js';
import categoryRoute from './roots/categoryRoute.js';
import speakerRoute from './roots/speakerRoute.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send("ini adalah api untuk aplikasi infovest");
});

app.use('/auth', authRoute);
app.use('/categories', categoryRoute);
app.use('/events', eventRoute);
app.use('/speakers', speakerRoute);

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});