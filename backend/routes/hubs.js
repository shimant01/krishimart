const express = require('express');
const router = express.Router();
const Hub = require('../models/Hub');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const hubs = await Hub.find().sort({ createdAt: -1 });
    res.json(hubs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const hub = await Hub.findById(req.params.id);
    if (!hub) return res.status(404).json({ message: 'Hub not found' });
    res.json(hub);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    const hub = await Hub.create(req.body);
    res.status(201).json(hub);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    const hub = await Hub.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(hub);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
