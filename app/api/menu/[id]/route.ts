import { NextResponse } from "next/server";
import { getMenuItem } from "../../../lib/menu";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const parsed = parseInt(id, 10);

  if (Number.isNaN(parsed)) {
    return NextResponse.json({ error: "Invalid id." }, { status: 400 });
  }

  try {
    const item = await getMenuItem(parsed);
    if (!item) {
      return NextResponse.json(
        { error: "Menu item not found." },
        { status: 404 }
      );
    }
    return NextResponse.json(item, { status: 200 });
  } catch (error) {
    console.error("/api/menu/[id] error", error);
    return NextResponse.json(
      { error: "Failed to fetch menu item." },
      { status: 500 }
    );
  }
}
