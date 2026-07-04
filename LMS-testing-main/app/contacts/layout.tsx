import { buildFallbackMetadata } from "@/lib/seoMetadata";
import ContactsShell from "./ContactsShell";

export async function generateMetadata() {
  return buildFallbackMetadata(
    "/contacts",
    "Contact Us",
    "Get in touch with Cybrom Technology. Visit our Bhopal branches or send us a message."
  );
}

export default function ContactsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ContactsShell>{children}</ContactsShell>;
}
