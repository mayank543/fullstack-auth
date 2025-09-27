// import { verify } from "jsonwebtoken";
import jwt from "jsonwebtoken";
export function createToken(UserId) {
  return jwt.sign({ id: UserId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
}

export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}
