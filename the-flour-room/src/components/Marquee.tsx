export default function Marquee() {
  const text =
    "Fresh Bread \u00B7 Artisan Pastries \u00B7 Handcrafted Daily \u00B7 Est. 2019 \u00B7 ";
  const repeated = text.repeat(8);

  return (
    <div className="py-5 bg-charcoal overflow-hidden select-none">
      <div className="marquee-track">
        <span className="text-cream/60 text-[13px] tracking-[0.4em] uppercase font-light whitespace-nowrap">
          {repeated}
        </span>
        <span
          className="text-cream/60 text-[13px] tracking-[0.4em] uppercase font-light whitespace-nowrap"
          aria-hidden="true"
        >
          {repeated}
        </span>
      </div>
    </div>
  );
}
