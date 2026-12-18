import FlavorVault from "@/components/FlavorVault";

export default function MenuPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-10">
      <header className="max-w-3xl space-y-4">
        <span className="inline-block bg-pistachio/40 text-fudge text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full">
          Complete Archive &bull; 26 Signature Bars
        </span>
        <h1 className="font-rounded font-black text-4xl sm:text-6xl uppercase tracking-tight text-fudge">
          The Flavor Vault
        </h1>
        <p className="text-sm sm:text-base text-fudge/75 leading-relaxed">
          Filter by bar style or check what is baking in this week&apos;s drop.
          Phase 2 chilled cheesecake and pastry bars arrive with our commercial
          kitchen expansion.
        </p>
      </header>

      <FlavorVault />
    </main>
  );
}
