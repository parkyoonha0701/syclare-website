export function EditorialCampaign() {
  return (
    <section className="py-0 bg-neutral-900">
      {/* Video placeholder */}
      <div className="relative aspect-[16/9] bg-[#111110] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[10px] tracking-[0.25em] uppercase text-neutral-500 mb-8">
            Editorial Video Placeholder: Cover Transformation Campaign
          </p>

          {/* Play button */}
          <button
            className="w-16 h-16 border border-neutral-600 rounded-full flex items-center justify-center mx-auto hover:border-neutral-400 transition-colors duration-300 group"
            aria-label="Play campaign video"
          >
            <div className="w-0 h-0 ml-1" style={{
              borderTop: '8px solid transparent',
              borderBottom: '8px solid transparent',
              borderLeft: '12px solid #737373',
            }} />
          </button>
        </div>

        {/* Overlaid quote */}
        <div className="absolute inset-x-0 bottom-16 text-center px-8">
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(1.2rem, 2vw, 1.75rem)',
              fontWeight: 300,
              letterSpacing: '0.06em',
            }}
            className="text-neutral-500 italic"
          >
            A slow, elegant sequence.<br />One bag. Four covers. Infinite moments.
          </p>
        </div>
      </div>

      {/* Caption */}
      <div className="py-16 px-8 text-center border-t border-neutral-800">
        <p className="text-[10px] tracking-[0.25em] uppercase text-neutral-600 mb-3">
          Campaign — Cover Transformation
        </p>
        <p className="text-sm text-neutral-500 max-w-xl mx-auto" style={{ lineHeight: 1.8 }}>
          A single base bag moves through leather, canvas, and transparency — each cover
          shifting its character completely. Shot in one continuous light.
        </p>
      </div>
    </section>
  );
}
