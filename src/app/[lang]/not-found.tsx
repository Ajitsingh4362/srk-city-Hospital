import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-32 text-center">
      <p className="font-display text-8xl text-coral-500">404</p>
      <h1 className="mt-4 font-display text-4xl text-teal-950">Page not found · पेज नहीं मिला</h1>
      <Link href="/" className="mt-10 inline-block rounded-full bg-teal-800 px-6 py-3 font-semibold text-white">
        Home · होम
      </Link>
    </section>
  );
}
