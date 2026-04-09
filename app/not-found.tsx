import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-950 px-6 text-center text-white">
      <div className="text-sm uppercase tracking-[0.28em] text-white/40">404</div>
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Page not found</h1>
      <p className="max-w-xl text-lg leading-8 text-white/65">
        The page you are looking for does not exist or has moved.
      </p>
      <Link href="/zh" className="rounded-xl bg-white px-5 py-3 font-medium text-slate-950">
        Back to home
      </Link>
    </div>
  );
}
