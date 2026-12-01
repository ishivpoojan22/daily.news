import { FileQuestion } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <FileQuestion className="mb-4 size-12 text-primary" />
      <p className="font-mono text-sm text-muted">404 · undefined is not a page</p>
      <h1 className="mt-2 text-3xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-muted">
        The story you&apos;re looking for may have moved or never existed.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/explore" className={buttonVariants()}>
          Explore news
        </Link>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          Go home
        </Link>
      </div>
    </div>
  );
}
