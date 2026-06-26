import { useState } from 'react';
import { Link } from 'react-router';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ProductPlaceholderGrid, type ProductGridItem } from '../components/ProductPlaceholderGrid';

const handbagPlaceholders = [
  'Handbag Placeholder 01',
  'Handbag Placeholder 02',
  'Handbag Placeholder 03',
  'Handbag Placeholder 04',
].map((label) => ({ label }));

const coverPlaceholders = [
  'Cover Placeholder 01',
  'Cover Placeholder 02',
  'Cover Placeholder 03',
  'Cover Placeholder 04',
].map((label) => ({ label }));

function ViewMoreMenu({ label, links }: { label: string; links: { name: string; href: string }[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center">
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="border border-neutral-300 px-10 py-3 text-[11px] tracking-[0.2em] uppercase text-neutral-900 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-colors duration-300"
      >
        {label}
      </button>
      <div
        className="overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ maxHeight: open ? `${links.length * 44 + 24}px` : '0px' }}
      >
        <div className="flex flex-col items-center pt-6 gap-1">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-xs tracking-[0.12em] text-neutral-500 hover:text-neutral-900 transition-colors duration-200 py-1.5"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductGridSection({
  title,
  items,
  viewMoreLabel,
  links,
}: {
  title: string;
  items: ProductGridItem[];
  viewMoreLabel: string;
  links: { name: string; href: string }[];
}) {
  return (
    <section className="py-20 md:py-24 px-8 md:px-16">
      <div className="max-w-[1600px] mx-auto">
        <ProductPlaceholderGrid title={title} items={items} />

        <div className="mt-16">
          <ViewMoreMenu label={viewMoreLabel} links={links} />
        </div>
      </div>
    </section>
  );
}

export function ProductViewAllPage() {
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
              className="uppercase text-neutral-900 text-left"
            >
              View All
            </h1>
          </div>
        </section>

        <div className="h-px max-w-[1600px] mx-auto bg-neutral-100" />

        <ProductGridSection
          title="Handbags"
          items={handbagPlaceholders}
          viewMoreLabel="View More Handbags"
          links={[
            { name: 'Abby', href: '/product/abby' },
            { name: 'Bella', href: '/product/bella' },
          ]}
        />

        <div className="h-px max-w-[1600px] mx-auto bg-neutral-100" />

        <ProductGridSection
          title="Covers"
          items={coverPlaceholders}
          viewMoreLabel="View More Covers"
          links={[
            { name: 'Abby', href: '/product/covers/abby' },
            { name: 'Bella', href: '/product/covers/bella' },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
