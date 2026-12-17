const Role = {
  EMPLOYEE: "employee",
  HRD: "hrd",
} as const;
export type Role = (typeof Role)[keyof typeof Role];

const Permission = {
  VIEW_EMPLOYEE_PAGE: "view_employee_page",
  VIEW_HRD_PAGE: "view_hrd_page",
} as const;
export type Permission = (typeof Permission)[keyof typeof Permission];

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.EMPLOYEE]: [Permission.VIEW_EMPLOYEE_PAGE],
  [Role.HRD]: [Permission.VIEW_HRD_PAGE],
} as const;

export const getRole = (role: string): Role | undefined => {
  return Object.values(Role).find((r) => r === role);
};

export const hasPermission = (role: string, permission: Permission) => {
  const foundRole = getRole(role);
  if (!foundRole) {
    return false;
  } else {
    return ROLE_PERMISSIONS[foundRole].includes(permission);
  }
};
