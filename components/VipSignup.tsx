"use client";

import { useState } from "react";

export default function VipSignup() {
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contact.trim()) return;
    setSubmitted(true);
    setContact("");
  }

  return (
    <section
      id="vip-list"
      className="bg-fudge text-buttercream rounded-2xl p-8 sm:p-12 relative overflow-hidden"
    >
      {/* Decorative Pistachio Corner Accent */}
      <div className="w-24 h-2 bg-pistachio rounded-full mb-6" />

      <div className="max-w-2xl space-y-4">
        <p className="text-xs font-bold uppercase tracking-widest text-pistachio">
          Early Access &bull; Limited Small-Batch Drops
        </p>
        <h2 className="font-rounded font-black text-3xl sm:text-4xl uppercase tracking-tight leading-tight">
          Join the VIP Drop List
        </h2>
        <p className="text-sm sm:text-base text-buttercream/80 leading-relaxed">
          We bake in strictly limited batches for Conroe &amp; The Woodlands porch
          pickup. Get Thursday night early access to the weekly flavor reveal
          before boxes sell out.
        </p>

        {submitted ? (
          <div className="bg-pistachio text-fudge font-bold text-sm px-5 py-4 rounded-xl inline-block mt-2">
            You&apos;re on the list! Watch your inbox before our next Friday drop.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 pt-2 max-w-lg"
          >
            <input
              type="email"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for VIP Drop List"
              className="flex-1 bg-white text-fudge placeholder:text-fudge/50 px-4 py-3.5 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-pistachio"
            />
            <button
              type="submit"
              className="bg-pistachio text-fudge font-black text-sm uppercase tracking-wider px-6 py-3.5 rounded-xl hover:bg-pistachio/90 transition-colors cursor-pointer shrink-0"
            >
              Get Drop Alerts
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
