
"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        window.location.href = "/";
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
              role: "customer",
            },
            emailRedirectTo:
              "https://craftlink-furnishings.vercel.app/auth",
          },
        });

        if (error) throw error;

        setMessage(
          "Registration successful! Please check your email to confirm your account."
        );
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#160d27] p-5">
      <div className="w-full max-w-md bg-[#251638] p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center text-yellow-400 mb-3">
          CraftLink Furnishings
        </h1>

        <p className="text-center text-gray-300 mb-8">
          {isLogin ? "Welcome Back" : "Create Your Account"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block mb-2">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Enter your full name"
                className="w-full p-3 rounded-lg bg-[#160d27] border border-gray-600 text-white"
              />
            </div>
          )}

          <div>
            <label className="block mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg bg-[#160d27] border border-gray-600 text-white"
            />
          </div>

          <div>
            <label className="block mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              placeholder="Enter your password"
              className="w-full p-3 rounded-lg bg-[#160d27] border border-gray-600 text-white"
            />
          </div>

          {message && (
            <p className="text-sm text-yellow-400 break-words">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-400 text-black font-bold p-3 rounded-lg disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : isLogin
              ? "Login"
              : "Create Account"}
          </button>
        </form>

        <p className="text-center text-gray-300 mt-6">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}
          {" "}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
            className="text-yellow-400 font-bold"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>

        <a
          href="/"
          className="block text-center text-gray-400 mt-6"
        >
          Back to Homepage
        </a>
      </div>
    </main>
  );
}
