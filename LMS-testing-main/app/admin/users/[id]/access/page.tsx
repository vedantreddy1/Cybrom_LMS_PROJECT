"use client";

// export default async function AccessPage({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = await params;

import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { PERMISSIONS } from "@/lib/permission";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

//   return (
//     <div className="p-5">
//       <h1 className="text-2xl font-bold">Manage Access</h1>

//       <p>User Id: {id}</p>
//     </div>
//   );
// }

export default function AccessPage() {

    const { data: session } = useSession();
  
    const permissions = ((session?.user as any)?.permissions as string[]) || [];
  
    if (!permissions.includes("users")) {
      return (
        <div className="p-5">
          <h1>Unauthorized Access</h1>
        </div>
      );
    }

  const { id } = useParams();

  const [user, setUser] = useState<any>(null);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [isActive, setIsActive] = useState("active");

  const loadData = async () => {
    const response = await axios.get(`/api/authentication/signup/${id}`);
    setUser(response.data.data);
    // console.log(response.data);
    setSelectedPermissions(response.data.data.permissions || []);
    setIsActive(response.data.data.isActive || "active");
  };

  const savePermissions = async () => {
    try {
     await axios.patch(`/api/authentication/signup/${id}`, {
       permissions: selectedPermissions,
       isActive,
     });

      toast.success("Permissions Updated Successfully");
      loadData();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);


  return (
    <>
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Manage User Access</h1>

          <p className="text-muted-foreground">
            Control modules and permissions for this user.
          </p>
        </div>

        <div className="border rounded-xl p-6 shadow-sm bg-white">
          <h2 className="text-xl font-semibold mb-4">User Information</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">Name</p>
            <p className="font-medium">{user?.name}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-medium">{user?.email}</p>
          </div>
        </div>

        <div className="mt-5">
          <label className="text-sm text-gray-500">Account Status</label>

          <select
            value={isActive}
            onChange={(e) => setIsActive(e.target.value)}
            className="border rounded-md px-3 py-2 mt-1 w-full max-w-xs"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>
      <div className="border rounded-xl p-4 bg-green-50">
        <h3 className="font-semibold mb-3">Current Access</h3>

        {selectedPermissions.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {selectedPermissions.map((permission) => (
              <span
                key={permission}
                className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium"
              >
                {permission}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">No permissions assigned yet.</p>
        )}
      </div>

      <div className="border rounded-xl p-6 shadow-sm bg-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Permissions</h2>

          <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
            {selectedPermissions.length} Selected
          </span>
        </div>

        {/* <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
          {PERMISSIONS.map((permission) => (
            <label
              key={permission}
              className={`border rounded-lg p-4 cursor-pointer transition-all
        ${
          selectedPermissions.includes(permission)
            ? "border-blue-500 bg-blue-50"
            : "hover:bg-gray-50"
        }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={selectedPermissions.includes(permission)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedPermissions([
                        ...selectedPermissions,
                        permission,
                      ]);
                    } else {
                      setSelectedPermissions(
                        selectedPermissions.filter((p) => p !== permission),
                      );
                    }
                  }}
                />

                <span className="capitalize font-medium">{permission}</span>
              </div>
            </label>
          ))}
        </div> */}
      </div>
      <div className="border rounded-xl p-6 shadow-sm bg-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Permissions</h2>

          <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
            {selectedPermissions.length} Selected
          </span>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
          {PERMISSIONS.map((permission) => (
            <label
              key={permission}
              className={`border rounded-lg p-4 cursor-pointer transition-all
        ${
          selectedPermissions.includes(permission)
            ? "border-blue-500 bg-blue-50"
            : "hover:bg-gray-50"
        }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={selectedPermissions.includes(permission)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedPermissions([
                        ...selectedPermissions,
                        permission,
                      ]);
                    } else {
                      setSelectedPermissions(
                        selectedPermissions.filter((p) => p !== permission),
                      );
                    }
                  }}
                />

                <span className="capitalize font-medium">{permission}</span>
              </div>
            </label>
          ))}
        </div>
         <div className="flex justify-end">
        <Button size="lg" onClick={savePermissions} className="px-8">
          Save Changes
        </Button>
      </div>
      </div>
     
    </>
  );
}
