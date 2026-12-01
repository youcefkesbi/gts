"use client";

import { FormEvent, useState } from "react";
import type { Question, TravelGroup } from "@/lib/queries";

type Props = {
  groups: TravelGroup[];
  questions: Question[];
};

export function FeedbackForm({ groups, questions }: Props) {
  const [groupId, setGroupId] = useState("");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setMessage("");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          groupId: Number(groupId),
          answers: questions.map((q) => ({
            questionId: q.id,
            answerText: answers[q.id] ?? "",
          })),
        }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(data.error || "تعذر إرسال التقييم");
        return;
      }
      setStatus("done");
      setMessage("شكرًا لكم، تم حفظ تقييمكم بنجاح.");
      setAnswers({});
      setGroupId("");
    } catch {
      setStatus("error");
      setMessage("حدث خطأ في الاتصال، حاول مرة أخرى.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto w-full max-w-3xl space-y-6"
      noValidate
    >
      <div className="space-y-2">
        <label htmlFor="group" className="block text-sm font-bold text-gts-ink">
          اختر مجموعتك
        </label>
        <select
          id="group"
          required
          value={groupId}
          onChange={(e) => setGroupId(e.target.value)}
          className="w-full rounded-xl border border-gts-blue/20 bg-white px-4 py-3 text-gts-ink outline-none transition focus:border-gts-blue focus:ring-2 focus:ring-gts-blue/20"
        >
          <option value="">— اختر المجموعة —</option>
          {groups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-5">
        {questions.map((question, index) => (
          <div key={question.id} className="space-y-2">
            <label
              htmlFor={`q-${question.id}`}
              className="block text-sm font-bold text-gts-ink"
            >
              <span className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gts-blue text-xs text-white">
                {index + 1}
              </span>
              {question.text_ar}
            </label>
            <textarea
              id={`q-${question.id}`}
              required
              rows={3}
              maxLength={2000}
              value={answers[question.id] ?? ""}
              onChange={(e) =>
                setAnswers((prev) => ({
                  ...prev,
                  [question.id]: e.target.value,
                }))
              }
              placeholder="اكتب رأيك هنا..."
              className="w-full resize-y rounded-xl border border-gts-blue/20 bg-white px-4 py-3 text-gts-ink outline-none transition focus:border-gts-blue focus:ring-2 focus:ring-gts-blue/20"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "saving"}
          className="inline-flex min-w-44 items-center justify-center rounded-full bg-gts-red px-7 py-3 text-sm font-bold text-white shadow-lg shadow-gts-red/25 transition hover:bg-gts-red-deep disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "saving" ? "جاري الإرسال..." : "إرسال التقييم"}
        </button>
        {message ? (
          <p
            className={`text-sm ${
              status === "done" ? "text-emerald-700" : "text-gts-red"
            }`}
            role="status"
          >
            {message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
