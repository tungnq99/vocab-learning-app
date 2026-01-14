
import { type NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) =>
                        request.cookies.set(name, value)
                    );

                    supabaseResponse = NextResponse.next({
                        request,
                    });

                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    );
                },
            },
        }
    );

    // IMPORTANT: Avoid writing any logic between createServerClient and
    // supabase.auth.getUser(). A simple mistake could make it very hard to debug
    // issues with users being randomly logged out.

    const {
        data: { user },
    } = await supabase.auth.getUser();

    const path = request.nextUrl.pathname;

    // 1. Routes accessible only to GUESTS (Login, Register)
    const isAuthRoute = path.startsWith('/login') || path.startsWith('/register');

    // 2. Routes accessible only to AUTHENTICATED users (Dashboard, Learn, etc.)
    // We assume everything not public is protected, or explicit list.
    // Explicit check is safer.
    const isProtectedRoute =
        path.startsWith('/dashboard') ||
        path.startsWith('/learn') ||
        path.startsWith('/settings') ||
        path === '/'; // Assuming home redirects to dashboard if logged in, or landing page if not. Let's keep / public actually.

    const isOnboardingRoute = path.startsWith('/onboarding');

    // --- LOGIC ---

    // A. Authenticated User Logic
    if (user) {
        const isProfileComplete = user.user_metadata?.profile_completed === true;

        // A1. If Profile INCOMPLETE -> Redirect to Onboarding
        // But allow them to stay on /onboarding
        if (!isProfileComplete && !isOnboardingRoute && !path.startsWith('/api')) {
            return NextResponse.redirect(new URL('/onboarding', request.url));
        }

        // A2. If Profile COMPLETE
        if (isProfileComplete) {
            // If trying to access Auth Routes or Onboarding -> Redirect Dashboard
            if (isAuthRoute || isOnboardingRoute) {
                return NextResponse.redirect(new URL('/dashboard', request.url));
            }
        }
    }

    // B. Guest User Logic
    else {
        // B1. If trying to access Protected Routes or Onboarding -> Redirect Login
        if (isProtectedRoute || isOnboardingRoute) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    return supabaseResponse;
}
