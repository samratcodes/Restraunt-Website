import { PrismaClient } from "@prisma/client";
import { MENU_ITEMS } from "../app/lib/menuData";

const prisma = new PrismaClient();

async function main() {
  await prisma.menuItem.deleteMany();
  await prisma.menuItem.createMany({
    data: MENU_ITEMS.map((m) => ({
      name: m.name,
      description: m.description,
      price: m.price,
      imageUrl: m.imageUrl,
    })),
  });
  console.log(`Seeded ${MENU_ITEMS.length} menu items.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
