export type ProductGridItem = {
  label: string;
  image?: string;
};

export function ProductPlaceholderGrid({ title, items }: { title: string; items: ProductGridItem[] }) {
  return (
    <div>
      <h2
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.7rem',
          fontWeight: 400,
          letterSpacing: '0.22em',
        }}
        className="uppercase text-neutral-400 mb-10 md:mb-14 text-left"
      >
        {title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {items.map((item) => (
          <div key={item.label} className="aspect-[4/5] bg-[#EDEBE7] flex items-center justify-center overflow-hidden">
            {item.image ? (
              <img src={item.image} alt={item.label} className="h-full w-full object-cover object-center" />
            ) : (
              <p className="text-[10px] md:text-xs tracking-[0.2em] uppercase text-neutral-400 text-center px-6">
                {item.label}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
