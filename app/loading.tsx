import { PageShell } from "@/components/layout/page-shell";

export default function Loading() {
  return (
    <PageShell>
      <div className="mx-auto w-full max-w-6xl py-20 sm:py-28">
        <div className="space-y-6">
          <div className="h-3 w-28 animate-pulse rounded-sm bg-sky-band" />
          <div className="h-12 w-2/3 max-w-md animate-pulse rounded-sm bg-sky-band/70" />
          <div className="h-4 w-1/2 max-w-sm animate-pulse rounded-sm bg-foreground/[0.04]" />
        </div>
      </div>
    </PageShell>
  );
}
