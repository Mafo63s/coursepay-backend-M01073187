const express = require('express');
const { ObjectId } = require('mongodb');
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

/**
 * PUT /lessons/:id
 * Updates any attribute of a lesson, including its remaining spaces.
 */
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid lesson ID format.' });
    }

    const updates = { ...(req.body || {}) };
    delete updates._id;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'Request body must include at least one attribute to update.' });
    }

    for (const field of ['spaces', 'price']) {
      if (updates[field] !== undefined) {
        const numeric = Number(updates[field]);
        if (Number.isNaN(numeric) || numeric < 0) {
          return res.status(400).json({ error: `${field} must be a non-negative number.` });
        }
        updates[field] = numeric;
      }
    }

    const lessons = getDb().collection('lessons');
    const objectId = new ObjectId(id);
    const result = await lessons.updateOne({ _id: objectId }, { $set: updates });

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Lesson not found.' });
    }

    res.json({
      message: 'Lesson updated successfully.',
      lesson: await lessons.findOne({ _id: objectId })
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
