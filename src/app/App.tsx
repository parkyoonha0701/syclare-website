import { Routes, Route } from 'react-router';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { BrandIntro } from './components/BrandIntro';
import { ProductEntry } from './components/ProductEntry';
import { BoutiqueSection } from './components/BoutiqueSection';
import { Footer } from './components/Footer';
import { ProductPage } from './pages/ProductPage';
import { ProductViewAllPage } from './pages/ProductViewAllPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <BrandIntro />
        <ProductEntry />
        <BoutiqueSection />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/view-all" element={<ProductViewAllPage />} />
        <Route path="/product/abby" element={<ProductDetailPage name="Abby" />} />
        <Route
          path="/product/bella"
          element={
            <ProductDetailPage
              name="Bella"
              handbagImages={[
                '/images/bella-handbag-01.jpg',
                '/images/bella-handbag-02.jpg',
                '/images/bella-handbag-03.jpg',
              ]}
              coverImages={[
                '/images/bella-cover-01.jpg',
                '/images/bella-cover-02.jpg',
                '/images/bella-cover-03.jpg',
                '/images/bella-cover-04.jpg',
              ]}
            />
          }
        />
        <Route path="/product/covers/abby" element={<ProductPage title="Abby Cover" />} />
        <Route path="/product/covers/bella" element={<ProductPage title="Bella Cover" />} />
        <Route path="/product/others" element={<ProductPage title="Others" />} />
        <Route path="/product/sale" element={<ProductPage title="Sale" />} />
      </Routes>
    </div>
  );
}
