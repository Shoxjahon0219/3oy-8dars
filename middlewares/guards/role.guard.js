const { sendErrorResponse } = require("../../helpers/send.error.response");

module.exports = (role) => {
  return (req, res, next) => {
    try {
      if (role.includes(req.admin.role)) {
        return sendErrorResponse(
          {
            message: `Faqat ${role} korish mumkun`,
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
};
