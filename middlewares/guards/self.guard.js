const { sendErrorResponse } = require("../../helpers/send.error.response");
const jwtService = require("../../services/jwt.service");

module.exports = async (req, res, next) => {
  try {
    if (req.params.id != req.admin.id && !req.admin.is_creator) {
      return sendErrorResponse(
        {
          message: "Faqat shaxsiy malumot korish mumkun",
        },
        res,
        403
      );
    }
    next();
  } catch (error) {
    sendErrorResponse(error, res, 403);
  }
};
