"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
    }
  }, [router]);

  <button
  onClick={() => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }}
  style={{ marginTop: "20px", padding: "10px" }}
>
  Logout
</button>


  return (
    <main style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>
        🧑‍💼 Dashboard
      </h1>

      <p style={{ marginTop: "12px" }}>
        You are logged in.
      </p>
    </main>
  );
}
