const Role = {
  EMPLOYEE: "employee",
  HRD: "hrd",
} as const;
export type Role = (typeof Role)[keyof typeof Role];

const Permission = {
  VIEW_EMPLOYEES: "view_employee_page",
  EDIT_EMPLOYEES: "edit_employee_page",
  ADD_ATTENDANCE: "add_attendance",
  VIEW_OWN_ATTENDANCE: "view_attendance",
  VIEW_ALL_ATTENDANCE: "view_all_attendance",
} as const;
export type Permission = (typeof Permission)[keyof typeof Permission];

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.EMPLOYEE]: [Permission.ADD_ATTENDANCE, Permission.VIEW_OWN_ATTENDANCE],
  [Role.HRD]: [
    Permission.VIEW_EMPLOYEES,
    Permission.EDIT_EMPLOYEES,
    Permission.VIEW_ALL_ATTENDANCE,
  ],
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
