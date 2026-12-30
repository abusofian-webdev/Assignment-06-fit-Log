import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-8xl font-bold text-[#ccff00]">404</p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white mt-2">
        PAGE NOT FOUND
      </h1>
      <p className="text-zinc-400 mt-3 max-w-md">
        The route you are looking for doesn&apos;t exist. Head back to the workout library.
      </p>
      <Link
        href="/"
        className="mt-8 bg-[#ccff00] text-black font-bold text-sm uppercase tracking-wider px-6 py-3 rounded-lg hover:brightness-95 transition"
      >
        Back to Home
      </Link>
    </div>
  );
}