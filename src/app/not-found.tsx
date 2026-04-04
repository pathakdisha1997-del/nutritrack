import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-xl place-items-center px-4 text-center">
      <div>
        <p className="text-sm font-semibold text-teal">404</p>
        <h1 className="mt-2 text-3xl font-black text-ink">Page not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link href="/" className="mt-4 inline-flex rounded-xl bg-saffron px-4 py-2 font-semibold text-black">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
