const { sendErrorResponse } = require("../../helpers/send.error.response");
const jwtService = require("../../services/jwt.service");

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return sendErrorResponse({ message: "Auth header not found" }, res, 401);
    }

    console.log(authHeader);
    const token = authHeader.split(" ")[1];

    if (!token) {
      return sendErrorResponse({ message: "Token not found" });
    }

    const verifyAccessToken = await jwtService.verifyAccessToken(token);
    req.admin = verifyAccessToken;

    console.log(req.admin);
    next();
  } catch (error) {
    sendErrorResponse(error, res, 403);
  }
};
