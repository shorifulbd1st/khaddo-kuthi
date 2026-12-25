import Image from "next/image";

// Temporary page showing the header over the hero image. Replaced in phase 2.
export default function Home() {
  return (
    <main className="relative -mt-(--header-height) flex min-h-[640px] flex-1 items-center justify-center p-6 text-center">
      <Image
        src="/images/hero.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <h1 className="rounded-card bg-white/80 px-6 py-4 text-3xl font-bold text-brand-deep sm:text-5xl">
        Goodness from Our Land
      </h1>
    </main>
  );
}
