// import { AVAILABLE_SCHEMAS } from "./config";
// import { schemaRegistry } from "./registry";

// export function generateSchemas({
//   enabledSchemas,
//   matched,
//   faqData,
//   customSchemas,
// }: any) {
//   const schemas = [];

//   for (const schemaName of enabledSchemas || []) {
//     const generator = schemaRegistry[schemaName as keyof typeof schemaRegistry];

//     if (!generator) continue;

//     let schema = null;

//     switch (schemaName) {
//       case "course":
//         schema = generator(matched);
//         break;

//       case "faq":
//         schema = generator(faqData);
//         break;
//     }

//     const validSchemas = enabledSchemas.filter((schema: string) =>
//       AVAILABLE_SCHEMAS.includes(schema),
//     );

//     if (schema) {
//       schemas.push(schema);
//     }

//     if (Array.isArray(customSchemas)) {
//       schemas.push(...customSchemas);
//     }

//     console.log("Enabled:", enabledSchemas);

//     console.log(
//       "Generated:",
//       schemas.map((s: any) => s["@type"]),
//     );
//   }

//   return schemas;
// }

// lib/schema/index.ts

import { AVAILABLE_SCHEMAS } from "./config";
import { schemaRegistry } from "./registry";

export function generateSchemas({
  enabledSchemas = [],
  matched,
  faqData,
  customSchemas = [],
}: {
  enabledSchemas?: string[];
  matched?: any;
  faqData?: any[];
  customSchemas?: any[];
}) {
  const schemas: any[] = [];

  // Only allow registered schema names
 const validSchemas = enabledSchemas.filter((schema) =>
   AVAILABLE_SCHEMAS.some((item) => item.key === schema),
 );

  //   for (const schemaName of validSchemas) {
  //     const generator = schemaRegistry[schemaName as keyof typeof schemaRegistry];

  //     if (!generator) continue;

  //     let schema = null;

  //     switch (schemaName) {
  //       case "course":
  //         schema = (generator as any)(matched);
  //         break;

  //       case "faq":
  //         schema = (generator as any)(faqData);
  //         break;

  //       case "breadcrumb":
  //         schema = (generator as any)(matched);
  //         break;

  //       case "organization":
  //         schema = (generator as any)();
  //         break;
  //     }

  //     if (schema) {
  //       schemas.push(schema);
  //     }
  //   }
  for (const schemaName of validSchemas) {
    const config = schemaRegistry[schemaName as keyof typeof schemaRegistry];

    if (!config) continue;

    const data = config.getData({
      matched,
      faqData,
    });

    const schema = config.generator(data);

    if (schema) {
      schemas.push(schema);
    }
  }
  // Add custom schemas from MongoDB
  if (Array.isArray(customSchemas)) {
    schemas.push(...customSchemas);
  }

  console.log("Enabled Schemas:", enabledSchemas);

  console.log(
    "Generated Schemas:",
    schemas.map((s: any) => s?.["@type"]),
  );

  return schemas;
}
