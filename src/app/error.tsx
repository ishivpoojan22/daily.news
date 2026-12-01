"use client";

import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/Button";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error && "digest" in error ? String(error.digest) : undefined;

  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <AlertTriangle className="mb-4 size-12 text-amber-500" />
      <h1 className="text-3xl font-bold">Something went wrong</h1>
      <p className="mt-2 max-w-md text-muted">
        We hit a bug while loading this page. Even debuggers need debugging sometimes.
      </p>
      {digest && <p className="mt-2 font-mono text-xs text-muted">Error ID: {digest}</p>}
      <div className="mt-8 flex gap-3">
        <Button onClick={() => retry()}>Try again</Button>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          Go home
        </Link>
      </div>
    </div>
  );
}
