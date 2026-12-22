// middleware/errorHandler.js
// The four parameters tell Express this is an error handler.
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (res.headersSent) return next(err);

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: statusCode < 500 ? err.message : "Internal Server Error",
  });
};

module.exports = errorHandler;
