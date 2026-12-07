const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
const mongoose = require('mongoose');




app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected'))
.catch((err) => console.log("Mongo db error: ", err));

app.use('/api/alerts', require('./routes/alert.js'));
app.use('/api/auth', require('./routes/auth'));




const PORT = process.env.PORT || 5001;




app.listen(PORT, () => {
  console.log('Server running on port lolololollo' + PORT);
});
