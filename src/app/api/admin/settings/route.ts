import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getSiteSettings, setStudyVisible } from "@/lib/siteSettings";

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || !session.user || role !== "admin") {
    return null;
  }
  return session;
}

export async function GET() {
  try {
    const session = await requireAdmin();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const settings = await getSiteSettings();
    return NextResponse.json(settings, { status: 200 });
  } catch (error) {
    console.error("GET Admin settings error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await requireAdmin();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await req.json();
    if (typeof body?.studyVisible !== "boolean") {
      return NextResponse.json(
        { error: "studyVisible must be a boolean" },
        { status: 400 }
      );
    }

    const updated = await setStudyVisible(body.studyVisible);

    revalidatePath("/", "layout");
    revalidatePath("/study", "layout");

    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    console.error("PUT Admin settings error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
