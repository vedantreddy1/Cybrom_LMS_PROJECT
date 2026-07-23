"use client"
import UsersTable from "@/app/authentication/signup/components/Users";
import { useSession } from "next-auth/react";

export default function AdminUsersPage() {
    const { data: session } = useSession();
    
      const permissions = ((session?.user as any)?.permissions as string[]) || [];
    
      if (!permissions.includes("users")) {
        return (
          <div className="p-5">
            <h1>Unauthorized Access</h1>
          </div>
        );
      }
      
  return (
    <section>
      <h1 className="text-xl font-semibold mb-4">User Management</h1>
      <p>Manage all registered users here.</p>
      <UsersTable/> 
    </section>
  );
}
