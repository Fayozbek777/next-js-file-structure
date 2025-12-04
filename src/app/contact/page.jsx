"use client";

import React from "react";

const ContactPage = () => {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-3xl font-semibold mb-6">Contact</h1>

        <p className="opacity-80 max-w-2xl mb-10">
          If you have any questions or offers, feel free to reach out using the
          form below.
        </p>

        {/* Contact Form */}
        <form className="flex flex-col gap-5 max-w-md">
          <input
            type="text"
            placeholder="Your name"
            className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-800 rounded-md bg-transparent outline-none focus:border-neutral-500"
          />

          <input
            type="email"
            placeholder="Your email"
            className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-800 rounded-md bg-transparent outline-none focus:border-neutral-500"
          />

          <textarea
            placeholder="Your message"
            rows="5"
            className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-800 rounded-md bg-transparent outline-none focus:border-neutral-500"
          ></textarea>

          <button
            type="submit"
            className="px-4 py-2 border border-neutral-400 dark:border-neutral-700 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 transition"
          >
            Send
          </button>
        </form>
      </div>
    </main>
  );
};

export default ContactPage;
