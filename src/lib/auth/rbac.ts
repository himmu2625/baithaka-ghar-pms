/**
 * Role-Based Access Control (RBAC) System
 * Manages user roles and permissions throughout the PMS
 */

// Define all possible roles in the PMS
export enum Role {
  ADMIN = 'admin',
  MANAGER = 'manager',
  FRONT_DESK = 'front_desk',
  HOUSEKEEPING = 'housekeeping',
  KITCHEN = 'kitchen',
  EVENTS = 'events',
  STAFF = 'staff',
}

// Define all possible permissions
export enum Permission {
  // Dashboard
  VIEW_DASHBOARD = 'view_dashboard',

  // Bookings
  VIEW_BOOKINGS = 'view_bookings',
  CREATE_BOOKING = 'create_booking',
  EDIT_BOOKING = 'edit_booking',
  DELETE_BOOKING = 'delete_booking',
  CHECKIN_CHECKOUT = 'checkin_checkout',

  // Rooms & Inventory
  VIEW_ROOMS = 'view_rooms',
  CREATE_ROOM = 'create_room',
  EDIT_ROOM = 'edit_room',
  DELETE_ROOM = 'delete_room',
  MANAGE_ROOM_STATUS = 'manage_room_status',

  // Guests
  VIEW_GUESTS = 'view_guests',
  CREATE_GUEST = 'create_guest',
  EDIT_GUEST = 'edit_guest',
  DELETE_GUEST = 'delete_guest',

  // Staff
  VIEW_STAFF = 'view_staff',
  CREATE_STAFF = 'create_staff',
  EDIT_STAFF = 'edit_staff',
  DELETE_STAFF = 'delete_staff',
  MANAGE_ROLES = 'manage_roles',

  // Financial
  VIEW_FINANCIAL = 'view_financial',
  CREATE_PAYMENT = 'create_payment',
  PROCESS_REFUND = 'process_refund',
  VIEW_REPORTS = 'view_reports',
  EXPORT_REPORTS = 'export_reports',

  // Housekeeping
  VIEW_HOUSEKEEPING = 'view_housekeeping',
  CREATE_TASK = 'create_task',
  ASSIGN_TASK = 'assign_task',
  COMPLETE_TASK = 'complete_task',

  // Maintenance
  VIEW_MAINTENANCE = 'view_maintenance',
  CREATE_MAINTENANCE = 'create_maintenance',
  ASSIGN_MAINTENANCE = 'assign_maintenance',
  COMPLETE_MAINTENANCE = 'complete_maintenance',

  // Food & Beverage
  VIEW_FB = 'view_fb',
  CREATE_ORDER = 'create_order',
  MANAGE_MENU = 'manage_menu',
  MANAGE_KITCHEN = 'manage_kitchen',
  MANAGE_TABLES = 'manage_tables',

  // Events
  VIEW_EVENTS = 'view_events',
  CREATE_EVENT = 'create_event',
  EDIT_EVENT = 'edit_event',
  DELETE_EVENT = 'delete_event',
  MANAGE_VENUES = 'manage_venues',

  // Analytics
  VIEW_ANALYTICS = 'view_analytics',
  EXPORT_DATA = 'export_data',

  // Settings
  VIEW_SETTINGS = 'view_settings',
  EDIT_SETTINGS = 'edit_settings',
  MANAGE_PROPERTY = 'manage_property',
  MANAGE_OTA = 'manage_ota',
}

