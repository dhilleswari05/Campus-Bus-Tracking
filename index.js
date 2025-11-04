require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const workerRoutes = require('./routes/worker');
const bookingRoutes = require('./routes/booking');

const app = express();
app.use(express.json());

// CORS - only allow your Netlify site in production
app.use(cors({
  origin: process.env.FRONTEND_URL || '*'
}));

// routes
app.use('/api/auth', authRoutes);
app.use('/api/workers', workerRoutes);
app.use('/api/bookings', bookingRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true, useUnifiedTopology: true
}).then(()=> {
  console.log('Connected to MongoDB');
  app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));
}).catch(err => console.error(err));
