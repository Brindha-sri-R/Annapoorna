const { connectDb } = require('../backend/config/db');
const { handleApiRequest } = require('../backend/routes/api');

module.exports = async (req, res) => {
  await connectDb();
  const urlObj = new URL(req.url || '/api/health', 'http://localhost');
  return handleApiRequest(req, res, urlObj.pathname);
};
