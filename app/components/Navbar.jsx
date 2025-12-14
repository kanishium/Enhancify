import React from "react";
import Link from "next/link";
const Navbar = () => {
  return (
    <nav className="w-full border-b border-gray-800 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-3xl font-semibold text-gray-100 hover:text-purple-400 transition"
        >
          Enhancify
        </Link>

        <div className="flex items-center gap-8 text-gray-300">
          <Link href="/" className="hover:text-purple-400 transition">
            Home
          </Link>

          <Link href="/enhance" className="hover:text-purple-400 transition">
            Enhance
          </Link>

          <Link href="/pricing" className="hover:text-purple-400 transition">
            Pricing
          </Link>

          <Link href="/about" className="hover:text-purple-400 transition">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
