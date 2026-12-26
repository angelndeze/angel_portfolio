"use client";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#faf6ee] px-6 text-[#0f212e] antialiased">
        <div className="max-w-md text-center">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#465764]">
            System Notice
          </p>
          <h1 className="mt-3 text-4xl font-normal tracking-tight">
            Something went wrong
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#465764]">
            An unexpected error interrupted this page. Please reload to
            continue.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#0f212e] px-6 py-3 text-sm font-medium text-[#faf6ee] transition-opacity hover:opacity-90"
          >
            Reload page
          </button>
        </div>
      </body>
    </html>
  );
}
