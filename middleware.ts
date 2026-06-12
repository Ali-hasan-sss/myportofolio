import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

async function verifyToken(token: string): Promise<boolean> {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret === "your-secret-key") return false;

  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("authToken")?.value;
  const pathname = request.nextUrl.pathname;
  const isLoginPage = pathname === "/dashboard/login";

  if (token && isLoginPage) {
    const valid = await verifyToken(token);
    if (valid) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    const response = NextResponse.next();
    response.cookies.delete("authToken");
    return response;
  }

  if (!isLoginPage && pathname.startsWith("/dashboard")) {
    if (!token) {
      return NextResponse.redirect(new URL("/dashboard/login", request.url));
    }

    const valid = await verifyToken(token);
    if (!valid) {
      const response = NextResponse.redirect(
        new URL("/dashboard/login", request.url)
      );
      response.cookies.delete("authToken");
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard", "/dashboard/:path*"],
};
