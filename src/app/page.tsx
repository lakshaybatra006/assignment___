"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const endpoint = isSignUp ? "/api/auth/signup" : "/api/auth/login";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      if (isSignUp) {
        setMessage("Account created successfully! Switching to Login...");
        setIsSignUp(false);
        setPassword("");
      } else {
        // Successful login securely redirects the applicant straight to setup configuration
        router.push("/setup");
      }
    } catch (err: any) {
      setError(err.message || "Connection refused by authentication server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-gray-800 rounded-2xl border border-gray-700 shadow-2xl p-8 space-y-6">
        
        {/* Header Block */}
        <div className="text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-white bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
            AI Interviewer
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Practice deep, voice-only adaptive mock technical and behavioral interviews.
          </p>
        </div>

        {/* Dynamic State Alerts */}
        {error && (
          <div className="bg-red-900/40 border border-red-500 text-red-200 text-sm p-3 rounded-lg text-center font-medium animate-pulse">
            {error}
          </div>
        )}
        {message && (
          <div className="bg-emerald-900/40 border border-emerald-500 text-emerald-200 text-sm p-3 rounded-lg text-center font-medium">
            {message}
          </div>
        )}

        {/* Input Interface */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-200"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-900/20 disabled:opacity-50 disabled:cursor-not-allowed text-center"
          >
            {loading ? "Processing Secure Request..." : isSignUp ? "Create Account" : "Sign In to Workspace"}
          </button>
        </form>

        {/* Toggle Switch Wrapper */}
        <div className="text-center pt-2 border-t border-gray-700/60">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError("");
              setMessage("");
            }}
            className="text-sm text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
          >
            {isSignUp ? "Already registered? Log in here" : "Don't have an account? Sign up here"}
          </button>
        </div>

      </div>
    </main>
  );
}