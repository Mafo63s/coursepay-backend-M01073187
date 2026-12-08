const express = require('express');
const { getDb } = require('../db');

const router = express.Router();

/**
 * GET /lessons
 * Returns every lesson in the lessons collection.
 */
router.get('/', async (req, res, next) => {
  try {
    const lessons = await getDb().collection('lessons').find({}).toArray();
    res.json(lessons);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
