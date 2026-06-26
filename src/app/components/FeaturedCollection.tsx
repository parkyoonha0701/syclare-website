export function FeaturedCollection() {
  const products = [
    {
      id: 1,
      name: "The Architectural Tote",
      description: "Structured silhouette in Italian leather",
      price: "$1,850"
    },
    {
      id: 2,
      name: "The Minimal Shoulder",
      description: "Clean lines with subtle hardware",
      price: "$1,450"
    },
    {
      id: 3,
      name: "The Evening Clutch",
      description: "Refined form for quiet elegance",
      price: "$980"
    },
    {
      id: 4,
      name: "The Structured Satchel",
      description: "Timeless precision in every detail",
      price: "$2,100"
    }
  ];

  return (
    <section className="py-32 px-8 bg-white">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h3 
            className="mb-4"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 300,
              letterSpacing: '0.02em'
            }}
          >
            Featured Collection
          </h3>
          <p className="text-xs tracking-[0.15em] uppercase text-neutral-500">
            Signature Pieces
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div 
              key={product.id}
              className="group cursor-pointer"
            >
              {/* Product Image Placeholder */}
              <div className="relative aspect-[3/4] mb-6 bg-neutral-100 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-50 to-neutral-150 group-hover:scale-105 transition-transform duration-700">
                  <p className="text-xs tracking-[0.15em] uppercase text-neutral-300">
                    Product Image
                  </p>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-center">
                <h4 
                  className="mb-2"
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '1.125rem',
                    fontWeight: 400,
                    letterSpacing: '0.02em'
                  }}
                >
                  {product.name}
                </h4>
                <p className="text-xs text-neutral-500 mb-3 tracking-wide">
                  {product.description}
                </p>
                <p className="text-sm tracking-[0.1em]">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
