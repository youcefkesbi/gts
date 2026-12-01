"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(
          data.error ||
            (response.status === 503
              ? "تسجيل الدخول غير متاح حالياً"
              : "فشل تسجيل الدخول"),
        );
        setLoading(false);
        return;
      }
      router.refresh();
    } catch {
      setError("تعذر الاتصال بالخادم");
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto w-full max-w-md space-y-5 rounded-2xl border border-gts-blue/15 bg-white/90 p-6 shadow-xl shadow-gts-blue/10"
    >
      <div>
        <h1 className="text-2xl font-extrabold text-gts-blue-deep">
          دخول الإدارة
        </h1>
        <p className="mt-2 text-sm text-gts-muted">
          أدخل كلمة مرور الموظفين للوصول إلى التقييمات والمجموعات.
        </p>
      </div>
      <div className="space-y-2">
        <label htmlFor="password" className="text-sm font-bold text-gts-ink">
          كلمة المرور
        </label>
        <input
          id="password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-gts-blue/20 px-4 py-3 outline-none focus:border-gts-blue focus:ring-2 focus:ring-gts-blue/20"
        />
      </div>
      {error ? <p className="text-sm text-gts-red">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-gts-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-gts-blue-deep disabled:opacity-70"
      >
        {loading ? "جاري التحقق..." : "دخول"}
      </button>
    </form>
  );
}
