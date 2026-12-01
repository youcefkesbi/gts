import { NextResponse } from "next/server";
import { listQuestions, submitFeedback } from "@/lib/queries";
import { clientKey, rateLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 32_768;

export async function POST(request: Request) {
  try {
    const limited = rateLimit(clientKey(request, "feedback"), 30, 15 * 60 * 1000);
    if (!limited.ok) {
      return NextResponse.json(
        { error: "محاولات كثيرة، حاول لاحقاً" },
        {
          status: 429,
          headers: { "Retry-After": String(limited.retryAfterSec) },
        },
      );
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "الطلب كبير جداً" }, { status: 413 });
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "الطلب كبير جداً" }, { status: 413 });
    }

    const body = JSON.parse(raw) as {
      groupId?: number;
      answers?: { questionId: number; answerText: string }[];
    };

    const groupId = Number(body.groupId);
    if (!Number.isInteger(groupId) || groupId <= 0) {
      return NextResponse.json(
        { error: "يرجى اختيار المجموعة" },
        { status: 400 },
      );
    }

    const questions = await listQuestions();
    const questionIds = new Set(questions.map((q) => q.id));
    const answers = Array.isArray(body.answers) ? body.answers : [];

    if (answers.length === 0) {
      return NextResponse.json(
        { error: "يرجى الإجابة على الأسئلة" },
        { status: 400 },
      );
    }
    if (answers.length > questions.length || answers.length > 20) {
      return NextResponse.json(
        { error: "عدد الإجابات غير صالح" },
        { status: 400 },
      );
    }

    const cleaned: { questionId: number; answerText: string }[] = [];
    for (const item of answers) {
      const questionId = Number(item.questionId);
      const answerText = String(item.answerText ?? "").trim();
      if (!questionIds.has(questionId)) {
        return NextResponse.json(
          { error: "سؤال غير صالح" },
          { status: 400 },
        );
      }
      if (answerText.length < 2 || answerText.length > 2000) {
        return NextResponse.json(
          { error: "يرجى كتابة إجابة مناسبة لكل سؤال" },
          { status: 400 },
        );
      }
      cleaned.push({ questionId, answerText });
    }

    const missing = questions.some(
      (q) => !cleaned.find((a) => a.questionId === q.id),
    );
    if (missing) {
      return NextResponse.json(
        { error: "يرجى الإجابة على جميع الأسئلة" },
        { status: 400 },
      );
    }

    const submissionId = await submitFeedback(groupId, cleaned);
    return NextResponse.json({ ok: true, submissionId });
  } catch {
    console.error("feedback submit failed");
    return NextResponse.json(
      { error: "تعذر حفظ التقييم، حاول مرة أخرى" },
      { status: 500 },
    );
  }
}
