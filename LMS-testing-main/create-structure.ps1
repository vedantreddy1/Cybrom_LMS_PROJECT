# Create directories
$paths = @(
    "app/api/programs/[slug]/subprograms/[subslug]/types/[typeslug]",
    "app/programs/[program]/[subprogram]/[type]",
    "app/admin/dashboard",
    "app/admin/programs/[slug]/subprograms/[subslug]/types/[typeslug]",
    "app/admin/users",
    "components/ui",
    "lib",
    "models",
    "schemas",
    "types",
    "store",
    "utils"
)

foreach ($path in $paths) {
    New-Item -ItemType Directory -Path $path -Force | Out-Null
}

# Create files
$files = @(
    "app/api/programs/route.ts",
    "app/api/programs/[slug]/route.ts",
    "app/api/programs/[slug]/subprograms/route.ts",
    "app/api/programs/[slug]/subprograms/[subslug]/route.ts",
    "app/api/programs/[slug]/subprograms/[subslug]/types/route.ts",
    "app/api/programs/[slug]/subprograms/[subslug]/types/[typeslug]/route.ts",

    "app/programs/[program]/page.tsx",
    "app/programs/[program]/[subprogram]/page.tsx",
    "app/programs/[program]/[subprogram]/[type]/page.tsx",

    "app/admin/layout.tsx",
    "app/admin/dashboard/page.tsx",
    "app/admin/programs/page.tsx",
    "app/admin/programs/[slug]/page.tsx",
    "app/admin/programs/[slug]/subprograms/page.tsx",
    "app/admin/programs/[slug]/subprograms/[subslug]/page.tsx",
    "app/admin/programs/[slug]/subprograms/[subslug]/types/page.tsx",
    "app/admin/programs/[slug]/subprograms/[subslug]/types/[typeslug]/page.tsx",
    "app/admin/users/page.tsx",

    "lib/db.ts",
    "lib/queries.ts",
    "models/Program.ts",
    "schemas/program-schema.ts",
    "types/program.ts",
    "store/admin-store.ts",
    "utils/slugify.ts"
)

foreach ($file in $files) {
    New-Item -ItemType File -Path $file -Force | Out-Null
}
