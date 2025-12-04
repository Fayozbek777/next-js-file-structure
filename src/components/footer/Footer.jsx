"use client";

import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full border-t border-neutral-300 dark:border-neutral-800 bg-[var(--background)] text-[var(--foreground)] mt-10">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left — Brand */}
        <div className="text-lg font-semibold">
          MyBrand © {new Date().getFullYear()}
        </div>

        {/* Center — Links */}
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

        {/* Right — Socials */}
        <div className="flex items-center gap-4 text-sm opacity-80">
          <a href="#" className="hover:opacity-60 transition-opacity">
            Instagram
          </a>
          <a href="#" className="hover:opacity-60 transition-opacity">
            Telegram
          </a>
          <a href="#" className="hover:opacity-60 transition-opacity">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
