import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

type SignupProps = {
  onLogin: () => void; // reuse to enter app after mock sign-up
};

export default function Signup({ onLogin }: SignupProps) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (pw !== pw2) {
      setError("Passwords do not match.");
      return;
    }
    if (pw.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setBusy(true);
    // TODO: replace with real sign-up (API call)
    await new Promise((r) => setTimeout(r, 700));
    onLogin();
  }

  return (
    // Centered; trimmed paddings so the card height stays under the viewport (no scroll)
    <div className="min-h-dvh flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-3 py-3">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 shadow-sm p-4">
        <h1 className="text-[22px] font-bold text-gray-900 dark:text-gray-100 mb-1">
          Create your account
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          Start your dashboard in a few clicks
        </p>

        {/* Social sign up options (vertical, compact) */}
        <div className="flex flex-col gap-2 mb-3">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            onClick={() => onLogin()} // TODO: connect Google OAuth
          >
            <GoogleIcon className="w-4 h-4" />
            Sign up with Google
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-[#1877F2] text-white px-3 py-1.5 text-sm hover:opacity-95 transition-opacity"
            onClick={() => onLogin()} // TODO: connect Facebook OAuth
          >
            <FacebookIcon className="w-4 h-4" />
            Sign up with Facebook
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-black text-white px-3 py-1.5 text-sm hover:opacity-95 transition-opacity"
            onClick={() => onLogin()} // TODO: connect Apple
          >
            <AppleIcon className="w-4 h-4" />
            Sign up with Apple
          </button>
        </div>

        {/* Compact divider */}
        <div className="relative my-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200 dark:border-gray-700" />
          </div>
          <div className="relative flex justify-center text-[11px] leading-none">
            <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
              or sign up with email
            </span>
          </div>
        </div>

        {/* Form (tight spacing) */}
        <form onSubmit={handleSubmit} className="space-y-3">
          {error && (
            <div className="rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-200 p-2.5 text-xs">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPw ? "text" : "password"}
                autoComplete="new-password"
                required
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 pr-10 px-3 py-2 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="At least 8 characters"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                aria-label={showPw ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="password2"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Confirm password
            </label>
            <div className="relative">
              <input
                id="password2"
                type={showPw2 ? "text" : "password"}
                autoComplete="new-password"
                required
                value={pw2}
                onChange={(e) => setPw2(e.target.value)}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 pr-10 px-3 py-2 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Repeat your password"
              />
              <button
                type="button"
                onClick={() => setShowPw2((s) => !s)}
                aria-label={showPw2 ? "Hide confirm password" : "Show confirm password"}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                {showPw2 ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-2 font-medium transition-colors"
          >
            {busy ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 dark:text-blue-400 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

/** --- Minimal brand icons (inline SVGs) --- */
function GoogleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.4-1.6 4.1-5.4 4.1-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.7 3.3 14.6 2.4 12 2.4 6.9 2.4 2.8 6.5 2.8 11.6S6.9 20.8 12 20.8c6.2 0 8.6-4.3 8.6-6.5 0-.4 0-.7-.1-1H12z"/>
    </svg>
  );
}
function FacebookIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M22 12.06C22 6.48 17.52 2 11.94 2S2 6.48 2 12.06c0 4.99 3.65 9.13 8.43 9.94v-7.03H7.9v-2.9h2.53V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22c4.78-.81 8.43-4.95 8.43-9.94z"/>
    </svg>
  );
}
function AppleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M16.36 1.64c0 1.14-.46 2.25-1.19 3.05-.76.83-2.02 1.47-3.12 1.38-.14-1.09.4-2.25 1.19-3.06.78-.86 2.15-1.48 3.12-1.37zM20.5 17.07c-.55 1.28-.82 1.85-1.53 2.98-1 1.53-2.42 3.43-4.16 3.45-1.56.02-1.97-1-4.11-1-2.14 0-2.61.98-4.17 1-1.73.03-3.05-1.66-4.05-3.19C.57 17.38.1 13.61 1.67 11.3c1.15-1.68 2.99-2.66 4.72-2.66 1.76 0 2.87.9 4.33.9 1.43 0 2.3-.9 4.33-.9 1.53 0 3.16.83 4.3 2.25-3.79 2.07-3.18 7.48.85 8.18z"/>
    </svg>
  );
}
