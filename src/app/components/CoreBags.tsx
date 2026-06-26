import { Button } from './ui/button';

const bags = [
  {
    id: 1,
    name: 'Silhouette 01',
    subtitle: 'The Structured Form',
    description:
      'A composed, architectural shape with clean angles and a rigid base. Carries with equal ease by hand or over the shoulder. Built to anchor any cover.',
  },
  {
    id: 2,
    name: 'Silhouette 02',
    subtitle: 'The Soft Form',
    description:
      'A relaxed, gathered silhouette with a supple body and minimal hardware. Wears effortlessly against the body. Every cover finds a natural home here.',
  },
];

export function CoreBags() {
  return (
    <section className="py-32 px-8 md:px-16 bg-[#F7F5F2]">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-6">Core Bags</p>
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(2rem, 3.5vw, 3.25rem)',
                fontWeight: 300,
                lineHeight: 1.2,
              }}
              className="text-neutral-900"
            >
              Two essential<br />silhouettes.
            </h2>
          </div>
          <p className="text-sm text-neutral-500 max-w-xs" style={{ lineHeight: 1.8 }}>
            Begin with the form that speaks to you. Everything else follows from the cover.
          </p>
        </div>

        {/* Bag cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {bags.map((bag) => (
            <div key={bag.id} className="group">
              {/* Placeholder image */}
              <div className="relative aspect-[4/5] bg-[#E8E5E0] flex items-center justify-center overflow-hidden mb-8">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400">
                    {bag.subtitle} — Bag Placeholder
                  </p>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="h-px bg-neutral-300/60" />
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex-1">
                  <p className="text-xs tracking-[0.2em] uppercase text-neutral-400 mb-2">{bag.name}</p>
                  <h3
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '1.5rem',
                      fontWeight: 400,
                      letterSpacing: '0.02em',
                    }}
                    className="text-neutral-900 mb-4"
                  >
                    {bag.subtitle}
                  </h3>
                  <p className="text-sm text-neutral-600 max-w-sm" style={{ lineHeight: 1.8 }}>
                    {bag.description}
                  </p>
                  {/* Colour swatches */}
                  <div className="flex gap-3 mt-5">
                    {[
                      { name: 'Black', hex: '#1a1a1a' },
                      { name: 'White', hex: '#f0ede8' },
                      { name: 'Camel', hex: '#C19A6B' },
                    ].map((c) => (
                      <div key={c.name} className="flex flex-col items-center gap-1.5">
                        <div
                          className="w-5 h-5 rounded-full border border-neutral-300 hover:scale-110 transition-transform cursor-pointer"
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                        <span className="text-[9px] tracking-[0.1em] uppercase text-neutral-400">{c.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <Button
                    variant="outline"
                    className="rounded-none border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white transition-all duration-300 px-8 py-5 text-xs tracking-[0.18em] uppercase"
                  >
                    View Bag
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
