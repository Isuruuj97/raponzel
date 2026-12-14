
"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

const colours = [
  { name: "Black", hex: "#111111" },
  { name: "Dark Red", hex: "#790d19" },
  { name: "Grey", hex: "#777777" },
  { name: "Cream", hex: "#e9dfca" },
];

const sizes = ["S", "M", "L", "XL", "XXL"];
const products = [
  {
    id: 1,
    name: "Discipline",
    fit: "Oversized",
    price: 32.99,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 2,
    name: "Built Different",
    fit: "Regular",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 3,
    name: "Own Your Path",
    fit: "Oversized",
    price: 32.99,
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 4,
    name: "Everyday Essential",
    fit: "Regular",
    price: 22.99,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",
  },
];
export default function ProductPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#090909] p-10 text-white">
          Loading product...
        </main>
      }
    >
      <ProductDetails />
    </Suspense>
  );
}

function ProductDetails() {
  const searchParams = useSearchParams();
  const productId = Number(searchParams.get("id") || "1");

  const product =
    products.find((item) => item.id === productId) ?? products[0];
  const [fit, setFit] = useState("Oversized");
  const [colour, setColour] = useState("Black");
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

    const price = fit === "Oversized" ? 32.99 : product.price;
  const selectedColour = colours.find((item) => item.name === colour)!;

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <a href="/" className="text-2xl font-black tracking-widest">
          RAPO<span className="text-red-600">NZEL</span>
        </a>
        <a
          href="/"
          className="text-xs uppercase tracking-widest text-gray-300 hover:text-red-500"
        >
          ← Back to shop
        </a>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-2 md:px-12 md:py-16">
        <section>
          <div className="relative flex min-h-[440px] items-center justify-center overflow-hidden bg-[#171717] p-8">
            <div
              className="relative flex h-[330px] w-[270px] items-center justify-center shadow-2xl transition-colors duration-300"
              style={{
                backgroundColor: selectedColour.hex,
                clipPath:
                  "polygon(25% 0, 40% 8%, 60% 8%, 75% 0, 100% 20%, 83% 42%, 73% 33%, 73% 100%, 27% 100%, 27% 33%, 17% 42%, 0 20%)",
              }}
            >
              <div className="mt-5 text-center">
                <p className="text-xs font-black tracking-[0.22em] text-white">
                  RAPO<span className="text-red-500">NZEL</span>
                </p>
                <p className="mt-2 text-[9px] tracking-[0.25em] text-white">
                  BUILD YOURSELF.
                </p>
              </div>
            </div>
            <span className="absolute left-4 top-4 bg-red-700 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
              Signature
            </span>
          </div>
          <p className="mt-3 text-xs leading-5 text-gray-500">
            Illustrative T-shirt preview. The actual garment, fit and print
            will depend on the selected production method.
          </p>
        </section>

        <section className="py-2">
          <p className="text-xs uppercase tracking-[0.35em] text-red-500">
            RAPONZEL / Signature collection
          </p>
          <h1 className="mt-4 text-4xl font-black uppercase md:text-5xl">
            {product.name} Tee
          </h1>
          <p className="mt-4 text-2xl font-bold">
            £{price.toFixed(2)}
          </p>
          <p className="mt-5 leading-7 text-gray-400">
            A clean everyday T-shirt inspired by discipline, strength and
            personal growth. Choose your fit, colour and size.
          </p>

          <div className="mt-8">
            <div className="flex justify-between">
              <label className="text-sm font-bold">FIT</label>
              <span className="text-sm text-gray-400">{fit}</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {["Oversized", "Regular"].map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setFit(option);
                    setAdded(false);
                  }}
                  className={`border px-4 py-3 text-sm transition ${
                    fit === option
                      ? "border-red-600 bg-red-900/30"
                      : "border-white/20 hover:border-white/60"
                  }`}
                >
                  {option}
                  <span className="mt-1 block text-xs text-gray-400">
                    {option === "Oversized" ? "£32.99" : "£24.99"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <label className="text-sm font-bold">COLOUR — {colour}</label>
            <div className="mt-3 flex gap-3">
              {colours.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setColour(item.name);
                    setAdded(false);
                  }}
                  aria-label={item.name}
                  title={item.name}
                  className={`h-10 w-10 rounded-full border-2 ${
                    colour === item.name
                      ? "border-red-500 ring-2 ring-red-500/30"
                      : "border-white/20"
                  }`}
                  style={{ backgroundColor: item.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-7">
            <div className="flex justify-between">
              <label className="text-sm font-bold">SIZE</label>
              <span className="text-xs text-gray-400">
                Sample size options
              </span>
            </div>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {sizes.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setSize(option);
                    setAdded(false);
                  }}
                  className={`border py-3 text-sm ${
                    size === option
                      ? "border-red-600 bg-red-700"
                      : "border-white/20 hover:border-white/60"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <label className="text-sm font-bold">QUANTITY</label>
            <div className="mt-3 flex w-fit items-center border border-white/20">
              <button
                onClick={() => {
                  setQuantity(Math.max(1, quantity - 1));
                  setAdded(false);
                }}
                className="px-4 py-3 hover:bg-white/10"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="min-w-10 text-center">{quantity}</span>
              <button
                onClick={() => {
                  setQuantity(Math.min(10, quantity + 1));
                  setAdded(false);
                }}
                className="px-4 py-3 hover:bg-white/10"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
  onClick={() => {
    const cart = JSON.parse(
      localStorage.getItem("raponzel-cart") || "[]"
    );

    const cartKey = `${product.id}-${fit}-${colour}-${size}`;

    const existingItem = cart.find(
      (item: { key: string }) => item.key === cartKey
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        key: cartKey,
        productId: product.id,
        name: product.name,
        fit,
        colour,
        size,
        quantity,
        price,
        image: product.image,
      });
    }

    localStorage.setItem("raponzel-cart", JSON.stringify(cart));
    setAdded(true);
  }}
  className="mt-8 w-full bg-red-700 px-6 py-4 text-sm font-bold uppercase tracking-[0.2em] transition hover:bg-red-600"
>
  Add to bag — £{(price * quantity).toFixed(2)}
</button>

          {added && (
            <div
              role="status"
              className="mt-4 border border-green-800 bg-green-950/30 p-4 text-sm"
            >
              <p className="font-bold text-green-400">
                Demo selection added!
              </p>
              <p className="mt-2 text-gray-300">
                {quantity} × {product.name} Tee · {fit} fit · {colour} · Size {size}
              </p>
              <p className="mt-1 text-gray-400">
                Total: £{(price * quantity).toFixed(2)}
              </p>
              <p className="mt-2 text-xs text-gray-500">
                This is a demonstration only. No order has been placed.
              </p>
            </div>
          )}

          <div className="mt-8 border-t border-white/10 pt-5 text-sm leading-7 text-gray-400">
            <p>• Multiple fit and colour options</p>
            <p>• Designed around your personal style</p>
            <p>• Production and delivery details to be added</p>
          </div>
        </section>
      </div>

      <footer className="border-t border-white/10 px-6 py-8 text-center">
        <p className="text-sm font-black tracking-widest">
          RAPONZEL <span className="text-red-600">.</span>
        </p>
        <p className="mt-2 text-xs text-gray-500">BUILD YOURSELF.</p>
      </footer>
    </main>
  );
}
