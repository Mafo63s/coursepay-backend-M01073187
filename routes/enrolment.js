const express = require('express');
const { ObjectId } = require('mongodb');
const { getDb } = require('../db');

const router = express.Router();

/**
 * GET /enrolment/:lessonid
 * Returns how many spaces have been purchased for a lesson across all orders.
 */
router.get('/:lessonid', async (req, res, next) => {
  try {
    const { lessonid } = req.params;

    if (!ObjectId.isValid(lessonid)) {
      return res.status(400).json({ error: 'Invalid lesson ID format.' });
    }

    const db = getDb();
    const lesson = await db.collection('lessons').findOne({ _id: new ObjectId(lessonid) });

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found.' });
    }

    const lessonId = String(lesson._id);
    const orders = await db
      .collection('orders')
      .find({ $or: [{ lessonIDs: lessonId }, { 'items.lessonId': lessonId }] })
      .toArray();

    const enrolled = orders.reduce((total, order) => {
      const matching = (order.items || []).filter((item) => String(item.lessonId) === lessonId);
      if (matching.length > 0) {
        return total + matching.reduce((sum, item) => sum + (Number(item.spaces || item.quantity) || 1), 0);
      }
      return total + (order.lessonIDs || []).filter((id) => String(id) === lessonId).length;
    }, 0);

    res.json({ lessonId, subject: lesson.subject, enrolled });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
