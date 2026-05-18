import { MENU_ITEMS, MenuItem } from "./menuData";

interface DbMenuRow {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

export async function getMenu(): Promise<MenuItem[]> {
  try {
    const { PrismaClient } = await import("@prisma/client");
    const prisma = new PrismaClient();
    const rows = (await prisma.menuItem.findMany()) as DbMenuRow[];
    await prisma.$disconnect();
    if (rows && rows.length > 0) {
      return rows.map((r: DbMenuRow) => {
        const fallback = MENU_ITEMS.find((m) => m.id === r.id);
        return {
          id: r.id,
          name: r.name,
          description: r.description,
          price: r.price,
          imageUrl: r.imageUrl,
          category: fallback?.category ?? "Mains",
          rating: fallback?.rating ?? 4.5,
          prepTime: fallback?.prepTime ?? "15 min",
          calories: fallback?.calories ?? 500,
          tags: fallback?.tags ?? [],
          popular: fallback?.popular,
        } as MenuItem;
      });
    }
  } catch {
    // Prisma not configured or DB unavailable: fall through to static data
  }
  return MENU_ITEMS;
}

export async function getMenuItem(id: number): Promise<MenuItem | null> {
  const menu = await getMenu();
  return menu.find((m) => m.id === id) ?? null;
}

export async function getRelatedItems(item: MenuItem, limit = 3) {
  const menu = await getMenu();
  return menu
    .filter((m) => m.id !== item.id && m.category === item.category)
    .slice(0, limit);
}

export async function getPopularItems(limit = 4) {
  const menu = await getMenu();
  const popular = menu.filter((m) => m.popular);
  return (popular.length >= limit ? popular : menu).slice(0, limit);
}
