const express = require('express');
const path = require('path');

const imagesDirectory = path.join(__dirname, '..', 'images');
const serveStaticImages = express.static(imagesDirectory);

/**
 * Serves static lesson photography from /images and responds with a 404 JSON error when a file does not exist.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function imageMiddleware(req, res, next) {
  serveStaticImages(req, res, (err) => {
    if (err) {
      return next(err);
    }
    res.status(404).json({
      error: 'Lesson image file does not exist',
      requestedFile: req.path.replace(/^\//, '')
    });
  });
}

module.exports = imageMiddleware;
