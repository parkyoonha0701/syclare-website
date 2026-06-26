const Placeholder = ({ label, aspect = 'aspect-[3/4]' }: { label: string; aspect?: string }) => (
  <div className={`${aspect} bg-[#EDEBE7] flex items-center justify-center`}>
    <p className="text-[10px] tracking-[0.18em] uppercase text-neutral-400 text-center px-4 leading-relaxed">
      {label}
    </p>
  </div>
);

export function ProductSystem() {
  return (
    <section className="py-32 px-8 md:px-16 bg-white">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-6">
              The System
            </p>
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(2rem, 3.5vw, 3.25rem)',
                fontWeight: 300,
                lineHeight: 1.2,
                letterSpacing: '0.01em',
              }}
              className="text-neutral-900"
            >
              Two silhouettes.<br />One interchangeable<br />cover system.
            </h2>
          </div>
          <div className="lg:pl-12 flex flex-col justify-end">
            <p className="text-sm text-neutral-600 mb-6" style={{ lineHeight: 1.9 }}>
              Each SYCLARE base bag is available in three foundational colours — black, white, and camel.
              Covers attach and detach in moments, transforming your bag across materials, textures, and moods
              without ever acquiring a second piece.
            </p>
            <div className="flex gap-6">
              {['Black', 'White', 'Camel'].map((colour) => (
                <div key={colour} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full border border-neutral-300"
                    style={{
                      backgroundColor:
                        colour === 'Black' ? '#1a1a1a' : colour === 'White' ? '#f5f5f5' : '#C19A6B',
                    }}
                  />
                  <span className="text-xs tracking-[0.12em] uppercase text-neutral-500">{colour}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visuals grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <Placeholder label="Base Bag Silhouette 01 Placeholder" />
            <p className="mt-4 text-xs tracking-[0.15em] uppercase text-neutral-500">Silhouette 01</p>
          </div>
          <div>
            <Placeholder label="Base Bag Silhouette 02 Placeholder" />
            <p className="mt-4 text-xs tracking-[0.15em] uppercase text-neutral-500">Silhouette 02</p>
          </div>
          <div>
            <Placeholder label="Interchangeable Cover Placeholder" />
            <p className="mt-4 text-xs tracking-[0.15em] uppercase text-neutral-500">The Cover</p>
          </div>
          <div>
            <Placeholder label="Cover Attachment Detail Placeholder" />
            <p className="mt-4 text-xs tracking-[0.15em] uppercase text-neutral-500">Attachment Detail</p>
          </div>
        </div>

        {/* Thin rule with tagline */}
        <div className="mt-20 pt-12 border-t border-neutral-200 text-center">
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(1.1rem, 1.8vw, 1.4rem)',
              fontWeight: 300,
              letterSpacing: '0.06em',
            }}
            className="text-neutral-400 italic"
          >
            One bag. Worn many ways.
          </p>
        </div>
      </div>
    </section>
  );
}
