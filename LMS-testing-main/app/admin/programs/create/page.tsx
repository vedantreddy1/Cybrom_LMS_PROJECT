import CreateProgramForm from "@/components/admin/CreateProgramForm";

export default function CreateProgramPage() {
  return (
    <div className="mx-auto min-h-0 w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-8 space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Create program
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Add the program name and description, then optional subprograms and course types. Slugs are
          generated automatically when you submit.
        </p>
      </header>
      <CreateProgramForm />
    </div>
  );
}
