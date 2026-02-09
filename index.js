require('dotenv').config();
const { default: mongoose } = require('mongoose'); 

const express = require('express');
const ingestionRoutes = require('./routes/ingestion');
const analyticsRoutes = require('./routes/analytics');

const app = express();
app.use(express.json());

app.get("/", (_,res) => res.send("Server running...."))
app.use('/v1/ingest', ingestionRoutes); 
app.use('/v1/analytics', analyticsRoutes);

app.listen(process.env.PORT, () => {
  console.log('Server running on port ' + process.env.PORT);
});

  try {
    mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.log(err); 
  }
