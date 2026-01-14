import Image from "next/image";
import Link from "next/link";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

async function getMenu(): Promise<MenuItem[]> {
  const res = await fetch("http://localhost:3000/api/menu", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch menu");
  }

  return res.json();
}

export default async function MenuPage() {
  const menu = await getMenu();

  return (
    <main className="bg-[#FFF8ED] min-h-screen px-4 py-16">
      <div className="container mx-auto">
        <h1 className="text-4xl text-black font-bold text-center mb-12">
          Our Regular Menu Pack
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {menu.map((item) => (
            <Link
              key={item.id}
              href={`/menu/${item.id}`}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition p-5"
            >
              <Image
                src={item.imageUrl}
                alt={item.name}
                width={400}
                height={250}
                className="rounded-xl h-48 w-full object-cover"
              />

              <h2 className="text-xl font-semibold mt-4">{item.name}</h2>

              <p className="text-gray-600 mt-2 line-clamp-2">
                {item.description}
              </p>

              <div className="flex justify-between items-center mt-4">
                <span className="font-bold text-yellow-600">
                  ${item.price}
                </span>

                <span className="bg-yellow-500 text-white px-4 py-1 rounded-full text-sm">
                  View
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
