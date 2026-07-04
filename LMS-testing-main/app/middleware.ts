// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { applySecurityHeaders } from "@/lib/securityHeaders";

export function middleware(req: NextRequest) {
  const res = NextResponse.next();

  applySecurityHeaders(res);

  // Disable caching for every request
  res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  res.headers.set("Pragma", "no-cache");
  res.headers.set("Expires", "0");

  // -----------------------------
  // ✅ PROTECT SPECIFIC API ROUTES ONLY
  // -----------------------------
  // Only protect admin and sensitive routes, not all API routes
  const protectedApiPaths = [
    "/api/admin",
    "/api/users",
    "/api/smartdashboard",
  ];
  
  const isProtectedPath = protectedApiPaths.some(path => 
    req.nextUrl.pathname.startsWith(path)
  );

  if (isProtectedPath) {
    const authHeader = req.headers.get("authorization");
    const token = req.cookies.get("auth_token")?.value;

    const bearerToken = authHeader?.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null;

    // If no valid token found → reject
    if (!bearerToken && !token) {
      const unauthorized = NextResponse.json(
        { error: "Unauthorized API access" },
        { status: 401 }
      );
      applySecurityHeaders(unauthorized);
      return unauthorized;
    }
  }

  return res;
}

// --------------------------------
// Apply middleware to all routes
// Except static assets
// --------------------------------
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
