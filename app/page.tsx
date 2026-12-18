import Link from "next/link";
import { WEEKLY_DROP_BARS } from "@/lib/menuData";
import VipSignup from "@/components/VipSignup";

const CATEGORIES = [
  { name: "Brownies", count: "10 Flavors", symbol: "■" },
  { name: "Blondies & Cookie Bars", count: "6 Flavors", symbol: "▤" },
  { name: "No-Bake Cereal Bars", count: "2 Flavors", symbol: "▥" },
  { name: "Cheesecake", count: "Phase 2", symbol: "▣" },
];

export default function Home() {
  return (
    <main className="space-y-0">
      {/* ==========================================
          1. CENTERED BAKERY HERO
      ========================================== */}
      <section className="bg-buttercream border-b border-fudge/10 pt-12 pb-16 sm:pt-16 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block bg-pistachio/35 text-fudge text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
            Conroe &amp; The Woodlands &bull; Weekly Rotating Drop
          </span>

          <h1 className="font-rounded font-black text-4xl sm:text-6xl uppercase tracking-tight text-fudge leading-[1.05]">
            Thick-Cut Luxury Bars Baked to Order
          </h1>

          <p className="text-base sm:text-lg text-fudge/75 max-w-xl mx-auto leading-relaxed">
            Oversized 3.25&Prime; &times; 3&Prime; squares stacked up to 2 inches
            tall. Curate your custom 4-Pack or 6-Pack Drop Box for local porch
            pickup.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/order"
              className="bg-fudge text-buttercream font-black text-sm uppercase tracking-wider px-8 py-4 rounded-full hover:bg-fudge/90 transition-colors shadow-sm"
            >
              Order Drop Box
            </Link>
            <Link
              href="/menu"
              className="bg-white text-fudge border border-fudge/20 font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-full hover:border-fudge transition-colors"
            >
              View Full Menu
            </Link>
          </div>

          <div className="pt-8 max-w-2xl mx-auto">
            <div className="bg-white border border-fudge/10 rounded-3xl p-8 sm:p-12 shadow-sm flex flex-col items-center justify-center relative overflow-hidden">
              <div className="w-48 sm:w-56 space-y-1.5 my-2">
                <div className="h-5 bg-fudge rounded-t-lg w-full" />
                <div className="h-3 bg-pistachio rounded-xs w-full" />
                <div className="h-10 bg-fudge rounded-b-lg w-full flex items-center justify-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-buttercream/80">
                    6+ oz Thick-Cut Slab
                  </span>
                </div>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-fudge/45 mt-4">
                Fresh Batch Photography Coming Soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          2. CATEGORY ICON STRIP
      ========================================== */}
      <section className="bg-white border-b border-fudge/10 py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-2">
            <h2 className="font-rounded font-black text-2xl sm:text-3xl uppercase tracking-tight text-fudge">
              Explore Our Bar Styles
            </h2>
            <p className="text-sm text-fudge/65">
              Four distinct textures, cut oversized and packed flat in parchment.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                href="/menu"
                className="group flex flex-col items-center space-y-3 p-4 rounded-2xl hover:bg-buttercream/70 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-buttercream border border-fudge/15 group-hover:bg-pistachio group-hover:border-pistachio flex items-center justify-center text-2xl text-fudge transition-colors">
                  {cat.symbol}
                </div>
                <div>
                  <p className="font-bold text-sm text-fudge">{cat.name}</p>
                  <p className="text-xs text-fudge/55">{cat.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          3. SPOTLIGHT WEEKLY DROP GRID
      ========================================== */}
      <section className="bg-buttercream/40 py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-fudge/60">
              Limited Friday Batch
            </p>
            <h2 className="font-rounded font-black text-3xl sm:text-4xl uppercase tracking-tight text-fudge">
              This Week&apos;s Featured Bars
            </h2>
            <p className="text-sm text-fudge/70 max-w-md mx-auto">
              Available as single bars or mixed inside your custom 4-Pack &amp;
              6-Pack Drop Box.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {WEEKLY_DROP_BARS.map((bar) => (
              <article
                key={bar.id}
                className="bg-white rounded-3xl p-6 border border-fudge/10 shadow-xs flex flex-col items-center text-center justify-between hover:shadow-md transition-shadow"
              >
                <div className="w-full aspect-square bg-buttercream rounded-2xl mb-5 flex flex-col items-center justify-center p-6 relative border border-fudge/5">
                  <span className="absolute top-3 right-3 bg-white text-fudge text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-fudge/10">
                    {bar.weightOz}
                  </span>

                  <div className="w-28 space-y-1">
                    <div className="h-3 bg-fudge/85 rounded-t-md" />
                    {bar.accentColor === "pistachio" && (
                      <div className="h-2.5 bg-pistachio rounded-xs" />
                    )}
                    <div className="h-8 bg-fudge rounded-b-md" />
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-widest text-fudge/40 mt-4">
                    Studio Photo Soon
                  </span>
                </div>

                <div className="space-y-2 mb-5">
                  <h3 className="font-rounded font-black text-xl uppercase tracking-tight text-fudge">
                    {bar.name}
                  </h3>
                  <p className="text-xs text-fudge/70 leading-relaxed line-clamp-2">
                    {bar.tagline}
                  </p>
                </div>

                <div className="w-full pt-4 border-t border-fudge/10 flex items-center justify-between">
                  <span className="font-rounded font-black text-lg text-fudge">
                    ${bar.price.toFixed(2)}
                  </span>
                  <Link
                    href="/order"
                    className="bg-fudge text-buttercream text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-fudge/85 transition-colors"
                  >
                    Add to Box
                  </Link>
                </div>
              </article>
            ))}
          </div>
                    {/* ==========================================
              THE BEAST BAR HOME PAGE SPOTLIGHT
          ========================================== */}
          <div className="bg-fudge text-buttercream rounded-3xl p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-pistachio text-fudge text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                  Build-Your-Own Sandwich
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-pistachio">
                  7.0 oz &bull; $7.50
                </span>
              </div>

              <h3 className="font-rounded font-black text-2xl sm:text-3xl uppercase tracking-tight">
                Meet The Beast Bar
              </h3>

              <p className="text-xs sm:text-sm text-buttercream/80 leading-relaxed">
                Stack any two thin-baked cookie or brownie slabs around a thick
                center of{" "}
                <strong className="text-buttercream">
                  Vanilla-Almond Buttercream, Biscoff Cookie Butter, Peanut
                  Butter Fudge, or Salted Caramel
                </strong>
                . Add a custom Beast Bar to any 4-Pack or 6-Pack Drop Box.
              </p>
            </div>

            <Link
              href="/order"
              className="bg-pistachio text-fudge font-black text-xs uppercase tracking-wider px-7 py-4 rounded-full hover:bg-pistachio/90 transition-colors shrink-0"
            >
              Build Your Beast &rarr;
            </Link>
          </div>


          <div className="text-center pt-2">
            <Link
              href="/menu"
              className="inline-block bg-white text-fudge border border-fudge/20 font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full hover:border-fudge transition-colors"
            >
              View All 26 Flavors &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================
          4. FULL-WIDTH BRAND PILLAR BAND
      ========================================== */}
      <section className="bg-fudge text-buttercream py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <h2 className="font-rounded font-black text-3xl uppercase tracking-tight">
              Why BARS Bakehouse?
            </h2>
            <p className="text-sm text-buttercream/70">
              Luxury bakery craft without the storefront markup.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-pistachio text-fudge font-black flex items-center justify-center mx-auto text-sm">
                2&Prime;
              </div>
              <h3 className="font-bold text-base uppercase tracking-wide">
                Oversized Thick Cut
              </h3>
              <p className="text-xs text-buttercream/75 leading-relaxed max-w-xs mx-auto">
                Every bar is cut to a generous 3.25&Prime; &times; 3&Prime;
                square and weighs 5.5 to 7 oz.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-pistachio text-fudge font-black flex items-center justify-center mx-auto text-sm">
                01
              </div>
              <h3 className="font-bold text-base uppercase tracking-wide">
                Small-Batch Drops
              </h3>
              <p className="text-xs text-buttercream/75 leading-relaxed max-w-xs mx-auto">
                Baked fresh to order every week for perfect gooeyness in every bite.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-pistachio text-fudge font-black flex items-center justify-center mx-auto text-sm">
                TX
              </div>
              <h3 className="font-bold text-base uppercase tracking-wide">
                Local Porch Pickup
              </h3>
              <p className="text-xs text-buttercream/75 leading-relaxed max-w-xs mx-auto">
                Convenient scheduled pickup windows in Conroe &amp; The
                Woodlands, packed in parchment-lined boxes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          5. VIP DROP LIST SIGNUP
      ========================================== */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <VipSignup />
      </div>
    </main>
  );
}
