import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// Create handler
const handler = NextAuth(authOptions);

// Export for GET and POST requests
export { handler as GET, handler as POST };
