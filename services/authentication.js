import JWT from "jsonwebtoken";

const secret = "omg5papag";

export function tokenForUser(user) {
  const payload = {
    _id: user._id,
    email: user.email,
    profileImage: user.profileImage,
    role: user.role,
  }
  const token = JWT.sign(payload, secret);
  return token;
}

export function validateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) return res.status(401).json({ message: "Token not found" });

  const token = authHeader.split(" ")[1];

  try {
    const decoded = JWT.verify(token, secret);
    req.user = decoded;
    next();
  } catch (error) {
    console.log("TokenError===>", error);
    return res.status(401).json({ message: "Invalid token" });
  }
}

/** Verify a token string and return the decoded payload (for use with cookies etc.). */
export function verifyToken(token) {
  return JWT.verify(token, secret);
}