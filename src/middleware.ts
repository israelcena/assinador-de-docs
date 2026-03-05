import { auth } from "@/auth"

export default auth((req) => {
    const isLoggedIn = !!req.auth
    const isProtectedRoute = req.nextUrl.pathname.startsWith('/dashboard') || req.nextUrl.pathname.startsWith('/api/envelope')

    if (isProtectedRoute && !isLoggedIn) {
        return Response.redirect(new URL('/api/auth/signin', req.nextUrl.origin))
    }
})

export const config = {
    matcher: ['/((?!api/webhooks|_next/static|_next/image|favicon.ico).*)'],
}
