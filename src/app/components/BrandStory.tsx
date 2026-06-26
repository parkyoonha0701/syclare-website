export function BrandStory() {
  return (
    <section className="py-32 px-8 md:px-16 bg-white">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Placeholder */}
          <div className="order-2 lg:order-1">
            <div className="aspect-[4/5] bg-[#EDEBE7] flex items-center justify-center">
              <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-400">
                Brand Story Image Placeholder
              </p>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2 lg:pl-16">
            <p className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-8">
              Our Philosophy
            </p>

            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(1.75rem, 3vw, 2.75rem)',
                fontWeight: 300,
                lineHeight: 1.35,
                letterSpacing: '0.01em',
              }}
              className="text-neutral-900 mb-10"
            >
              Designed for transformation.<br />Built to endure.
            </h2>

            <div className="space-y-6 text-neutral-600 text-sm" style={{ lineHeight: 1.9 }}>
              <p>
                Based in Seoul, SYCLARE creates modular handbags built around two timeless silhouettes
                and an interchangeable cover system. Designed for transformation without excess, each
                piece allows women to adapt their bag to different moments while preserving a singular,
                enduring form.
              </p>
              <p>
                We believe in acquiring less and experiencing more. The SYCLARE system is a response
                to the culture of accumulation — a considered object that evolves alongside you,
                season after season, without ever demanding to be replaced.
              </p>
            </div>

            <div className="mt-12 pt-12 border-t border-neutral-200">
              <div className="grid grid-cols-3 gap-8">
                {[
                  { label: 'Silhouettes', value: '02' },
                  { label: 'Base Colours', value: '03' },
                  { label: 'Cover Families', value: '04+' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '2rem', fontWeight: 300 }}
                      className="text-neutral-900 mb-1"
                    >
                      {stat.value}
                    </p>
                    <p className="text-[10px] tracking-[0.15em] uppercase text-neutral-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
