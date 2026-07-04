// canAccess.ts
export function canAccess(userPermissions: string[], permission: string) {
  return userPermissions.includes(permission);
}
