import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-white">
      <div className="text-center">
        <h1
          className="text-8xl md:text-9xl text-secondary font-normal mb-4"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          404
        </h1>
        <h2
          className="text-2xl md:text-3xl text-dark mb-4"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Page Not Found
        </h2>
        <p className="text-dark/40 mb-8 max-w-md mx-auto font-light">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
