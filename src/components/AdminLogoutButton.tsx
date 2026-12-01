"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminLogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={logout}
      disabled={loading}
      className="rounded-full border border-gts-blue/25 px-4 py-2 text-sm font-medium text-gts-blue-deep transition hover:bg-gts-blue/5 disabled:opacity-60"
    >
      {loading ? "..." : "خروج"}
    </button>
  );
}
