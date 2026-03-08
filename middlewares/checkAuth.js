import { validateToken } from "../services/authentication.js";

function checkForAuth(cookieName) {
  return (req, res, next) => {
    const cookieValue = req.cookies[cookieName];

    if (!cookieValue) {
      return next();
    }

    try {
      const userPayload = validateToken(cookieValue);

      req.user = userPayload;
      res.locals.user = userPayload;

    } catch (error) {
      console.log("Invalid token");
    }

    return next();
  };
}

export default checkForAuth;