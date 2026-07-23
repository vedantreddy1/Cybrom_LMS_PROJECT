// components/PermissionGuard.tsx

"use client";

import { useSession } from "next-auth/react";

export default function PermissionGuard({
  permission,
  children,
}: {
  permission: string;
  children: React.ReactNode;
}) {
  const { data: session } = useSession();

  const permissions = (session?.user as any)?.permissions || [];

  if (!permissions.includes(permission)) {
    return (
      <div className="p-5">
        <h1>Unauthorized Access</h1>
      </div>
    );
  }

  return <>{children}</>;
}