// Define role-permission mappings
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.ADMIN]: [
    // Admin has all permissions
    ...Object.values(Permission),
  ],

  [Role.MANAGER]: [
    // Manager has most permissions except critical admin functions
    Permission.VIEW_DASHBOARD,
    Permission.VIEW_BOOKINGS,
    Permission.CREATE_BOOKING,
    Permission.EDIT_BOOKING,
    Permission.CHECKIN_CHECKOUT,
    Permission.VIEW_ROOMS,
    Permission.CREATE_ROOM,
    Permission.EDIT_ROOM,
    Permission.MANAGE_ROOM_STATUS,
    Permission.VIEW_GUESTS,
    Permission.CREATE_GUEST,
    Permission.EDIT_GUEST,
    Permission.VIEW_STAFF,
    Permission.ASSIGN_TASK,
    Permission.VIEW_FINANCIAL,
    Permission.CREATE_PAYMENT,
    Permission.VIEW_REPORTS,
    Permission.EXPORT_REPORTS,
    Permission.VIEW_HOUSEKEEPING,
    Permission.CREATE_TASK,
    Permission.ASSIGN_TASK,
    Permission.VIEW_MAINTENANCE,
    Permission.CREATE_MAINTENANCE,
    Permission.ASSIGN_MAINTENANCE,
    Permission.VIEW_FB,
    Permission.CREATE_ORDER,
    Permission.MANAGE_MENU,
    Permission.MANAGE_TABLES,
    Permission.VIEW_EVENTS,
    Permission.CREATE_EVENT,
    Permission.EDIT_EVENT,
    Permission.MANAGE_VENUES,
    Permission.VIEW_ANALYTICS,
    Permission.EXPORT_DATA,
    Permission.VIEW_SETTINGS,
    Permission.EDIT_SETTINGS,
  ],

  [Role.FRONT_DESK]: [
    Permission.VIEW_DASHBOARD,
    Permission.VIEW_BOOKINGS,
    Permission.CREATE_BOOKING,
    Permission.EDIT_BOOKING,
    Permission.CHECKIN_CHECKOUT,
    Permission.VIEW_ROOMS,
    Permission.MANAGE_ROOM_STATUS,
    Permission.VIEW_GUESTS,
    Permission.CREATE_GUEST,
    Permission.EDIT_GUEST,
    Permission.VIEW_FINANCIAL,
    Permission.CREATE_PAYMENT,
    Permission.VIEW_HOUSEKEEPING,
    Permission.CREATE_TASK,
  ],

  [Role.HOUSEKEEPING]: [
    Permission.VIEW_DASHBOARD,
    Permission.VIEW_ROOMS,
    Permission.MANAGE_ROOM_STATUS,
    Permission.VIEW_HOUSEKEEPING,
    Permission.COMPLETE_TASK,
    Permission.VIEW_MAINTENANCE,
    Permission.CREATE_MAINTENANCE,
  ],

  [Role.KITCHEN]: [
    Permission.VIEW_DASHBOARD,
    Permission.VIEW_FB,
    Permission.CREATE_ORDER,
    Permission.MANAGE_KITCHEN,
  ],

  [Role.EVENTS]: [
    Permission.VIEW_DASHBOARD,
    Permission.VIEW_EVENTS,
    Permission.CREATE_EVENT,
    Permission.EDIT_EVENT,
    Permission.MANAGE_VENUES,
    Permission.VIEW_ROOMS,
    Permission.VIEW_BOOKINGS,
  ],

  [Role.STAFF]: [
    Permission.VIEW_DASHBOARD,
  ],
};

/**
 * Check if a role has a specific permission
 */
export function hasPermission(role: Role, permission: Permission): boolean {
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
}

/**
 * Check if a role has any of the specified permissions
 */
export function hasAnyPermission(role: Role, permissions: Permission[]): boolean {
  return permissions.some(permission => hasPermission(role, permission));
}

/**
 * Check if a role has all of the specified permissions
 */
export function hasAllPermissions(role: Role, permissions: Permission[]): boolean {
  return permissions.every(permission => hasPermission(role, permission));
}

/**
 * Get all permissions for a role
 */
export function getRolePermissions(role: Role): Permission[] {
  return ROLE_PERMISSIONS[role] || [];
}

/**
 * Check if a role is admin or manager (high-level access)
 */
export function isHighLevelRole(role: Role): boolean {
  return role === Role.ADMIN || role === Role.MANAGER;
}

/**
 * Check if a user can access a specific resource
 */
export function canAccessResource(
  userRole: Role,
  resource: string,
  action: 'view' | 'create' | 'edit' | 'delete'
): boolean {
  // Map resource and action to permission
  const permissionKey = `${action.toUpperCase()}_${resource.toUpperCase()}`;

  // Check if this permission exists
  const permission = Permission[permissionKey as keyof typeof Permission];

  if (!permission) {
    // If permission doesn't exist, deny access
    return false;
  }

  return hasPermission(userRole, permission);
}

/**
 * Get user-friendly role name
 */
export function getRoleName(role: Role): string {
  const roleNames: Record<Role, string> = {
    [Role.ADMIN]: 'Administrator',
    [Role.MANAGER]: 'Manager',
    [Role.FRONT_DESK]: 'Front Desk',
    [Role.HOUSEKEEPING]: 'Housekeeping',
    [Role.KITCHEN]: 'Kitchen Staff',
    [Role.EVENTS]: 'Events Coordinator',
    [Role.STAFF]: 'Staff',
  };

  return roleNames[role] || role;
}

/**
 * Get permission-friendly description
 */
export function getPermissionDescription(permission: Permission): string {
  const descriptions: Partial<Record<Permission, string>> = {
    [Permission.VIEW_DASHBOARD]: 'View dashboard and analytics',
    [Permission.VIEW_BOOKINGS]: 'View bookings and reservations',
    [Permission.CREATE_BOOKING]: 'Create new bookings',
    [Permission.EDIT_BOOKING]: 'Edit existing bookings',
    [Permission.DELETE_BOOKING]: 'Delete bookings',
    [Permission.CHECKIN_CHECKOUT]: 'Perform check-in and check-out',
    [Permission.MANAGE_ROLES]: 'Manage user roles and permissions',
    [Permission.MANAGE_PROPERTY]: 'Manage property settings',
    [Permission.VIEW_FINANCIAL]: 'View financial reports and data',
    [Permission.PROCESS_REFUND]: 'Process refunds and adjustments',
  };

  return descriptions[permission] || permission.replace(/_/g, ' ').toLowerCase();
}
