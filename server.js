require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const nosqlRoutes = require('./routes/nosqlRoutes');
const sqlRoutes = require('./routes/sqlRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use('/nosql', nosqlRoutes);
app.use('/sql', sqlRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Product CRUD API — use /nosql/products or /sql/products' });
});

const start = async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

start();
