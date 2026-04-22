import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export interface JwtPayload {
  id: string;
  role: string;
}

export const verifyToken = (req: NextRequest): JwtPayload => {
  const authHeader = req.headers.get("authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new Error("Unauthorized - No token provided");
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as JwtPayload;

    return decoded;
  } catch (error) {
    throw new Error("Unauthorized - Invalid token");
  }
};