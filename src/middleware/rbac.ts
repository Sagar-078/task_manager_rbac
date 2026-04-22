import { JwtPayload } from "./auth";

export const requireRole = (
  user: JwtPayload,
  allowedRoles: string[]
) => {
  if (!allowedRoles.includes(user.role)) {
    throw new Error(
      `Forbidden - Requires role: ${allowedRoles.join(", ")}`
    );
  }
};