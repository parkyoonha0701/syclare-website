export function BrandIntro() {
  return (
    <section className="pt-12 md:pt-20 pb-2 md:pb-6 px-8 bg-white">
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 'clamp(0.65rem, 3.1vw, 1.05rem)',
          fontWeight: 400,
          letterSpacing: '0.02em',
          lineHeight: 1.8,
        }}
        className="mx-auto text-center text-neutral-700"
      >
        <span className="whitespace-nowrap">SYCLARE / 시클레어는 고급스럽고 우아하면서도</span>{' '}
        <span className="whitespace-nowrap">나만의 개성을 연출하고 싶어하는 고객님들을 위해 만들어졌습니다.</span>
      </p>
    </section>
  );
}
