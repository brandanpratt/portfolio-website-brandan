import Link from "next/link";
import { ArrowLeft } from "./components/ui/Icons";

export default function NotFound() {
  return (
    <main id="content" className="mx-auto flex min-h-screen max-w-screen-md flex-col justify-center px-6 md:px-12">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-fg sm:text-5xl">Page not found.</h1>
      <p className="mt-4 max-w-md">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="group/link mt-10 inline-flex items-center font-semibold text-accent hover:text-accent-strong">
        <ArrowLeft className="mr-1 transition-transform group-hover/link:-translate-x-2 motion-reduce:transition-none" />
        Back home
      </Link>
    </main>
  );
}
