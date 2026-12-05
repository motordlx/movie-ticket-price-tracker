const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5001;

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running lolollo' });
});

app.listen(PORT, () => {
  console.log('Server running on port lolololollo' + PORT);
});


