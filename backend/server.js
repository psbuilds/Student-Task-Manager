const express=require('express');
const mongoose=require('mongoose');
const cors = require('cors');
require('dotenv').config();

const tasksRouter= require('./routes/tasks');

const app = express();
app.use(cors({
  origin: '*',          // allow requests from any origin
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

app.use('/api/tasks',tasksRouter);

app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl} headers:`, req.headers);
    next();
  }); 

const PORT = process.env.PORT || 5000;


mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/taskdb').then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error('MongoDB connection error:', err));
  