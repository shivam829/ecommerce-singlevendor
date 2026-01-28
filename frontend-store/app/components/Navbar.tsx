"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const syncAuth = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    syncAuth();
    window.addEventListener("storage", syncAuth);

    return () => window.removeEventListener("storage", syncAuth);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login"; // full reset
  };

  return (
    <nav className="w-full bg-[#0B3C5D] text-white px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-xl font-bold">
        E-Commerce
      </Link>

      <div className="flex items-center gap-6">
        {!isLoggedIn ? (
          <>
            <Link href="/login">Login</Link>
            <Link
              href="/register"
              className="bg-white text-[#0B3C5D] px-4 py-2 rounded-lg font-semibold"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <>
            <Link href="/dashboard">Dashboard</Link>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
