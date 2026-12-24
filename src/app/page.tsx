import { Button } from "@/components/ui/button";

// Temporary page to check the theme and fonts. Replaced in phase 2.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-bold text-brand-deep sm:text-6xl">
        Goodness from Our Land
      </h1>
      <p className="text-muted-foreground">Khaddo Kuthi is coming soon.</p>
      <p lang="bn" className="text-lg font-semibold">
        হলুদের গুঁড়ো ৫০০ গ্রাম
      </p>
      <Button>Explore Products</Button>
    </main>
  );
}
