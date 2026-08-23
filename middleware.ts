import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// 🛑 Tell the bouncer which rooms are VIP only!
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)", // Locks down the dashboard and everything inside it
]);

// ✨ Notice the 'async' here and the 'await auth.protect()' below! ✨
export default clerkMiddleware(async (auth, req) => {
  // If someone tries to enter a VIP room, make sure they are logged in!
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});

// This is the default Clerk matcher that tells it which files to ignore (like images)
export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};