
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo:
              "https://craftlink-furnishings.vercel.app/auth",
          },
        });

        if (error) throw error;

        setMessage(
          "Account created! Please check your email to confirm your account."
        );
      } else {
        const { error } =
          await supabase.auth.signInWithPassword({
            email,
            password,
          });

        if (error) throw error;

        router.push("/");
        router.refresh();
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  const gold = "#e7bd65";

  return (
    <main style={{
      minHeight: "100vh",
      background: "radial-gradient(circle at top, #43265f, #160d27 65%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "Georgia, serif",
      color: "#fff",
      boxSizing: "border-box",
    }}>

      <div style={{
        width: "100%",
        maxWidth: "440px",
        background: "linear-gradient(145deg, #302044, #21132f)",
        border: "1px solid rgba(231,189,101,0.55)",
        borderRadius: "22px",
        padding: "36px 26px",
        boxShadow: "0 25px 70px rgba(0,0,0,0.45)",
        boxSizing: "border-box",
      }}>

        <div style={{
          textAlign: "center",
          marginBottom: "30px",
        }}>
          <div style={{
            width: "65px",
            height: "65px",
            border: `2px solid ${gold}`,
            borderRadius: "18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 18px",
            color: gold,
            fontSize: "30px",
            fontWeight: "bold",
          }}>
            C
          </div>

          <h1 style={{
            color: gold,
            fontSize: "30px",
            margin: "0",
            lineHeight: 1.2,
          }}>
            CraftLink
          </h1>

          <h2 style={{
            color: "#fff",
            fontSize: "24px",
            margin: "5px 0",
          }}>
            Furnishings
          </h2>

          <p style={{
            color: "#c9bdd5",
            fontSize: "13px",
            letterSpacing: "2px",
            marginTop: "12px",
          }}>
            LUXURY FURNITURE MARKETPLACE
          </p>
        </div>

        <div style={{
          background: "#180f25",
          padding: "5px",
          borderRadius: "12px",
          display: "flex",
          marginBottom: "25px",
        }}>
          {["login", "signup"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setMode(item);
                setMessage("");
              }}
              style={{
                flex: 1,
                padding: "13px",
                border: "none",
                borderRadius: "9px",
                background: mode === item ? gold : "transparent",
                color: mode === item ? "#21132f" : "#c9bdd5",
                fontWeight: "bold",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              {item === "login" ? "LOGIN" : "SIGN UP"}
            </button>
          ))}
        </div>

        <h3 style={{
          fontSize: "23px",
          marginBottom: "8px",
          color: "#fff",
        }}>
          {mode === "login"
            ? "Welcome Back"
            : "Create Your Account"}
        </h3>

        <p style={{
          color: "#c9bdd5",
          fontSize: "14px",
          marginBottom: "25px",
        }}>
          {mode === "login"
            ? "Sign in to explore premium furnishings."
            : "Join our exclusive furniture marketplace."}
        </p>

        <form onSubmit={handleSubmit}>

          <label style={{
            display: "block",
            marginBottom: "9px",
            color: gold,
            fontSize: "14px",
          }}>
            Email Address
          </label>

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "10px",
              border: "1px solid #715b85",
              background: "#160d27",
              color: "#fff",
              fontSize: "15px",
              boxSizing: "border-box",
              outline: "none",
            }}
          />

          <label style={{
            display: "block",
            marginBottom: "9px",
            color: gold,
            fontSize: "14px",
          }}>
            Password
          </label>

          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              style={{
                width: "100%",
                padding: "15px",
                paddingRight: "65px",
                borderRadius: "10px",
                border: "1px solid #715b85",
                background: "#160d27",
                color: "#fff",
                fontSize: "15px",
                boxSizing: "border-box",
                outline: "none",
              }}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "12px",
                top: "14px",
                background: "none",
                border: "none",
                color: gold,
                cursor: "pointer",
              }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "16px",
              marginTop: "26px",
              borderRadius: "10px",
              border: "none",
              background: `linear-gradient(90deg, #d5a64d, #f3d58b)`,
              color: "#21132f",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading
              ? "PLEASE WAIT..."
              : mode === "login"
                ? "SIGN IN"
                : "CREATE ACCOUNT"}
          </button>
        </form>

        {message && (
          <p style={{
            marginTop: "20px",
            padding: "13px",
            borderRadius: "9px",
            background: "#160d27",
            color: gold,
            fontSize: "13px",
            lineHeight: 1.6,
            textAlign: "center",
            overflowWrap: "anywhere",
          }}>
            {message}
          </p>
        )}

        <p style={{
          textAlign: "center",
          color: "#c9bdd5",
          fontSize: "13px",
          marginTop: "28px",
        }}>
          By continuing, you agree to use CraftLink
          Furnishings responsibly.
        </p>

        <div style={{
          height: "1px",
          background: "rgba(231,189,101,0.3)",
          margin: "20px 0",
        }} />

        <p style={{
          textAlign: "center",
          color: gold,
          fontSize: "12px",
          letterSpacing: "1px",
        }}>
          PREMIUM FURNITURE. EXCEPTIONAL LIVING.
        </p>

      </div>
    </main>
  );
}
