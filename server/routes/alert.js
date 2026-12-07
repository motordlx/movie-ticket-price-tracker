const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');
const auth = require('../middleware/auth');



router.post('/', auth, async (req, res) => {
    try {
    const alert = await Alert.create({ ...req.body, user: req.user.userId });

    res.status(201).json(alert);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const alerts = await Alert.find({ user: req.user.userId });

    res.status(200).json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

  router.delete('/:id', auth, async (req, res) => {
    try {
      const deleted = await Alert.findOneAndDelete({
  _id: req.params.id,
  user: req.user.userId,
});
      if (!deleted) {
        return res.status(404).json({ error: 'Alert not found' });
      }
      res.status(200).json({ message: 'Alert deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
});

module.exports = router;


