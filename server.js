const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { connectToDatabase } = require('./db');
const requestLogger = require('./middleware/logger');
const imageMiddleware = require('./middleware/imageStatic');
const lessonsRouter = require('./routes/lessons');
const ordersRouter = require('./routes/orders');
const searchRouter = require('./routes/search');
const teachersRouter = require('./routes/teachers');
const enrolmentRouter = require('./routes/enrolment');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(requestLogger);
app.use(cors());
app.use(express.json());
app.use('/images', imageMiddleware);

app.get('/', (req, res) => {
  res.json({
    service: 'Coursepay After-School Enrichment API',
    studentId: 'M01073187',
    status: 'online'
  });
});

app.use('/lessons', lessonsRouter);
app.use('/orders', ordersRouter);
app.use('/search', searchRouter);
app.use('/teachers', teachersRouter);
app.use('/enrolment', enrolmentRouter);
app.use(notFoundHandler);
app.use(errorHandler);

/**
 * Connects to MongoDB Atlas and starts the Express HTTP listener.
 * @returns {Promise<void>}
 */
async function startServer() {
  try {
    await connectToDatabase();
    app.listen(PORT, () => {
      console.log(`Coursepay server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start Coursepay server:', error.message);
    process.exit(1);
  }
}

startServer();
