import { Navbar } from "./navbar";
import { Footer } from "./footer";

interface PageShellProps {
  children: React.ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12 sm:px-10 sm:py-16 lg:py-20">
        {children}
      </main>
      <Footer />
    </div>
  );
}
