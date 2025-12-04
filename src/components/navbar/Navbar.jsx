"use client";

import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <header className="w-full border-b border-neutral-300 dark:border-neutral-800 bg-[var(--background)] text-[var(--foreground)]">
      <nav className="max-w-6xl mx-auto flex items-center justify-between py-4 px-4">
        <Link
          href="/"
          className="text-xl font-semibold hover:opacity-75 transition-opacity"
        >
          MyBrand
        </Link>
        <ul className="flex items-center gap-6 text-base">
          <li>
            <Link href="/" className="hover:opacity-70 transition-opacity">
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/product"
              className="hover:opacity-70 transition-opacity"
            >
              Product
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="hover:opacity-70 transition-opacity"
            >
              Contact
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:opacity-70 transition-opacity">
              About
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
