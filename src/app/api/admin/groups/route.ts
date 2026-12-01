import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { createGroup, listGroups } from "@/lib/queries";

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }
  const groups = await listGroups();
  return NextResponse.json({ groups });
}

export async function POST(request: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      name?: string;
      travelDate?: string;
    };
    const name = String(body.name ?? "").trim();
    const travelDate = String(body.travelDate ?? "").trim();

    if (name.length < 3 || name.length > 120) {
      return NextResponse.json(
        { error: "اسم المجموعة غير صالح" },
        { status: 400 },
      );
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(travelDate)) {
      return NextResponse.json(
        { error: "تاريخ المجموعة غير صالح" },
        { status: 400 },
      );
    }

    const group = await createGroup(name, travelDate);
    return NextResponse.json({ group });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.toLowerCase().includes("unique")) {
      return NextResponse.json(
        { error: "هذه المجموعة موجودة مسبقاً" },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { error: "تعذر إنشاء المجموعة" },
      { status: 500 },
    );
  }
}
