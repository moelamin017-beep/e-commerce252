import type { Metadata } from "next";

const FORGOT_PASSWORD_URL = "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Reset your password by requesting a reset email.",
};

async function requestPasswordReset(formData: FormData) {
  "use server";

  const email = formData.get("email");

  if (typeof email !== "string" || !email.trim()) {
    
    return;
  }

  await fetch(FORGOT_PASSWORD_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email: email.trim() }),
  });
}

export default function ForgetPasswordPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <section className="w-full max-w-md space-y-6 rounded-lg border bg-card p-8 shadow-sm">
        <header className="space-y-2 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Forgot your password?</h1>
          <p className="text-sm text-muted-foreground">
            Enter your email address and we&apos;ll send you a link to reset your password.
          </p>
        </header>

        <form action={requestPasswordReset} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="block w-full rounded-md border px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary"
              placeholder="you@example.com"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Send reset link
          </button>
        </form>

        <p className="text-xs text-muted-foreground text-center">
          If this email is registered, you&apos;ll receive a password reset link shortly.
        </p>
      </section>
    </main>
  );
}

