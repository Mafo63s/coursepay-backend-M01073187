const express = require('express');
const { getDb } = require('../db');
const { isValidName, isValidPhone } = require('../utils/validators');

const router = express.Router();

/**
 * POST /orders
 * Validates and stores a new order in the orders collection.
 */
router.post('/', async (req, res, next) => {
  try {
    const { name, phone, lessonIDs, spaces, items, totalPrice } = req.body || {};

    if (!isValidName(name)) {
      return res.status(400).json({ error: 'Valid name (letters and spaces only) is required.' });
    }

    if (!isValidPhone(phone)) {
      return res.status(400).json({ error: 'Valid phone number (digits only) is required.' });
    }

    if (!Array.isArray(lessonIDs) || lessonIDs.length === 0) {
      return res.status(400).json({ error: 'lessonIDs must be a non-empty array of lesson IDs.' });
    }

    const order = {
      name: name.trim(),
      phone: phone.trim(),
      lessonIDs: lessonIDs.map(String),
      spaces: Number(spaces) > 0 ? Number(spaces) : lessonIDs.length,
      items: Array.isArray(items) ? items : [],
      totalPrice: typeof totalPrice === 'number' ? totalPrice : null,
      createdAt: new Date().toISOString()
    };

    const result = await getDb().collection('orders').insertOne(order);

    res.status(201).json({
      message: 'Order submitted and saved successfully.',
      orderId: result.insertedId,
      order: { _id: result.insertedId, ...order }
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
