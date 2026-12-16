
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function AuthPage() {
  const router = useRouter();

  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        setMessage(
          "Account created! Check your email to confirm your account."
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        setMessage("Login successful!");
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#160d27] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-yellow-600/40 bg-[#241536] p-8 shadow-2xl">
        <h1 className="mb-2 text-center text-3xl font-bold text-yellow-400">
          CraftLink Furnishings
        </h1>

        <p className="mb-8 text-center text-gray-300">
          {mode === "login"
            ? "Welcome back! Sign in to your account."
            : "Create your CraftLink account."}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-white">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-600 bg-[#160d27] p-3 text-white outline-none focus:border-yellow-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-600 bg-[#160d27] p-3 text-white outline-none focus:border-yellow-400"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-yellow-500 p-3 font-bold text-[#160d27] transition hover:bg-yellow-400 disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
              ? "Login"
              : "Create Account"}
          </button>
        </form>

        {message && (
          <p className="mt-5 text-center text-sm text-yellow-300">
            {message}
          </p>
        )}

        <p className="mt-6 text-center text-sm text-gray-300">
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setMessage("");
            }}
            className="font-bold text-yellow-400 hover:underline"
          >
            {mode === "login" ? "Sign Up" : "Login"}
          </button>
        </p>

        <button
          type="button"
          onClick={async () => {
            if (!email) {
              setMessage("Enter your email address first.");
              return;
            }

            const { error } =
              await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/auth/reset-password`,
              });

            setMessage(
              error ? error.message : "Password reset email sent. Check your inbox."
            );
          }}
          className="mt-4 block w-full text-center text-sm text-yellow-400 hover:underline"
        >
          Forgot Password?
        </button>
      </div>
    </main>
  );
}
