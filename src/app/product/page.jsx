"use client";

import React from "react";

const ProductPage = () => {
  const products = [
    { id: 1, title: "Product 1", price: "$29" },
    { id: 2, title: "Product 2", price: "$49" },
    { id: 3, title: "Product 3", price: "$19" },
    { id: 4, title: "Product 4", price: "$99" },
  ];

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <h1 className="text-3xl font-semibold mb-8">Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="border border-neutral-300 dark:border-neutral-800 rounded-lg p-5 hover:shadow-sm hover:border-neutral-400 dark:hover:border-neutral-700 transition"
            >
              <h2 className="text-xl font-medium mb-2">{item.title}</h2>
              <p className="opacity-75 mb-4">{item.price}</p>
              <button className="px-3 py-1 border rounded-md border-neutral-400 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ProductPage;
