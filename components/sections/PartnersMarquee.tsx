export default function PartnersMarquee() {
  return (
    <section className="py-12 border-y border-border overflow-hidden bg-surface flex items-center">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-16 px-8 text-2xl font-bold text-muted-foreground/40 uppercase tracking-widest">
            <span>Figma</span>
            <span>•</span>
            <span>Framer</span>
            <span>•</span>
            <span>Vercel</span>
            <span>•</span>
            <span>Linear</span>
            <span>•</span>
            <span>Raycast</span>
            <span>•</span>
            <span>Stripe</span>
            <span>•</span>
            <span>Tailwind</span>
            <span>•</span>
            <span>Radix</span>
            <span>•</span>
          </div>
        ))}
      </div>
    </section>
  );
}
