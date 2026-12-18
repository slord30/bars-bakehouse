"use client";

import { useState } from "react";
import Link from "next/link";
import { MENU_BARS } from "@/lib/menuData";
import { BarCategory } from "@/types/menu";

type FilterOption = "All" | "This Week" | BarCategory;

const FILTER_TABS: { label: string; value: FilterOption }[] = [
  { label: "All Bars (26)", value: "All" },
  { label: "This Week's Drop", value: "This Week" },
  { label: "Brownies", value: "Brownies" },
  { label: "Blondies & Cookie Bars", value: "Blondies & Cookie Bars" },
  { label: "No-Bake Cereal Bars", value: "No-Bake Cereal Bars" },
  { label: "Phase 2: Chilled", value: "Chilled Pastry & Cheesecake Bars" },
];

export default function FlavorVault() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredBars = MENU_BARS.filter((bar) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "This Week") return bar.inWeeklyDrop || bar.isCustomizable;
    return bar.category === activeFilter;
  });

  return (
    <div className="space-y-10">
      {/* ==========================================
          FILTER TABS BAR
      ========================================== */}
      <div
        role="tablist"
        aria-label="Filter dessert bars by category"
        className="flex flex-wrap items-center gap-2.5 pb-4 border-b border-fudge/15"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(tab.value)}
              className={`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                isActive
                  ? "bg-fudge text-buttercream shadow-xs"
                  : "bg-white text-fudge border border-fudge/15 hover:border-fudge"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active Filter Count */}
      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-fudge/60">
        <span>
          Showing {filteredBars.length}{" "}
          {filteredBars.length === 1 ? "Flavor" : "Flavors"}
        </span>
        {activeFilter === "Chilled Pastry & Cheesecake Bars" && (
          <span className="text-fudge bg-pistachio/40 px-3 py-1 rounded-full">
            Arriving with Commercial Kitchen Expansion
          </span>
        )}
      </div>

      {/* ==========================================
          THE BEAST BAR SPOTLIGHT BANNER
      ========================================== */}
      {(activeFilter === "All" || activeFilter === "Blondies & Cookie Bars") && (
        <section className="bg-fudge text-buttercream rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm border border-fudge">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-pistachio text-fudge text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                Signature Build-Your-Own
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-pistachio">
                7.0 oz &bull; $7.50
              </span>
            </div>

            <h2 className="font-rounded font-black text-2xl sm:text-3xl uppercase tracking-tight">
              The Beast Bar Sandwich
            </h2>

            <p className="text-xs sm:text-sm text-buttercream/80 leading-relaxed">
              Stack any two thin-baked cookie or brownie slabs (matching or
              mix-and-match) around a thick, shelf-stable center—choose from{" "}
              <strong className="text-buttercream">
                Whipped Vanilla-Almond Buttercream, Chocolate Fudge, Biscoff Cookie Butter,
                Peanut Butter Fudge, or Salted Caramel
              </strong>
              .
            </p>
          </div>

          <Link
            href="/order"
            className="bg-pistachio text-fudge font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-pistachio/90 transition-colors shrink-0"
          >
            Customize in Box &rarr;
          </Link>
        </section>
      )}


      {/* ==========================================
          FILTERED FLAVOR CARDS GRID
      ========================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBars.map((bar) => (
          <article
            key={bar.id}
            className={`rounded-3xl p-6 border flex flex-col justify-between transition-shadow ${
              bar.phase === 2
                ? "bg-white/70 border-fudge/10"
                : "bg-white border-fudge/10 shadow-xs hover:shadow-md"
            }`}
          >
            <div className="space-y-4">
                            {/* Status Badge Row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {bar.isCustomizable && (
                    <span className="bg-fudge text-buttercream text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                      Build Your Own
                    </span>
                  )}
                  {bar.inWeeklyDrop ? (
                    <span className="bg-pistachio text-fudge text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                      In This Week&apos;s Drop
                    </span>
                  ) : bar.phase === 2 ? (
                    <span className="bg-fudge text-pistachio text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      Phase 2 &bull; Coming Soon
                    </span>
                  ) : (
                    <span className="bg-buttercream text-fudge/65 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      Vault Rotation
                    </span>
                  )}
                </div>

                <span className="text-xs font-bold text-fudge/55">
                  {bar.weightOz}
                </span>
              </div>


              {/* Title & Description */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-rounded font-black text-xl uppercase tracking-tight text-fudge">
                    {bar.name}
                  </h2>
                  <span className="font-bold text-base text-fudge">
                    ${bar.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs font-semibold text-fudge/85">
                  {bar.tagline}
                </p>
                <p className="text-xs text-fudge/65 leading-relaxed">
                  {bar.tastingNotes}
                </p>
              </div>
            </div>

            {/* Allergens + Action Footer */}
            <div className="pt-5 mt-5 border-t border-fudge/10 space-y-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-fudge/50 mr-1">
                  Allergens:
                </span>
                {bar.allergens.map((allergen) => (
                  <span
                    key={allergen}
                    className="text-[10px] font-bold uppercase tracking-wider bg-buttercream text-fudge/80 px-2 py-0.5 rounded-sm"
                  >
                    {allergen}
                  </span>
                ))}
              </div>

              {bar.inWeeklyDrop || bar.isCustomizable && (
                <Link
                  href="/order"
                  className="block w-full text-center bg-fudge text-buttercream text-xs font-bold uppercase tracking-wider py-2.5 rounded-full hover:bg-fudge/85 transition-colors"
                >
                  {bar.isCustomizable ? "Customize in Drop Box" : "Add to Drop Box"}
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
