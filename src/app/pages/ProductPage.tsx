import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';

export function ProductPage({ title }: { title: string }) {
  return (
    <>
      <Navigation />
      <main className="min-h-screen flex items-center justify-center px-8">
        <h1
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            fontWeight: 300,
            letterSpacing: '0.15em',
          }}
          className="text-neutral-900"
        >
          {title}
        </h1>
      </main>
      <Footer />
    </>
  );
}
