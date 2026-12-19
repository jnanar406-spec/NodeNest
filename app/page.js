
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter your email and password.");
      return;
    }

    const userData = {
      name: email.split("@")[0],
      email: email.trim(),
    };

    login(userData);

    sessionStorage.setItem("isLoggedIn", "true");

    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-green-50 p-6">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-700">
            NoteNest
          </h1>
          <p className="text-gray-500 mt-2">
            Learn together. Share knowledge.
          </p>
        </div>

        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Welcome Back!
        </h2>

        <p className="text-gray-500 mb-6">
          Login to continue your learning journey.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 outline-none focus:border-green-600"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 outline-none focus:border-green-600"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Student Notes Sharing Platform
        </p>
      </div>
    </main>
  );
}
