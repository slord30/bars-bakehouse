"use client";

import { useState } from "react";
import { DessertBar } from "@/types/menu";
import { WEEKLY_DROP_BARS } from "@/lib/menuData";

type BoxSize = 1 | 4 | 6;

const VENMO_HANDLE = "BARSBakehouse"; // Update with your exact Venmo Business handle

const PICKUP_WINDOWS = [
  "Friday • 4:00 PM – 6:30 PM (Conroe Porch Pickup)",
  "Saturday • 10:00 AM – 1:00 PM (Conroe Porch Pickup)",
  "Saturday • 9:00 AM – 1:00 PM (The Woodlands Farmers Market)",
];

const BEAST_SLABS = [
  "Fudgy Brownie Slab",
  "Chocolate Chip Cookie Slab",
  "Vanilla-Almond Sugar Cookie Slab",
  "Brown-Butter Blondie Slab",
];

const BEAST_FILLINGS = [
  "Whipped Vanilla-Almond Buttercream",
  "Biscoff Cookie Butter",
  "Roasted Peanut Butter Fudge",
  "Thick Salted Caramel",
];

export default function BoxBuilder() {
  const [boxSize, setBoxSize] = useState<BoxSize>(4);
  const [selectedBars, setSelectedBars] = useState<DessertBar[]>([]);
  const [pickupWindow, setPickupWindow] = useState<string>(PICKUP_WINDOWS[0]);
  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);

  // Beast Bar Customizer State
  const [slabA, setSlabA] = useState<string>(BEAST_SLABS[0]);
  const [slabB, setSlabB] = useState<string>(BEAST_SLABS[1]);
  const [filling, setFilling] = useState<string>(BEAST_FILLINGS[0]);

  function handleBoxSizeChange(newSize: BoxSize) {
    setBoxSize(newSize);
    setOrderSubmitted(false);
    if (selectedBars.length > newSize) {
      setSelectedBars(selectedBars.slice(0, newSize));
    }
  }

  function handleAddBar(bar: DessertBar) {
    if (selectedBars.length >= boxSize) return;
    setOrderSubmitted(false);
    setSelectedBars([...selectedBars, bar]);
  }

  function handleAddCustomBeastBar() {
    if (selectedBars.length >= boxSize) return;
    setOrderSubmitted(false);

    const customBeastBar: DessertBar = {
      id: `beast-bar-${Date.now()}`,
      name: "The Beast Bar",
      category: "Blondies & Cookie Bars",
      phase: 1,
      inWeeklyDrop: true,
      isCustomizable: true,
      price: 7.5,
      weightOz: "7.0 oz",
      tagline: `${slabA} + ${slabB} w/ ${filling}`,
      tastingNotes: `Custom sandwich built with ${slabA}, ${filling}, and ${slabB}.`,
      layers: [slabA, filling, slabB],
      allergens: ["Dairy", "Eggs", "Gluten", "Peanuts", "Tree Nuts", "Soy"],
      accentColor: "pistachio",
    };

    setSelectedBars([...selectedBars, customBeastBar]);
  }

  function handleRemoveSlot(indexToRemove: number) {
    setOrderSubmitted(false);
    setSelectedBars(selectedBars.filter((_, idx) => idx !== indexToRemove));
  }

  function handleClearBox() {
    setOrderSubmitted(false);
    setSelectedBars([]);
  }

  const isBoxFull = selectedBars.length === boxSize;
  const canReserve =
    isBoxFull &&
    customerName.trim().length > 0 &&
    customerContact.trim().length > 0;
  const subtotal = selectedBars.reduce((sum, bar) => sum + bar.price, 0);
  const bundleDiscount =
    isBoxFull && boxSize === 4 ? 2.0 : isBoxFull && boxSize === 6 ? 4.0 : 0;
  const finalTotal = Math.max(0, subtotal - bundleDiscount); 

  const flavorList = selectedBars
    .map((b) => (b.isCustomizable ? `${b.name} [${b.tagline}]` : b.name))
    .join(", ");

  const venmoNote = `BARS Bakehouse - ${boxSize === 1 ? "Single Bar" : `${boxSize}-Pack`
    } (${flavorList}) | ${customerName.trim()} | ${pickupWindow}`;

  const venmoPayUrl = `https://venmo.com/${VENMO_HANDLE}`;

  function handleCopyNote() {
    navigator.clipboard.writeText(venmoNote);
    setCopiedNote(true);
    setTimeout(() => setCopiedNote(false), 2500);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* ==========================================
          LEFT COLUMN: STEP 1 (BOX SIZE) & STEP 2 (FLAVORS + BEAST BAR)
      ========================================== */}
      <div className="lg:col-span-7 space-y-10">
        {/* Step 1: Choose Box Size */}
        <section className="bg-white border border-fudge/10 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="bg-pistachio text-fudge font-black text-xs uppercase tracking-widest px-3 py-1 rounded-md">
              Step 01
            </span>
            <h2 className="font-rounded font-black text-2xl uppercase tracking-tight text-fudge">
              Choose Your Box Size
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {([1, 4, 6] as BoxSize[]).map((size) => {
              const active = boxSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleBoxSizeChange(size)}
                  className={`p-4 rounded-2xl border-2 text-center transition-all cursor-pointer ${active
                      ? "bg-fudge text-buttercream border-fudge shadow-sm"
                      : "bg-buttercream/60 text-fudge border-fudge/15 hover:border-fudge/40"
                    }`}
                >
                  <p className="font-rounded font-black text-xl sm:text-2xl uppercase">
                    {size === 1 ? "Single" : `${size}-Pack`}
                  </p>
                  <p
                    className={`text-xs mt-1 ${active ? "text-pistachio font-bold" : "text-fudge/65"
                      }`}
                  >
                    {size === 1 
                      ? "Grab & Go" 
                      : size === 4
                      ? "Save $2.00"
                      : "Save $4.00"}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Pick This Week's Flavors */}
        <section className="bg-white border border-fudge/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="bg-pistachio text-fudge font-black text-xs uppercase tracking-widest px-3 py-1 rounded-md">
                Step 02
              </span>
              <h2 className="font-rounded font-black text-2xl uppercase tracking-tight text-fudge">
                Fill Your Slots
              </h2>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-fudge/60">
              {selectedBars.length} of {boxSize} Selected
            </span>
          </div>

          {/* Standard Weekly Drop Flavors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WEEKLY_DROP_BARS.map((bar) => {
              const countInBox = selectedBars.filter(
                (item) => item.id === bar.id
              ).length;

              return (
                <div
                  key={bar.id}
                  className="bg-buttercream/50 border border-fudge/10 rounded-2xl p-4 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-rounded font-black text-lg uppercase text-fudge leading-tight">
                        {bar.name}
                      </h3>
                      <span className="font-bold text-sm text-fudge shrink-0">
                        ${bar.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-fudge/70 leading-relaxed">
                      {bar.tagline}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-fudge/10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-fudge/60">
                      {countInBox > 0 ? `${countInBox} in box` : bar.weightOz}
                    </span>
                    <button
                      type="button"
                      disabled={isBoxFull}
                      onClick={() => handleAddBar(bar)}
                      className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-colors ${isBoxFull
                          ? "bg-fudge/20 text-fudge/40 cursor-not-allowed"
                          : "bg-fudge text-buttercream hover:bg-fudge/85 cursor-pointer"
                        }`}
                    >
                      + Add Bar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          {/* ==========================================
              THE BEAST BAR SANDWICH CUSTOMIZER
          ========================================== */}
          <div className="bg-fudge text-buttercream rounded-2xl p-6 space-y-5 mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-buttercream/15 pb-4">
              <div>
                <span className="bg-pistachio text-fudge text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                  Build-Your-Own Sandwich &bull; 7.0 oz
                </span>
                <h3 className="font-rounded font-black text-2xl uppercase tracking-tight mt-1.5">
                  Customize The Beast Bar
                </h3>
              </div>
              <span className="font-rounded font-black text-xl text-pistachio">
                $7.50
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Slab A */}
              <div className="space-y-1.5">
                <label
                  htmlFor="beast-slab-a"
                  className="block text-[11px] font-bold uppercase tracking-wider text-pistachio"
                >
                  1. Bottom Slab
                </label>
                <select
                  id="beast-slab-a"
                  value={slabA}
                  onChange={(e) => setSlabA(e.target.value)}
                  className="w-full bg-buttercream text-fudge rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-pistachio"
                >
                  {BEAST_SLABS.map((slab) => (
                    <option key={`a-${slab}`} value={slab}>
                      {slab}
                    </option>
                  ))}
                </select>
              </div>

              {/* Shelf-Stable Filling */}
              <div className="space-y-1.5">
                <label
                  htmlFor="beast-filling"
                  className="block text-[11px] font-bold uppercase tracking-wider text-pistachio"
                >
                  2. Center Filling
                </label>
                <select
                  id="beast-filling"
                  value={filling}
                  onChange={(e) => setFilling(e.target.value)}
                  className="w-full bg-buttercream text-fudge rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-pistachio"
                >
                  {BEAST_FILLINGS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Slab B */}
              <div className="space-y-1.5">
                <label
                  htmlFor="beast-slab-b"
                  className="block text-[11px] font-bold uppercase tracking-wider text-pistachio"
                >
                  3. Top Slab
                </label>
                <select
                  id="beast-slab-b"
                  value={slabB}
                  onChange={(e) => setSlabB(e.target.value)}
                  className="w-full bg-buttercream text-fudge rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-pistachio"
                >
                  {BEAST_SLABS.map((slab) => (
                    <option key={`b-${slab}`} value={slab}>
                      {slab}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-buttercream/15">
              <p className="text-xs text-buttercream/85 leading-relaxed">
                Stacking: <strong>{slabA}</strong> + <strong>{slabB}</strong>{" "}
                with <strong>{filling}</strong>
              </p>

              <button
                type="button"
                disabled={isBoxFull}
                onClick={handleAddCustomBeastBar}
                className={`text-xs font-black uppercase tracking-wider px-5 py-3 rounded-full transition-colors shrink-0 ${isBoxFull
                    ? "bg-buttercream/20 text-buttercream/45 cursor-not-allowed"
                    : "bg-pistachio text-fudge hover:bg-pistachio/90 cursor-pointer"
                  }`}
              >
                + Add Custom Beast Bar
              </button>
            </div>
          </div>
        </section>
      </div>
      {/* ==========================================
          RIGHT COLUMN: VISUAL DROP BOX & VENMO CHECKOUT
      ========================================== */}
      <aside className="lg:col-span-5 bg-white border border-fudge/15 rounded-3xl p-6 sm:p-8 space-y-6 lg:sticky lg:top-28 shadow-sm">
        <div className="flex items-center justify-between border-b border-fudge/10 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-fudge/55">
              Parchment-Lined Bakery Box
            </p>
            <h2 className="font-rounded font-black text-2xl uppercase text-fudge">
              Your {boxSize === 1 ? "Single Bar" : `${boxSize}-Pack Drop Box`}
            </h2>
          </div>

          {selectedBars.length > 0 && (
            <button
              type="button"
              onClick={handleClearBox}
              className="text-xs font-bold uppercase tracking-wider text-fudge/55 hover:text-fudge underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Visual Box Slots Grid */}
        <div
          className={`grid gap-3 bg-buttercream p-4 rounded-2xl border border-dashed border-fudge/25 ${boxSize === 1 ? "grid-cols-1" : "grid-cols-2"
            }`}
        >
          {Array.from({ length: boxSize }).map((_, slotIndex) => {
            const bar = selectedBars[slotIndex];

            if (bar) {
              return (
                <div
                  key={`${bar.id}-${slotIndex}`}
                  className="bg-fudge text-buttercream rounded-xl p-3.5 flex flex-col justify-between min-h-24 relative group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-pistachio">
                      Slot 0{slotIndex + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSlot(slotIndex)}
                      aria-label={`Remove ${bar.name}`}
                      className="text-xs text-buttercream/70 hover:text-white font-bold cursor-pointer"
                    >
                      &times;
                    </button>
                  </div>
                  <p className="font-rounded font-black text-sm uppercase leading-tight mt-2">
                    {bar.name}
                  </p>
                  {bar.isCustomizable && (
                    <p className="text-[10px] text-pistachio leading-snug mt-1">
                      {bar.tagline}
                    </p>
                  )}
                  <p className="text-[11px] text-buttercream/75 mt-1">
                    ${bar.price.toFixed(2)}
                  </p>
                </div>
              );
            }

            return (
              <div
                key={`empty-${slotIndex}`}
                className="bg-white/80 border border-dashed border-fudge/20 rounded-xl p-3.5 min-h-24 flex flex-col items-center justify-center text-center"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-fudge/40">
                  Slot 0{slotIndex + 1}
                </span>
                <span className="text-xs text-fudge/45 mt-1">Empty</span>
              </div>
            );
          })}
        </div>

        {/* Pickup Window & Customer Details */}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="pickup-window"
              className="block text-xs font-bold uppercase tracking-wider text-fudge"
            >
              1. Select Pickup Window
            </label>
            <select
              id="pickup-window"
              value={pickupWindow}
              onChange={(e) => setPickupWindow(e.target.value)}
              className="w-full bg-buttercream border border-fudge/20 rounded-xl px-3.5 py-3 text-xs sm:text-sm font-semibold text-fudge focus:outline-none focus:ring-2 focus:ring-pistachio"
            >
              {PICKUP_WINDOWS.map((window) => (
                <option key={window} value={window}>
                  {window}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="customer-name"
                className="block text-xs font-bold uppercase tracking-wider text-fudge"
              >
                2. Your Name
              </label>
              <input
                id="customer-name"
                type="text"
                placeholder="Jane Doe"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  setOrderSubmitted(false);
                }}
                className="w-full bg-buttercream border border-fudge/20 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-fudge placeholder:text-fudge/45 focus:outline-none focus:ring-2 focus:ring-pistachio"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="customer-contact"
                className="block text-xs font-bold uppercase tracking-wider text-fudge"
              >
                3. Phone or Email
              </label>
              <input
                id="customer-contact"
                type="text"
                placeholder="(936) 555-0199"
                value={customerContact}
                onChange={(e) => {
                  setCustomerContact(e.target.value);
                  setOrderSubmitted(false);
                }}
                className="w-full bg-buttercream border border-fudge/20 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-fudge placeholder:text-fudge/45 focus:outline-none focus:ring-2 focus:ring-pistachio"
              />
            </div>
          </div>
        </div>

                {/* Subtotal & Venmo Payment Panel */}
        <div className="pt-4 border-t border-fudge/10 space-y-4">
          <div className="space-y-1.5">
            {bundleDiscount > 0 && (
              <>
                <div className="flex items-baseline justify-between text-xs text-fudge/65">
                  <span>Bars Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-baseline justify-between text-xs font-bold text-fudge bg-pistachio/35 px-2.5 py-1 rounded-md">
                  <span>{boxSize}-Pack Bundle Savings</span>
                  <span>-${bundleDiscount.toFixed(2)}</span>
                </div>
              </>
            )}

            <div className="flex items-baseline justify-between pt-1">
              <span className="text-xs font-bold uppercase tracking-wider text-fudge/65">
                Box Total
              </span>
              <span className="font-rounded font-black text-2xl text-fudge">
                ${finalTotal.toFixed(2)}
              </span>
            </div>
          </div>

          {orderSubmitted ? (
            <div className="bg-buttercream border-2 border-pistachio rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-pistachio text-fudge text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                  Step 1 of 2 Complete
                </span>
                <span className="text-xs font-bold text-fudge">
                  @{VENMO_HANDLE}
                </span>
              </div>

              <p className="text-xs text-fudge leading-relaxed">
                Complete your <strong>${finalTotal.toFixed(2)}</strong> payment
                via our <strong>Venmo Business Profile</strong> to lock in your
                bake slot:
              </p>

              <a
                href={venmoPayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-fudge text-buttercream font-black text-xs uppercase tracking-wider py-3.5 rounded-full hover:bg-fudge/90 transition-colors"
              >
                Pay ${finalTotal.toFixed(2)} on Venmo &rarr;
              </a>

              <div className="bg-white border border-fudge/10 rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-fudge/55">
                    Venmo Payment Note
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyNote}
                    className="text-[10px] font-bold uppercase tracking-wider text-fudge underline cursor-pointer"
                  >
                    {copiedNote ? "Copied!" : "Copy Note"}
                  </button>
                </div>
                <p className="text-[11px] text-fudge/80 leading-snug break-words">
                  {venmoNote}
                </p>
              </div>
            </div>
          ) : (
            <button
              type="button"
              disabled={!canReserve}
              onClick={() => setOrderSubmitted(true)}
              className={`w-full py-4 rounded-full font-black text-sm uppercase tracking-wider transition-colors ${
                canReserve
                  ? "bg-fudge text-buttercream hover:bg-fudge/90 cursor-pointer shadow-sm"
                  : "bg-fudge/15 text-fudge/45 cursor-not-allowed"
              }`}
            >
              {!isBoxFull
                ? `Select ${boxSize - selectedBars.length} More Bar${
                    boxSize - selectedBars.length === 1 ? "" : "s"
                  }`
                : !customerName.trim() || !customerContact.trim()
                ? "Enter Name & Contact to Continue"
                : "Reserve & Pay via Venmo"}
            </button>
          )}
        </div>

      </aside>
    </div>
  );
}

