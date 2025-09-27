import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Protect these pages: profile, create, edit
const protectedRoutes = ["/profile","/post/create","/post/edit"];

// Auth page (login/register) that logged-in users should not see
const authPageRoutes = ["/auth"];

export async function middleware(request: NextRequest) {
  const session = getSessionCookie(request); // check Better-Auth cookie
  const { pathname } = request.nextUrl; 
 

  // 1️⃣ Protected routes: If user not logged in → redirect to /auth
  if (protectedRoutes.some((route) => pathname.startsWith(route)) && !session) {
    return NextResponse.redirect(new URL("/auth", request.url));
  }

  // 2️⃣ If user is logged in and tries to go to auth/login page → redirect to /
  if (authPageRoutes.some((route) => pathname.startsWith(route)) && session) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 3️⃣ Otherwise, allow request
  return NextResponse.next();
}

// Apply middleware only to these paths
export const config = {
  runtime: "nodejs",
  matcher: [
    "/profile/:path*",    // protect /profile and subroutes
    "/post/create",       // protect post creation
    "/post/edit/:path*",  // protect post edit and subroutes
    "/auth"  ,
               // guard login/register page
  ],
};