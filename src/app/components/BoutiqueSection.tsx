export function BoutiqueSection() {
  return (
    <section className="pt-0 pb-14 md:pb-20 px-8 md:px-16 bg-white">
      <div className="max-w-[1600px] mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(1.5rem, 3vw, 2.3rem)',
              fontWeight: 600,
              letterSpacing: '0.08em',
            }}
            className="uppercase text-neutral-900 mb-4"
          >
            Boutique
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.05rem',
              fontWeight: 400,
              letterSpacing: '0.02em',
              lineHeight: 1.8,
            }}
            className="text-neutral-700"
          >
            SYCLARE / 시클레어 BOUTIQUE 에서 나만의 핸드백을 완성시켜보세요.
          </p>
        </div>

        <div className="aspect-[16/9] bg-[#EDEBE7] flex items-center justify-center overflow-hidden">
          <img
            src="/images/boutique1.jpeg"
            alt="Boutique"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
