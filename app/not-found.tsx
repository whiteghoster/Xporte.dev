import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <div className="font-mono text-gold-dark text-sm mb-3">404</div>
      <h1 className="text-3xl mb-4">Page not found</h1>
      <p className="text-slate mb-8 max-w-md mx-auto">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}
