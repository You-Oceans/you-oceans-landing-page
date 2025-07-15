"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#000047] text-white font-montserrat">
      <h1 className="text-6xl font-bold mb-4">404 - Page Not Found</h1>
      <p className="mb-8 text-lg">The page you are looking for does not exist.</p>
      <Link className="rounded-lg border border-white/25 px-4 py-2 transition-all hover:bg-white/10" href="/">
        Go Home
      </Link>
    </div>
  );
}
