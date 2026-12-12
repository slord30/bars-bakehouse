import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-fudge text-buttercream mt-auto">
      {/* Signature Pistachio Top Accent Stripe */}
      <div className="w-full h-2 bg-pistachio" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand Column */}
        <div className="space-y-3">
          <p className="font-rounded font-black text-2xl tracking-tight uppercase text-buttercream">
            BARS <span className="text-pistachio">BAKEHOUSE</span>
          </p>
          <p className="text-sm text-buttercream/80 leading-relaxed">
            Thick-cut, small-batch luxury dessert bars baked fresh in Conroe &amp;
            The Woodlands, Texas. Available via weekly pre-order Drop Boxes and
            local farmers markets.
          </p>
        </div>

        {/* Navigation & Pickup Info */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-pistachio">
            Explore &amp; Order
          </h2>
          <ul className="space-y-2 text-sm text-buttercream/85">
            <li>
              <Link href="/" className="hover:text-pistachio transition-colors">
                This Week&apos;s Rotating Drop
              </Link>
            </li>
            <li>
              <Link
                href="/order"
                className="hover:text-pistachio transition-colors"
              >
                Build a 4-Pack or 6-Pack Box
              </Link>
            </li>
            <li>
              <Link
                href="/menu"
                className="hover:text-pistachio transition-colors"
              >
                The Flavor Vault (Full Menu)
              </Link>
            </li>
          </ul>
        </div>

        {/* Allergen & Packaging Info */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-pistachio">
            Allergen &amp; Kitchen Notice
          </h2>
          <p className="text-xs text-buttercream/80 leading-relaxed">
            <strong>Allergen Warning:</strong> Our bars are baked in a home
            kitchen that processes <strong>wheat (gluten), dairy, eggs, peanuts,
            tree nuts (pistachio, almond, pecan, coconut), sesame, and soy</strong>.
            Cross-contact may occur.
          </p>
        </div>
      </div>

      {/* Mandatory Texas Cottage Food Law Disclosure */}
      <div className="border-t border-buttercream/15 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-buttercream/75">
          <p className="font-medium text-center sm:text-left">
            &ldquo;This food is made in a home kitchen and is not inspected by the
            Department of State Health Services or a local health department.&rdquo;
          </p>
          <p className="shrink-0 text-buttercream/60">
            &copy; 2026 BARS Bakehouse &bull; Conroe, TX
          </p>
        </div>
      </div>
    </footer>
  );
}
