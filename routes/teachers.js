const express = require('express');
const { ObjectId } = require('mongodb');
const { getDb } = require('../db');

const router = express.Router();

/**
 * GET /teachers
 * Returns every teacher from the detached teachers collection.
 */
router.get('/', async (req, res, next) => {
  try {
    res.json(await getDb().collection('teachers').find({}).toArray());
  } catch (err) {
    next(err);
  }
});

/**
 * GET /teachers/:id/lessons
 * Returns a teacher (by teacherId or _id) together with the lessons they teach.
 */
router.get('/:id/lessons', async (req, res, next) => {
  try {
    const { id } = req.params;
    const db = getDb();

    const filter = ObjectId.isValid(id)
      ? { $or: [{ _id: new ObjectId(id) }, { teacherId: id }] }
      : { teacherId: id };

    const teacher = await db.collection('teachers').findOne(filter);
    if (!teacher) {
      return res.status(404).json({ error: 'Teacher not found.' });
    }

    const lessons = await db.collection('lessons').find({ teacherId: teacher.teacherId }).toArray();

    res.json({
      teacher: {
        _id: teacher._id,
        teacherId: teacher.teacherId,
        firstName: teacher.firstName,
        lastName: teacher.lastName,
        specialty: teacher.specialty
      },
      lessons
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
