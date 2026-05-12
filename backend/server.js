const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();

//middleware
app.use(cors());
app.use(express.json());

//routes
const authRoutes = require('./routes/authRoutes');

app.use('/api/auth',authRoutes);

//server
const port = process.env.PORT || 5000;
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
});

