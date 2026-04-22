import { ROLE_PERMISSIONS, Permission } from "./permissions";

export const authorize = (userRole: string, requiredPermission: Permission) => {
  const permissions = ROLE_PERMISSIONS[userRole] || [];

  if (!permissions.includes(requiredPermission)) {
    throw new Error("Forbidden");
  }
};