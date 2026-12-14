
"use client";

import { useState, useEffect } from "react";

const products = [
  {
    id: 1,
    name: "Discipline",
    fit: "Oversized",
    category: "Ready-made",
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 2,
    name: "Built Different",
    fit: "Regular",
    category: "Ready-made",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 3,
    name: "Own Your Path",
    fit: "Oversized",
    category: "Ready-made",
    price: 32.99,
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 4,
    name: "Everyday Essential",
    fit: "Regular",
    category: "Ready-made",
    price: 22.99,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",
  },
];

export default function Home() {
  const [fit, setFit] = useState("All");
  const [view, setView] = useState("Ready-made");
  const [bagCount, setBagCount] = useState(0);

useEffect(() => {
  const savedCart = localStorage.getItem("raponzel-cart");

  if (savedCart) {
    const cart = JSON.parse(savedCart);

    const count = cart.reduce(
      (total: number, item: { quantity: number }) =>
        total + item.quantity,
      0
    );

    setBagCount(count);
  }
}, []);

  const filteredProducts = products.filter(
    (product) =>
      (fit === "All" || product.fit === fit) &&
      view === "Ready-made"
  );

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5 md:px-12">
        <a href="#" className="text-2xl font-black tracking-widest">
          RAPO<span className="text-red-600">NZEL</span>
        </a>

        <nav className="flex flex-wrap gap-5 text-xs uppercase tracking-widest text-gray-300">
          <a href="#collection" className="hover:text-red-500">Shop</a>
          <a href="#custom" className="hover:text-red-500">Custom Design</a>
        </nav>

       <div className="flex items-center gap-5">
  <a
    href="/bag"
    className="text-xs font-bold uppercase tracking-widest hover:text-red-500"
  >
    Bag ({bagCount})
  </a>

  <span className="text-xs tracking-widest text-gray-400">
    BUILD YOURSELF.
  </span>
</div>
      </header>

      <section className="relative flex min-h-[470px] items-center overflow-hidden px-6 py-20 md:px-16">
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1800&q=90"
          alt="Streetwear fashion inspiration"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

        <div className="relative max-w-3xl">
          <p className="mb-5 text-xs uppercase tracking-[0.4em] text-red-500">
            Streetwear meets strength
          </p>
          <h1 className="text-5xl font-black uppercase leading-none sm:text-7xl md:text-8xl">
            BUILD
            <br />
            YOURSELF<span className="text-red-600">.</span>
          </h1>
          <p className="mt-6 max-w-lg leading-7 text-gray-300">
            Wear your discipline. Express your identity. Create a style
            that represents the person you are becoming.
          </p>
          <a
            href="#collection"
            className="mt-8 inline-block bg-red-700 px-7 py-4 text-xs font-bold uppercase tracking-widest hover:bg-red-600"
          >
            Explore the collection
          </a>
        </div>
      </section>

      <section id="collection" className="px-6 py-16 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-red-500">
            Find your fit
          </p>
          <h2 className="mt-3 text-4xl font-black uppercase">
            The Collection
          </h2>

          <div className="mt-8 flex flex-wrap gap-3">
            {["Ready-made", "AI Custom"].map((option) => (
              <button
                key={option}
                onClick={() => setView(option)}
                className={`border px-5 py-3 text-xs font-bold uppercase tracking-widest ${
                  view === option
                    ? "border-red-600 bg-red-700"
                    : "border-white/20 hover:border-red-600"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {view === "Ready-made" ? (
            <>
              <div className="mt-5 flex flex-wrap gap-2">
                {["All", "Oversized", "Regular"].map((option) => (
                  <button
                    key={option}
                    onClick={() => setFit(option)}
                    className={`rounded-full border px-4 py-2 text-xs ${
                      fit === option
                        ? "border-white bg-white text-black"
                        : "border-white/20 text-gray-300"
                    }`}
                  >
                    {option === "All" ? "All fits" : `${option} fit`}
                  </button>
                ))}
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <a
  key={product.id}
  href={`/product?id=${product.id}`}
  className="group block"
>
                    <div className="overflow-hidden bg-[#171717]">
                      <img
                        src={product.image}
                        alt={`${product.name} T-shirt inspiration`}
                        className="h-[360px] w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex justify-between gap-3 py-4">
                      <div>
                        <h3 className="font-bold uppercase tracking-wide">
                          {product.name}
                        </h3>
                        <p className="mt-2 text-sm text-gray-400">
                          {product.fit} fit T-shirt
                        </p>
                      </div>
                      <p className="font-bold">
                        £{product.price.toFixed(2)}
                      </p>
                    </div>
                    <p className="text-xs uppercase tracking-widest text-red-500">
                      Sample product — not available to purchase yet
                    </p>
                  </a>
                ))}
              </div>
            </>
          ) : (
            <div
              id="custom"
              className="mt-8 border border-red-900/60 bg-[#130808] p-7 md:p-12"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-red-500">
                Your idea. Your identity.
              </p>
              <h3 className="mt-4 text-3xl font-black uppercase md:text-5xl">
                Create Your Own Design
              </h3>
              <p className="mt-4 max-w-2xl leading-7 text-gray-300">
                Describe the artwork you imagine for your oversized or
                regular-fit T-shirt. The AI artwork generator will be
                connected in a later development step.
              </p>
              <p className="mt-6 text-sm text-gray-400">
                AI artwork generation is not connected yet.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center">
        <p className="font-black tracking-widest">
          RAPONZEL <span className="text-red-600">.</span>
        </p>
        <p className="mt-2 text-xs text-gray-500">
          BUILD YOURSELF. Every single day.
        </p>
      </footer>
    </main>
  );
}
