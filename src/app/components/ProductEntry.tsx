import { Link } from 'react-router';

const products = [
  { name: 'Abby', label: 'Abby Product Image Placeholder', href: '/product/abby', image: null },
  { name: 'Bella', label: 'Bella Product Image Placeholder', href: '/product/bella', image: '/images/bella-homepage.jpg' },
];

export function ProductEntry() {
  return (
    <section className="pt-10 md:pt-14 pb-10 md:pb-14 px-8 md:px-16 bg-white">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        {products.map((product) => (
          <Link key={product.name} to={product.href} className="group block">
            <div className="relative aspect-[4/4.4] bg-[#EDEBE7] flex items-center justify-center overflow-hidden">
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 'clamp(1.05rem, 1.6vw, 1.3rem)',
                  fontWeight: 400,
                  letterSpacing: '0.06em',
                }}
                className="absolute top-5 md:top-8 left-1/2 -translate-x-1/2 z-10 text-neutral-900 group-hover:opacity-60 transition-opacity duration-300"
              >
                {product.name}
              </span>
              {product.image ? (
                <img
                  src={product.image}
                  alt={`${product.name} handbag`}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <p className="text-[10px] md:text-xs tracking-[0.2em] uppercase text-neutral-400 text-center px-6">
                  {product.label}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
