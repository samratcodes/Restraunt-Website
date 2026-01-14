// app/api/menu/[id]/route.js
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET({ params }: { params: { id: string } }) {
  const { id } = params; // Extract the 'id' from the URL parameter

  try {
    const menuItem = await prisma.menuItem.findUnique({
      where: { id: parseInt(id) },
    });

    if (!menuItem) {
      return new Response(
        JSON.stringify({ error: "Menu item not found." }),
        { status: 404 }
      );
    }

    return new Response(JSON.stringify(menuItem), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch menu item." }),
      { status: 500 }
    );
  }
}
