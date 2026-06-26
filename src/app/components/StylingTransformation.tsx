const transformations = [
  {
    id: 1,
    label: 'Same Base Bag with Leather Cover Placeholder',
    cover: 'Leather Cover',
    mood: 'Refined. Polished. Enduring.',
    detail: 'For the boardroom, the dinner, the archive.',
  },
  {
    id: 2,
    label: 'Same Base Bag with Canvas Cargo Cover Placeholder',
    cover: 'Canvas Cargo Cover',
    mood: 'Grounded. Considered. Purposeful.',
    detail: 'For the studio, the market, the journey.',
  },
  {
    id: 3,
    label: 'Same Base Bag with Transparent Cover Placeholder',
    cover: 'Transparent Cover',
    mood: 'Sculptural. Unexpected. Striking.',
    detail: 'For the opening, the editorial, the statement.',
  },
];

export function StylingTransformation() {
  return (
    <section className="py-32 px-8 md:px-16 bg-[#F7F5F2]">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-6">
            One Bag, Reimagined
          </p>
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(2rem, 3.5vw, 3.25rem)',
              fontWeight: 300,
              lineHeight: 1.2,
            }}
            className="text-neutral-900 mb-8"
          >
            The Same Bag, Reimagined.
          </h2>
          <p className="text-sm text-neutral-600 max-w-lg mx-auto" style={{ lineHeight: 1.9 }}>
            Change the cover, shift the attitude. SYCLARE is designed for women who want
            versatility without excess.
          </p>
        </div>

        {/* Transformation row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {transformations.map((t, i) => (
            <div key={t.id} className="group">
              {/* Placeholder */}
              <div className="aspect-[3/4] bg-[#E8E5E0] flex items-center justify-center mb-6 relative overflow-hidden">
                <p className="text-[10px] tracking-[0.15em] uppercase text-neutral-400 text-center px-6 leading-loose">
                  {t.label}
                </p>
                {/* Index number */}
                <div className="absolute top-5 left-6">
                  <span className="text-xs tracking-[0.1em] text-neutral-300">0{i + 1}</span>
                </div>
              </div>

              {/* Cover label + mood */}
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-2">{t.cover}</p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '1.1rem',
                    fontWeight: 400,
                    letterSpacing: '0.02em',
                  }}
                  className="text-neutral-800 mb-1"
                >
                  {t.mood}
                </p>
                <p className="text-xs text-neutral-500" style={{ lineHeight: 1.8 }}>
                  {t.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <div className="mt-20 text-center">
          <p className="text-xs tracking-[0.15em] uppercase text-neutral-400">
            All three looks. One base bag. One investment.
          </p>
        </div>
      </div>
    </section>
  );
}
