"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function CreateGroupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");
    try {
      const response = await fetch("/api/admin/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, travelDate }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || "تعذر إنشاء المجموعة");
        setLoading(false);
        return;
      }
      setName("");
      setTravelDate("");
      setMessage("تم إنشاء المجموعة بنجاح");
      setLoading(false);
      router.refresh();
    } catch {
      setError("تعذر الاتصال بالخادم");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="group-name" className="text-sm font-bold">
            اسم المجموعة
          </label>
          <input
            id="group-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: مجموعة 1/11/2026"
            className="w-full rounded-xl border border-gts-blue/20 px-4 py-3 outline-none focus:border-gts-blue focus:ring-2 focus:ring-gts-blue/20"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="group-date" className="text-sm font-bold">
            تاريخ السفر
          </label>
          <input
            id="group-date"
            type="date"
            required
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="w-full rounded-xl border border-gts-blue/20 px-4 py-3 outline-none focus:border-gts-blue focus:ring-2 focus:ring-gts-blue/20"
          />
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-gts-red px-6 py-2.5 text-sm font-bold text-white transition hover:bg-gts-red-deep disabled:opacity-70"
      >
        {loading ? "جاري الحفظ..." : "إضافة مجموعة"}
      </button>
      {message ? <p className="text-sm text-emerald-700">{message}</p> : null}
      {error ? <p className="text-sm text-gts-red">{error}</p> : null}
    </form>
  );
}
