export enum Permission {
  CREATE_TASK = "CREATE_TASK",
  VIEW_OWN_TASK = "VIEW_OWN_TASK",
  VIEW_ALL_TASK = "VIEW_ALL_TASK",
  UPDATE_TASK = "UPDATE_TASK",
  DELETE_TASK = "DELETE_TASK",
}

export const ROLE_PERMISSIONS: Record<string, Permission[]> = {
  user: [
    Permission.CREATE_TASK,
    Permission.VIEW_OWN_TASK,
    Permission.UPDATE_TASK,
    Permission.DELETE_TASK,
  ],
  admin: [
    // Permission.CREATE_TASK,
    Permission.VIEW_ALL_TASK,
    Permission.UPDATE_TASK,
    Permission.DELETE_TASK,
  ],
}; 