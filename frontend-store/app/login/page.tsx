"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "../lib/api";

export default function LoginPage() {
  const router = useRouter();

  // 🔐 Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.replace("/dashboard");
    }
  }, [router]);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await loginUser(form);
      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard"; // hard redirect = clean state
    } catch (err: any) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-[#F5F9FF]">
      
      {/* LEFT – FORM */}
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_20px_40px_rgba(11,60,93,0.15)] p-8">
          <h2 className="text-3xl font-bold mb-2">Sign in</h2>
          <p className="text-gray-500 mb-6">
            Welcome back! Please login to your account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input
                name="email"
                onChange={handleChange}
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7AE0]"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Password</label>
              <input
                type="password"
                name="password"
                onChange={handleChange}
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7AE0]"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-[#0B3C5D] hover:bg-[#082F49] text-white py-3 rounded-lg font-semibold transition"
            >
              Sign In
            </button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-6">
            Don’t have an account?{" "}
            <a href="/register" className="text-[#1F7AE0] font-semibold">
              Sign up
            </a>
          </p>
        </div>
      </div>

      {/* RIGHT – BACKGROUND IMAGE */}
      <div
        className="hidden md:flex items-center justify-center bg-cover bg-center relative"
        style={{ backgroundImage: "url('/loginbck.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#0B3C5D]/40"></div>
      </div>
    </div>
  );
}
