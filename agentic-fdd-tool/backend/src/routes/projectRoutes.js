const express = require('express');
const router = express.Router();
const { getFirestore } = require('../config/firebase');

const db = getFirestore();

router.get('/', async (req, res, next) => {
  try {
    const snapshot = await db
      .collection('projects')
      .where('members', 'array-contains', req.user.uid)
      .get();
    
    const projects = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    
    res.json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const projectRef = db.collection('projects').doc();
    await projectRef.set({
      ...req.body,
      owner: req.user.uid,
      members: [req.user.uid],
      createdAt: new Date().toISOString(),
    });
    
    res.json({ success: true, id: projectRef.id });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
