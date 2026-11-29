# Clerk Authentication

Use Clerk for every authentication and current-user concern in this app.

## Required behavior

- Wrap the application in `ClerkProvider` in `app/layout.tsx`.
- Do not add NextAuth, Auth.js, custom passwords, custom session cookies, or another authentication provider.
- Do not store Clerk secrets or session tokens in client components or source files.
- Read the authenticated user only through Clerk server helpers or Clerk client hooks/components.
- Keep Clerk environment variables in `.env.local` or the deployment environment.

## Sign-in and sign-up modals

- Every sign-in entry point must use `SignInButton` with `mode="modal"`.
- Every sign-up entry point must use `SignUpButton` with `mode="modal"`.
- Render the buttons inside `Show when="signed-out"` (or equivalent Clerk state) rather than always rendering auth actions.
- Do not navigate to `/sign-in` or `/sign-up`, and do not mount `<SignIn />` or `<SignUp />` as the normal application flow.
- Standalone catch-all auth pages may exist only for a documented fallback; do not make them the primary sign-in or sign-up entry point.

```tsx
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

<SignInButton mode="modal">
  <Button type="button" variant="outline">Sign in</Button>
</SignInButton>

<SignUpButton mode="modal">
  <Button type="button">Sign up</Button>
</SignUpButton>
```

## `/dashboard` protection

`/dashboard` and every route below it are protected. In a Server Component, Layout, Route Handler, or Server Action that is part of the dashboard, enforce authentication with Clerk:

```tsx
import { auth } from "@clerk/nextjs/server";

export default async function DashboardLayout({
  children,
}: LayoutProps<"/dashboard">) {
  await auth.protect();
  return children;
}
```

The layout check must remain the source of truth for all `/dashboard/**` pages. Do not rely only on a hidden link or client-side redirect. If a dashboard operation also requires authorization, extend the check with the appropriate Clerk role or permission; do not create a separate authorization mechanism.

Keep `clerkMiddleware()` configured in `proxy.ts` and preserve Clerk's matcher so Clerk can authenticate requests. Route-match helpers are deprecated in the installed Clerk version; prefer `auth.protect()` in the dashboard layout or each protected resource over new `createRouteMatcher` usage.

## Homepage redirect

The homepage is public for signed-out users. In `app/page.tsx`, check Clerk auth on the server and redirect signed-in users to `/dashboard`:

```tsx
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }

  // Public homepage content
}
```

Do not implement this redirect with a password/session library or a client-only cookie check.

## Validation

- Confirm every sign-in and sign-up entry point opens its Clerk modal for signed-out users.
- Confirm signed-in users visiting `/` are redirected to `/dashboard`.
- Confirm signed-out users cannot render `/dashboard/**` and are redirected or rejected by Clerk.
- Confirm no auth implementation or secret appears outside Clerk packages and environment configuration.
