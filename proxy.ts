import { NextResponse, type NextRequest } from "next/server";

/* HTTP Basic auth for the admin area. Set ADMIN_USER and ADMIN_PASSWORD in Vercel.
   With no password set, the admin area is closed. */
export function proxy(req: NextRequest) {
  const user = process.env.ADMIN_USER || "admin";
  const pass = process.env.ADMIN_PASSWORD;
  const header = req.headers.get("authorization") || "";
  if (pass && header.startsWith("Basic ")) {
    const [u, p] = atob(header.slice(6)).split(":");
    if (u === user && p === pass) return NextResponse.next();
  }
  return new NextResponse(pass ? "Authentication required" : "Admin area is not configured", {
    status: 401,
    headers: pass ? { "WWW-Authenticate": 'Basic realm="SurgeonFinder admin"' } : {},
  });
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
