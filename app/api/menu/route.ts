import { NextResponse } from "next/server";
import { getMenu } from "../../lib/menu";

export async function GET() {
  try {
    const menu = await getMenu();
    return NextResponse.json(menu, { status: 200 });
  } catch (error) {
    console.error("/api/menu error", error);
    return NextResponse.json(
      { error: "Failed to fetch menu items." },
      { status: 500 }
    );
  }
}
