"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DataTable } from "@/components/ui/data-table"; // ShadCN DataTable
import { ColumnDef } from "@tanstack/react-table"; // Column types for ShadCN DataTable

interface IContact {
  _id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message?: string;
  createdAt?: string;
}

export default function ContactPage() {
  const [contacts, setContacts] = React.useState<IContact[]>([]);
  const [loading, setLoading] = React.useState(true);

  const [form, setForm] = React.useState<IContact>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [editId, setEditId] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetchContacts();
  }, []);

  async function fetchContacts() {
    setLoading(true);
    const res = await fetch("/api/contact");
    const data = await res.json();
    if (data.success) setContacts(data.data);
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editId) {
      const res = await fetch(`/api/contact/${editId}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setContacts((prev) =>
          prev.map((c) => (c._id === editId ? data.data : c)),
        );
        setEditId(null);
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
        });
      }
    } else {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setContacts((prev) => [data.data, ...prev]);
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
        });
      }
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this contact?")) return;
    const res = await fetch(`/api/contact/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.success) setContacts((prev) => prev.filter((c) => c._id !== id));
  }

  function handleEdit(contact: IContact) {
    setEditId(contact._id || null);
    setForm(contact);
  }

  const columns: ColumnDef<IContact>[] = [
    { accessorKey: "firstName", header: "First Name" },
    { accessorKey: "lastName", header: "Last Name" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "phone", header: "Phone" },
    { accessorKey: "message", header: "Message" },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button size="sm" onClick={() => handleEdit(row.original)}>
            Edit
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => handleDelete(row.original._id!)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Contact CRUD</h2>

      {/* Form */}
      <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <div>
          <Label>First Name</Label>
          <Input
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Last Name</Label>
          <Input
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Email</Label>
          <Input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Phone</Label>
          <Input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
          />
        </div>
        <div className="md:col-span-2">
          <Label>Message</Label>
          <Input
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </div>
        <div className="md:col-span-2">
          <Button type="submit">{editId ? "Update" : "Add"} Contact</Button>
        </div>
      </form>

      {/* DataTable */}
      <DataTable columns={columns} data={contacts} />
    </div>
  );
}
