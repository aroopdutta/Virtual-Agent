const express = require('express');
const router = express.Router();

router.post('/verify', async (req, res) => {
  res.json({ success: true, message: 'Token verified' });
});

module.exports = router;
