"use client";

interface LandingPageProps {
  header: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export default function LandingPage({
  header,
  children,
  footer,
}: LandingPageProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="w-fullspace-y-12">
        <header>{header}</header>
        <main className="flex min-h-screen items-center justify-center font-sans">
          {children}
        </main>
        <footer>{footer}</footer>
      </div>
    </div>
  );
}
