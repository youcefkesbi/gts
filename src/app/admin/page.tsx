import Link from "next/link";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { AdminLogoutButton } from "@/components/AdminLogoutButton";
import { requireAdmin } from "@/lib/auth";
import { getAnswersByQuestion } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const isAdmin = await requireAdmin();

  if (!isAdmin) {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-5 py-16 sm:px-8">
        <div className="w-full">
          <div className="mb-8 text-center">
            <Link href="/" className="text-sm font-medium text-gts-blue hover:underline">
              ← العودة للموقع
            </Link>
          </div>
          <AdminLoginForm />
        </div>
      </div>
    );
  }

  const nested = await getAnswersByQuestion();

  return (
    <div className="mx-auto min-h-screen w-full max-w-6xl px-5 py-10 sm:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-gts-red">لوحة الإدارة</p>
          <h1 className="mt-1 text-3xl font-extrabold text-gts-blue-deep">
            إجابات التقييم
          </h1>
          <p className="mt-2 text-sm text-gts-muted">
            منظمة حسب السؤال، ثم المجموعة، ثم الإجابات.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/groups"
            className="rounded-full bg-gts-blue px-4 py-2 text-sm font-bold text-white transition hover:bg-gts-blue-deep"
          >
            إدارة المجموعات
          </Link>
          <Link
            href="/"
            className="rounded-full border border-gts-blue/20 px-4 py-2 text-sm font-medium text-gts-blue-deep"
          >
            الموقع
          </Link>
          <AdminLogoutButton />
        </div>
      </div>

      <div className="space-y-8">
        {nested.map(({ question, groups }) => (
          <section
            key={question.id}
            className="rounded-2xl border border-gts-blue/10 bg-white/90 p-5 shadow-sm sm:p-6"
          >
            <h2 className="text-xl font-extrabold text-gts-blue-deep">
              {question.text_ar}
            </h2>
            {groups.length === 0 ? (
              <p className="mt-3 text-sm text-gts-muted">لا توجد إجابات بعد.</p>
            ) : (
              <div className="mt-5 space-y-5">
                {groups.map(({ group, answers }) => (
                  <div key={group.id} className="border-r-4 border-gts-red/70 pr-4">
                    <h3 className="font-bold text-gts-ink">{group.name}</h3>
                    <ul className="mt-3 space-y-3">
                      {answers.map((answer) => (
                        <li
                          key={answer.id}
                          className="rounded-xl bg-gts-sand/80 px-4 py-3 text-sm leading-7 text-gts-ink"
                        >
                          <p>{answer.answer_text}</p>
                          <p className="mt-1 text-xs text-gts-muted">
                            {new Date(answer.created_at).toLocaleString("ar-DZ")}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
