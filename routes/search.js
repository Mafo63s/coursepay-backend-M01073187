const express = require('express');
const { getDb } = require('../db');

const router = express.Router();

/**
 * GET /search?q=
 * Case-insensitive search across subject, location, category, teacher name, price and spaces.
 */
router.get('/', async (req, res, next) => {
  try {
    const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const lessons = getDb().collection('lessons');

    if (!query) {
      return res.json(await lessons.find({}).toArray());
    }

    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(escaped, 'i');
    const numericMatch = (field) => ({
      $expr: { $regexMatch: { input: { $toString: `$${field}` }, regex: escaped, options: 'i' } }
    });

    const results = await lessons
      .find({
        $or: [
          { subject: pattern },
          { location: pattern },
          { category: pattern },
          { teacherFirstName: pattern },
          { teacherLastName: pattern },
          numericMatch('price'),
          numericMatch('spaces')
        ]
      })
      .toArray();

    res.json(results);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
