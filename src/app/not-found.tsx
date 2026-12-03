import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">This page took a wrong turn</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">The page you were looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/tour-packages/" className="btn-primary">Tour packages</Link>
        <Link href="/destinations/" className="btn-ghost">Destinations</Link>
        <Link href="/" className="btn-ghost">Home</Link>
      </div>
    </div>
  );
}
