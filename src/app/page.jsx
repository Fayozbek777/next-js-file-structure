"use client";

import React from "react";

const HomePage = () => {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="max-w-6xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-4">Home Page</h1>
        <p className="text-lg opacity-80 max-w-2xl">
          Welcome to the homepage. This is a minimal, clean, theme-friendly
          layout built with Tailwind CSS and Next.js.
        </p>
      </div>
    </main>
  );
};

export default HomePage;
