"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header, Footer } from "@/app/components/index";
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
      } else {
        router.push("/dashboard/overview"); // Redirect to dashboard on success
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative bg-linear-to-r from-blue-600 via-purple-600 to-indigo-700 text-white py-20 px-5 lg:px-32">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-extrabold mb-6 bg-linear-to-r from-white to-gray-200 bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="text-lg opacity-90">
            Sign in to access your dashboard and manage your content.
          </p>
        </div>
        <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>
      </section>

      {/* Login Form Section */}
      <section className="py-16 px-5 lg:px-32 bg-gray-50">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Sign In</h2>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              {/* USENAME */}
            <input
  type="email"
  id="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
  placeholder="Enter your email"
  className="
    w-full px-4 py-3 rounded-lg border
    bg-white dark:bg-gray-900
    text-gray-900 dark:text-gray-100
    placeholder-gray-400 dark:placeholder-gray-500
    border-gray-300 dark:border-gray-700
    focus:outline-none
    focus:ring-2 focus:ring-blue-500
    focus:border-transparent
    transition
  "
/>


            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              {/* PASSWORD */}
              <input
  type="password"
  id="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
  placeholder="Enter your password"
  className="
    w-full px-4 py-3 rounded-lg border
    bg-white dark:bg-gray-900
    text-gray-900 dark:text-gray-100
    placeholder-gray-400 dark:placeholder-gray-500
    border-gray-300 dark:border-gray-700
    focus:outline-none
    focus:ring-2 focus:ring-blue-500
    focus:border-transparent
    transition
  "
/>


            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link href="/auth/register" className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}