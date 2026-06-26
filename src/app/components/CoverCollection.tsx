import { Button } from './ui/button';

const covers = [
  {
    id: 1,
    label: 'Leather Cover Placeholder',
    name: 'Leather',
    material: 'Full-grain leather',
    description:
      'The purest expression of the SYCLARE form. Smooth, supple, and structured — this cover ages with intention, developing a quiet patina over time.',
    note: 'Available in black, white, and camel.',
  },
  {
    id: 2,
    label: 'Canvas Cargo Cover Placeholder',
    name: 'Canvas Cargo',
    material: 'Waxed canvas',
    description:
      'A utility-influenced cover with subtle cargo detailing. Waxed canvas exterior, reinforced stitching. Brings a deliberate ease to either silhouette.',
    note: 'Seasonal colourways available.',
  },
  {
    id: 3,
    label: 'Transparent Cover Placeholder',
    name: 'Transparent',
    material: 'Architectural resin',
    description:
      'A study in contradiction — the base bag revealed and concealed at once. Crystal-clear resin set in a refined frame. An editorial statement.',
    note: 'One size fits both silhouettes.',
  },
  {
    id: 4,
    label: 'Seasonal Cover Placeholder',
    name: 'Seasonal Edition',
    material: 'Varies by season',
    description:
      'Limited releases that explore material, texture, and craft beyond the permanent range. Bouclé, embroidered silk, metallic weaves — each piece numbered.',
    note: 'Limited availability per season.',
  },
];

export function CoverCollection() {
  return (
    <section className="py-32 px-8 md:px-16 bg-white">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-6">Cover Collection</p>
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(2rem, 3.5vw, 3.25rem)',
                fontWeight: 300,
                lineHeight: 1.2,
              }}
              className="text-neutral-900"
            >
              The cover is<br />the character.
            </h2>
          </div>
          <div className="lg:pl-8">
            <p className="text-sm text-neutral-600 max-w-md" style={{ lineHeight: 1.9 }}>
              Four material families. Each one transforms the same base bag into a fundamentally
              different object. Change the cover, change what the bag says about you.
            </p>
          </div>
        </div>

        {/* Cover grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {covers.map((cover) => (
            <div key={cover.id} className="group">
              {/* Placeholder */}
              <div className="aspect-[4/3] bg-[#EDEBE7] flex items-center justify-center mb-8 overflow-hidden">
                <p className="text-[10px] tracking-[0.18em] uppercase text-neutral-400">{cover.label}</p>
              </div>

              {/* Info row */}
              <div className="flex justify-between items-start gap-8">
                <div className="flex-1">
                  <div className="flex items-baseline gap-4 mb-3">
                    <h3
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '1.4rem',
                        fontWeight: 400,
                        letterSpacing: '0.02em',
                      }}
                      className="text-neutral-900"
                    >
                      {cover.name}
                    </h3>
                    <span className="text-[10px] tracking-[0.15em] uppercase text-neutral-400">
                      {cover.material}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600 mb-3" style={{ lineHeight: 1.8 }}>
                    {cover.description}
                  </p>
                  <p className="text-[11px] tracking-[0.1em] uppercase text-neutral-400">{cover.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 pt-12 border-t border-neutral-200 flex justify-between items-center flex-wrap gap-6">
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
              fontWeight: 300,
              letterSpacing: '0.04em',
            }}
            className="text-neutral-500 italic"
          >
            Each cover fits both silhouettes. All pieces ship in archival tissue.
          </p>
          <Button
            variant="outline"
            className="rounded-none border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white transition-all duration-300 px-10 py-5 text-xs tracking-[0.18em] uppercase"
          >
            Shop All Covers
          </Button>
        </div>
      </div>
    </section>
  );
}
