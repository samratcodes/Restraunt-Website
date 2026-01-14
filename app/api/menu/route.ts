import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    console.log("📡 /api/menu called");

    const menu = await prisma.menuItem.findMany();

    console.log("✅ Menu data fetched from DB:");
    console.log(menu);
    console.log("🔢 Total items:", menu.length);

    return new Response(JSON.stringify(menu), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("❌ Error fetching menu:");
    console.error(error);

    return new Response(
      JSON.stringify({ error: "Failed to fetch menu items." }),
      { status: 500 }
    );
  }
}
