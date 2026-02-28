import type { Metadata } from "next";

const RESET_PASSWORD_URL = "https://ecommerce.routemisr.com/api/v1/auth/resetPassword";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Choose a new password for your account.",
};

async function resetPassword(formData: FormData) {
  "use server";

  const email = formData.get("email");
  const newPassword = formData.get("newPassword");

  if (typeof email !== "string" || !email.trim()) {
    return;
  }

  if (typeof newPassword !== "string" || !newPassword.trim()) {
    return;
  }

  await fetch(RESET_PASSWORD_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: email.trim(),
      newPassword: newPassword.trim(),
    }),
  });
}

export default function ResetPasswordPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <section className="w-full max-w-md space-y-6 rounded-lg border bg-card p-8 shadow-sm">
        <header className="space-y-2 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Reset your password</h1>
          <p className="text-sm text-muted-foreground">
            Enter your email and a new password to reset your account.
          </p>
        </header>

        <form action={resetPassword} className="space-y-4">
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

          <div className="space-y-2">
            <label htmlFor="newPassword" className="block text-sm font-medium">
              New password
            </label>
            <input
              id="newPassword"
              name="newPassword"
              type="password"
              required
              minLength={6}
              className="block w-full rounded-md border px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary"
              placeholder="Enter a strong password"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Update password
          </button>
        </form>

        <p className="text-xs text-muted-foreground text-center">
          Your password will be updated if the email and data are valid.
        </p>
      </section>
    </main>
  );
}

