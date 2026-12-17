import { useState } from "react";
import { Lock, LogIn, Mail } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { adminLogin } from "@/lib/server-fns";
import { safeReturnTo } from "@/lib/authReturnTo";

export function LoginPage() {
  const returnTo = safeReturnTo();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await adminLogin({ data: { email, password } });
      if (!result?.ok) {
        setError(result?.message || "Invalid email or password.");
        setBusy(false);
        return;
      }
      window.location.assign(returnTo || "/admin/inbox");
    } catch (err) {
      setError(err?.message || "Sign in failed. Please try again.");
      setBusy(false);
    }
  }

  return (
    <AuthLayout icon={Lock} title="Owner sign in" subtitle="Private access to your portfolio dashboard." footer="This area is restricted to the site owner.">
      <AuthError>{error}</AuthError>
      <form onSubmit={submit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="admin-email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="admin-email" type="email" autoComplete="username" autoFocus required maxLength={200} value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 pl-10" placeholder="owner@example.com" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="admin-password">Password</Label>
          <Input id="admin-password" type="password" autoComplete="current-password" required maxLength={200} value={password} onChange={(event) => setPassword(event.target.value)} className="h-12" placeholder="Enter your password" />
        </div>
        <SubmitButton busy={busy} busyLabel="Signing in...">
          <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
          Sign in
        </SubmitButton>
      </form>
    </AuthLayout>
  );
}
