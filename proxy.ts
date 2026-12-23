import { auth } from "@/auth";

export const proxy = auth((req) => {
    const isLoggedIn = !!req.auth;
    const isDashboard = req.nextUrl.pathname.startsWith("/dashboard");

    if (!isLoggedIn && isDashboard) {
        return Response.redirect(new URL("/login", req.nextUrl));
    }
});

export const config = {
    matcher: ["/dashboard/:path*"]
}