import BoxBuilder from "@/components/BoxBuilder";

export default function OrderPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-10">
      <header className="max-w-2xl space-y-3">
        <span className="inline-block bg-pistachio/40 text-fudge text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full">
          Weekly Drop Pre-Order
        </span>
        <h1 className="font-rounded font-black text-4xl sm:text-5xl uppercase tracking-tight text-fudge">
          Build Your Drop Box
        </h1>
        <p className="text-sm sm:text-base text-fudge/75 leading-relaxed">
          Packed flat in shallow white bakery boxes lined with greaseproof
          parchment and paired with a custom flavor guide card.
        </p>
      </header>

      <BoxBuilder />
    </main>
  );
}