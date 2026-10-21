import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// 🛑 Tell the bouncer which rooms are VIP only!
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)", // Locks down the dashboard and everything inside it
]);

export default clerkMiddleware(async (auth, req) => {
  // If someone tries to enter a VIP room, make sure they are logged in!
  if (isProtectedRoute(req)) {
    await auth.protect();
  }

  const url = req.nextUrl;
  const hostname = req.headers.get("host") || "";

  // 1. Check for manual tenant query param override (e.g. ?tenant=acme)
  let tenant: string | null = url.searchParams.get("tenant")?.toLowerCase() || null;

  // 2. If not specified via query, parse from subdomain
  if (!tenant) {
    const domainWithoutPort = hostname.split(":")[0];
    const subdomains = domainWithoutPort.split(".");

    // Handle localhost (e.g. alpha.localhost:3000) or public subdomains (alpha.finpulse.com, alpha.finpulse-saas-five.vercel.app)
    if (
      (subdomains.length === 2 && subdomains[1] === "localhost") ||
      (subdomains.length >= 3 && subdomains[0] !== "www" && subdomains[0] !== "finpulse-saas-five")
    ) {
      tenant = subdomains[0].toLowerCase();
    }
  }

  const requestHeaders = new Headers(req.headers);
  if (tenant) {
    requestHeaders.set("x-tenant", tenant);
  }

  // 3. If visiting the root "/" on a tenant subdomain, rewrite seamlessly to the tenant portal /[tenant]
  if (tenant && url.pathname === "/") {
    const rewriteUrl = new URL(`/${tenant}`, req.url);
    return NextResponse.rewrite(rewriteUrl, {
      request: {
        headers: requestHeaders,
      },
    });
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
