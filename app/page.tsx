import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-[#FFF8ED] min-h-screen">
      {/* ================= NAVBAR ================= */}
  <header className="container mx-auto flex items-center justify-between py-6 px-4">
  <div className="text-2xl font-bold text-yellow-600">🍽 Bites</div>

  <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
    <Link href="/menu" className="hover:text-yellow-500">
      Menu
    </Link>
  </nav>

  <button className="bg-yellow-500 text-white px-6 py-2 rounded-full shadow hover:bg-yellow-600 transition">
    Reserve Table
  </button>
</header>


      {/* ================= HERO ================= */}
      <section className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center px-4 py-20 gap-12">
        {/* Left */}
        <div>
          <h1 className="text-5xl font-extrabold leading-tight text-gray-900">
            We Serve The Taste <br />
            You Love 😍
          </h1>

          <p className="mt-6 text-gray-600 max-w-lg">
            This is a type of restaurant which typically serves food and drinks,
            in addition to light refreshments such as baked goods or snacks.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-yellow-500 px-6 py-3 rounded-full text-white font-semibold shadow hover:bg-yellow-600">
              Explore Food
            </button>
            <button className="border border-gray-300 px-6 py-3 rounded-full text-gray-700">
              Search
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center">
          <div className="absolute w-[380px] h-[380px] bg-yellow-100 rounded-full -z-10"></div>
          <Image
            src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
            alt="Food Plate"
            width={420}
            height={420}
            className="rounded-full object-cover"
          />
        </div>
      </section>

      {/* ================= POPULAR DISHES ================= */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900">
          Popular Dishes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-14">
          {[
            {
              title: "Pasta",
              price: "$35.00",
              img: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg",
            },
            {
              title: "French Fries",
              price: "$15.00",
              img: "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg",
            },
            {
              title: "Chicken Shawarma",
              price: "$35.00",
              img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
            },
            {
              title: "Fish Curry",
              price: "$35.00",
              img: "https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg",
            },
          ].map((dish, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 shadow hover:shadow-xl transition"
            >
              <Image
                src={dish.img}
                alt={dish.title}
                width={300}
                height={200}
                className="rounded-xl h-40 object-cover w-full"
              />

              <h3 className="text-xl font-semibold mt-5">{dish.title}</h3>
              <p className="text-yellow-500 mt-1">★★★★★</p>

              <div className="flex items-center justify-between mt-4">
                <span className="font-bold text-gray-900">{dish.price}</span>
                <button className="bg-yellow-500 text-white px-4 py-2 rounded-full text-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="container mx-auto px-4 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <Image
          src="https://images.pexels.com/photos/3298687/pexels-photo-3298687.jpeg"
          alt="Chef"
          width={450}
          height={500}
          className="rounded-3xl object-cover"
        />

        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            We Are More Than <br /> Multiple Service
          </h2>

          <p className="text-gray-600 mb-8">
            This is a type of restaurant which typically serves food and drinks,
            in addition to light refreshments.
          </p>

          <ul className="grid grid-cols-2 gap-4 text-gray-700 font-medium">
            <li>✔ Online Order</li>
            <li>✔ Pre-Reservation</li>
            <li>✔ 24/7 Service</li>
            <li>✔ Super Chefs</li>
            <li>✔ Clean Kitchen</li>
            <li>✔ Organized Place</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
