const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  // Clear old data
  await prisma.menuItem.deleteMany();

  await prisma.menuItem.createMany({
    data: [
      {
        name: "Creamy Alfredo Pasta",
        description:
          "Fresh fettuccine pasta tossed in a rich and creamy Alfredo sauce, topped with parmesan cheese.",
        price: 11.99,
        imageUrl:
          "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg",
      },
      // Add other menu items here...
    ],
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
