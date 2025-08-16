import { useState } from "react";
import { Link } from "react-router-dom";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: call your backend to send reset email
    setSent(true);
  }

  return (
    <div className="min-h-dvh flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 shadow-sm p-6 md:p-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Reset password
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          Enter the email associated with your account and we’ll send you a link to reset your password.
        </p>

        {sent ? (
          <div className="space-y-6">
            <div className="rounded-xl bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-900 text-green-800 dark:text-green-200 p-4 text-sm">
              If an account exists for <span className="font-medium">{email}</span>, a reset link has been sent.
            </div>
            <Link
              to="/"
              className="inline-flex items-center justify-center w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-2 font-medium transition-colors"
            >
              Back to sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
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

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-2 font-medium transition-colors"
            >
              Send reset link
            </button>

            <div className="text-sm text-gray-600 dark:text-gray-400 text-center">
              Remembered it?{" "}
              <Link to="/" className="text-blue-600 dark:text-blue-400 hover:underline">
                Back to sign in
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
