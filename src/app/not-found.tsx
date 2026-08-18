import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        Entry missing
      </span>
      <h1 className="mt-2 font-display text-2xl font-bold tracking-tight">
        No card on file
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        We couldn&apos;t find that entry in the directory. It may have been
        removed, or the link might be off.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          Back to directory
        </Link>
      </Button>
    </div>
  );
}
