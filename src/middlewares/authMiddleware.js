const authMiddleware = (req, res, next) => {
  const token = req.headers["x-api-key"];

  if (!token || token !== process.env.API_KEY) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  next();
};

module.exports = authMiddleware;
