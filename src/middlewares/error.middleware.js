const errorHandler = (err, req, res, next) => {
  res.status(err?.statusCode || 500).json({
    success: false,
    message: err.statusCode < 500 ? err?.message : "Internal Server",
    error: {
      code: err.code || "SERVER_ERROR",
      details: err?.details || null,
    },
  });
};

module.exports = errorHandler;
