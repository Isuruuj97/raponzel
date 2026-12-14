
"use client";

import { useEffect, useState } from "react";

type CartItem = {
  key: string;
  productId: number;
  name: string;
  fit: string;
  colour: string;
  size: string;
  quantity: number;
  price: number;
  image: string;
};

export default function BagPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("raponzel-cart");
      setItems(savedCart ? JSON.parse(savedCart) : []);
    } catch {
      setItems([]);
    }
    setLoaded(true);
  }, []);

  function saveCart(updatedItems: CartItem[]) {
    setItems(updatedItems);
    localStorage.setItem("raponzel-cart", JSON.stringify(updatedItems));
  }

  function updateQuantity(key: string, change: number) {
    const updated = items
      .map((item) =>
        item.key === key
          ? { ...item, quantity: item.quantity + change }
          : item
      )
      .filter((item) => item.quantity > 0);

    saveCart(updated);
  }

  function removeItem(key: string) {
    saveCart(items.filter((item) => item.key !== key));
  }

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#090909] p-10 text-white">
        Loading your bag...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <a href="/" className="text-2xl font-black tracking-widest">
          RAPO<span className="text-red-600">NZEL</span>
        </a>
        <a href="/" className="text-xs uppercase tracking-widest text-gray-300">
          Continue shopping
        </a>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-12 md:px-12">
        <p className="text-xs uppercase tracking-[0.35em] text-red-500">
          Your selections
        </p>
        <h1 className="mt-3 text-4xl font-black uppercase">
          Shopping Bag
        </h1>

        {items.length === 0 ? (
          <div className="mt-12 border border-white/10 p-10 text-center">
            <h2 className="text-xl font-bold uppercase">
              Your bag is empty
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Find something that represents you.
            </p>
            <a
              href="/"
              className="mt-7 inline-block bg-red-700 px-7 py-4 text-xs font-bold uppercase tracking-widest hover:bg-red-600"
            >
              Explore collection
            </a>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 md:grid-cols-[1fr_300px]">
            <section className="space-y-5">
              {items.map((item) => (
                <article
                  key={item.key}
                  className="flex gap-5 border-b border-white/10 pb-5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-36 w-28 bg-[#171717] object-cover"
                  />

                  <div className="flex-1">
                    <h2 className="font-bold uppercase">{item.name} Tee</h2>
                    <p className="mt-2 text-sm text-gray-400">
                      {item.fit} fit · {item.colour} · Size {item.size}
                    </p>
                    <p className="mt-3 font-bold">
                      £{item.price.toFixed(2)}
                    </p>

                    <div className="mt-4 flex items-center gap-4">
                      <button
                        onClick={() => updateQuantity(item.key, -1)}
                        className="border border-white/20 px-3 py-1"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.key, 1)}
                        className="border border-white/20 px-3 py-1"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.key)}
                        className="ml-auto text-xs uppercase text-red-500 hover:text-red-400"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            <aside className="h-fit border border-white/10 p-6">
              <h2 className="font-bold uppercase tracking-widest">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-sm text-gray-300">
                <span>Subtotal</span>
                <span>£{total.toFixed(2)}</span>
              </div>

              <div className="mt-4 flex justify-between border-t border-white/10 pt-4 font-bold">
                <span>Total</span>
                <span>£{total.toFixed(2)}</span>
              </div>

              <p className="mt-4 text-xs leading-5 text-gray-500">
                Delivery costs and checkout will be added later.
              </p>

              <button
                disabled
                className="mt-7 w-full cursor-not-allowed bg-gray-700 px-5 py-4 text-xs font-bold uppercase tracking-widest text-gray-300"
              >
                Checkout coming soon
              </button>
            </aside>
          </div>
        )}
      </div>

      <footer className="border-t border-white/10 px-6 py-8 text-center">
        <p className="font-black tracking-widest">
          RAPONZEL <span className="text-red-600">.</span>
        </p>
        <p className="mt-2 text-xs text-gray-500">BUILD YOURSELF.</p>
      </footer>
    </main>
  );
}
