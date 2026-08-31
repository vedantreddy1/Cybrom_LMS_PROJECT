// /** Security response headers for SEO / hardening audits */
// export const SECURITY_HEADERS: Record<string, string> = {
//   "X-Frame-Options": "SAMEORIGIN",
//   "X-Content-Type-Options": "nosniff",
//   "Referrer-Policy": "strict-origin-when-cross-origin",
//   "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
//   "Content-Security-Policy":
//   "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.magicui.design https://connect.facebook.net; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https: http:; font-src 'self' data: https:; connect-src 'self' https:; media-src 'self' blob: https:; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",
//   "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
// };

// export function applySecurityHeaders(response: Response): void {
//   for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
//     response.headers.set(key, value);
//   }
// }
//  // "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.magicui.design; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https: http:; font-src 'self' data: https:; connect-src 'self' https:; media-src 'self' blob: https:; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",

/** Security response headers for SEO / hardening audits */
export const SECURITY_HEADERS: Record<string, string> = {
  "X-Frame-Options": "SAMEORIGIN",

  "X-Content-Type-Options": "nosniff",

  "Referrer-Policy": "strict-origin-when-cross-origin",

  "Strict-Transport-Security":
    "max-age=63072000; includeSubDomains; preload",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.magicui.design https://connect.facebook.net; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https: http:; font-src 'self' data: https:; connect-src 'self' https:; media-src 'self' blob: https:; frame-src 'self' https://www.google.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",
    
    "Permissions-Policy":
    "camera=(), microphone=(), geolocation=()",
  };
  
  export function applySecurityHeaders(response: Response): void {
    for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
      response.headers.set(key, value);
    }
  }
  // "Content-Security-Policy":
  //   "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.magicui.design https://connect.facebook.net; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https: http:; font-src 'self' data: https:; connect-src 'self' https:; media-src 'self' blob: https:; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",