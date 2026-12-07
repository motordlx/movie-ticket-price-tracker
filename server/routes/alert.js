const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');


router.post('/', async (req, res) => {
    try {
    const alert = await Alert.create(req.body);
    res.status(201).json(alert);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const alerts = await Alert.find();
    res.status(200).json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

  router.delete('/:id', async (req, res) => {
    try {
      const alert = await Alert.findByIdAndDelete(req.params.id);
      if (!alert) {
        return res.status(404).json({ error: 'Alert not found' });
      }
      res.status(200).json({ message: 'Alert deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
});

module.exports = router;


