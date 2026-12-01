import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminLogoutButton } from "@/components/AdminLogoutButton";
import { CreateGroupForm } from "@/components/CreateGroupForm";
import { requireAdmin } from "@/lib/auth";
import { listGroups } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminGroupsPage() {
  if (!(await requireAdmin())) {
    redirect("/admin");
  }

  const groups = await listGroups();

  return (
    <div className="mx-auto min-h-screen w-full max-w-4xl px-5 py-10 sm:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-gts-red">لوحة الإدارة</p>
          <h1 className="mt-1 text-3xl font-extrabold text-gts-blue-deep">
            مجموعات السفر
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="rounded-full border border-gts-blue/20 px-4 py-2 text-sm font-medium text-gts-blue-deep"
          >
            الإجابات
          </Link>
          <AdminLogoutButton />
        </div>
      </div>

      <section className="rounded-2xl border border-gts-blue/10 bg-white/90 p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-gts-blue-deep">
          إضافة مجموعة جديدة
        </h2>
        <div className="mt-4">
          <CreateGroupForm />
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-gts-blue/10 bg-white/90 p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-gts-blue-deep">
          المجموعات الحالية
        </h2>
        {groups.length === 0 ? (
          <p className="mt-3 text-sm text-gts-muted">لا توجد مجموعات بعد.</p>
        ) : (
          <ul className="mt-4 divide-y divide-gts-blue/10">
            {groups.map((group) => (
              <li
                key={group.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
              >
                <span className="font-bold text-gts-ink">{group.name}</span>
                <span className="text-gts-muted">
                  {new Date(group.travel_date).toLocaleDateString("ar-DZ")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
