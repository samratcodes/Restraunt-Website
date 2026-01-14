import Image from "next/image";
import Link from "next/link";

async function getMenuItem(id: string) {
  const res = await fetch(`http://localhost:3000/api/menu/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch menu item");
  }

  return res.json();
}

export default async function MenuDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const item = await getMenuItem(params.id);

  return (
    <main className="bg-[#FFF8ED] min-h-screen px-4 py-16">
      <div className="container mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <Image
          src={item.imageUrl}
          alt={item.name}
          width={500}
          height={400}
          className="rounded-3xl object-cover"
        />

        <div>
          <h1 className="text-4xl font-bold mb-4">{item.name}</h1>

          <p className="text-gray-600 mb-6">{item.description}</p>

          <span className="text-3xl font-bold text-yellow-600">
            ${item.price}
          </span>

          <div className="mt-8 flex gap-4">
            <button className="bg-yellow-500 text-white px-6 py-3 rounded-full shadow hover:bg-yellow-600">
              Add to Cart
            </button>

            <Link
              href="/menu"
              className="border border-gray-300 px-6 py-3 rounded-full"
            >
              Back to Menu
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
