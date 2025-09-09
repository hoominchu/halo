import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Welcome to Halo</h1>
        <p className="text-muted-foreground">Next.js + Tailwind CSS + shadcn/ui</p>
        <div className="flex items-center justify-center gap-3">
          <Button aria-label="Get started" tabIndex={0}>Get Started</Button>
        </div>
      </div>
    </main>
  );
}
