"use client";

import React from "react";

const AboutPage = () => {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-3xl font-semibold mb-6">About</h1>

        <p className="opacity-80 leading-relaxed max-w-2xl">
          This project is built using Next.js and Tailwind CSS with a minimal
          custom theme. All components are designed to match the same clean and
          modern visual style without unnecessary colors, maintaining full
          support for light and dark modes.
        </p>

        <p className="opacity-80 leading-relaxed max-w-2xl mt-4">
          Our goal is to create clean, professional, and responsive UI
          components that work perfectly for modern web applications while
          keeping things simple and elegant.
        </p>
      </div>
    </main>
  );
};

export default AboutPage;
