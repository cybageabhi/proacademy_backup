const express = require('express');
const mongoose = require('mongoose');
const notificationRoutes = require('./routes/notification.routes');

const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Database connection
mongoose.connect('mongodb://localhost:27017/test-notification')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB...', err));

// Routes
app.use('/api/notifications', notificationRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
