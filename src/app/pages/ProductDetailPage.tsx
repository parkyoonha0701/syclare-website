import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ProductPlaceholderGrid } from '../components/ProductPlaceholderGrid';

export function ProductDetailPage({
  name,
  handbagImages = [],
  coverImages = [],
}: {
  name: string;
  handbagImages?: string[];
  coverImages?: string[];
}) {
  const handbagCount = handbagImages.length > 0 ? handbagImages.length : 4;
  const coverCount = coverImages.length > 0 ? coverImages.length : 4;

  const handbagItems = Array.from({ length: handbagCount }, (_, i) => ({
    label: handbagImages[i] ? `${name} Handbag 0${i + 1}` : `${name} Handbag Placeholder 0${i + 1}`,
    image: handbagImages[i],
  }));
  const coverItems = Array.from({ length: coverCount }, (_, i) => ({
    label: coverImages[i] ? `${name} Cover 0${i + 1}` : `${name} Cover Placeholder 0${i + 1}`,
    image: coverImages[i],
  }));

  return (
    <>
      <Navigation />
      <main>
        <section className="pt-32 md:pt-40 pb-8 md:pb-10 px-8 md:px-16">
          <div className="max-w-[1600px] mx-auto">
            <h1
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.75rem',
                fontWeight: 400,
                letterSpacing: '0.25em',
              }}
              className="text-neutral-900 text-left"
            >
              {name}
            </h1>
          </div>
        </section>

        <div className="h-px max-w-[1600px] mx-auto bg-neutral-100" />

        <section className="py-20 md:py-24 px-8 md:px-16">
          <div className="max-w-[1600px] mx-auto">
            <ProductPlaceholderGrid title="Handbags" items={handbagItems} />
          </div>
        </section>

        <div className="h-px max-w-[1600px] mx-auto bg-neutral-100" />

        <section className="py-20 md:py-24 px-8 md:px-16">
          <div className="max-w-[1600px] mx-auto">
            <ProductPlaceholderGrid title="Covers" items={coverItems} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
