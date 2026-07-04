import Link from "next/link";

export default function NewsletterAdminPage() {
  return (
    <main className="p-6 max-w-6xl mx-auto">
      <section className="mb-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold">Newsletter Subscribers</h1>
            <p className="text-sm text-muted-foreground">
              This admin page is available. Add newsletter subscriber management here when ready.
            </p>
          </div>
          <Link href="/admin" className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
            Back to Admin
          </Link>
        </div>
      </section>

      <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-xl font-medium">Newsletter page is live</h2>
        <p className="mt-3 text-sm text-slate-600">
          The route <code>/admin/newsletter</code> now exists. If you want, I can also wire it to the newsletter subscriber model and list.
        </p>
      </div>
    </main>
  );
}
