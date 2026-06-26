import { useState } from 'react';
import { Link } from 'react-router';
import { Heart, User, ShoppingBag, X, ChevronDown } from 'lucide-react';
import syclareLogo from '../../assets/syclare-logo-word.png';

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <button
      aria-label={open ? 'Close menu' : 'Open menu'}
      className="flex flex-col justify-center gap-[5px] w-8 h-8 hover:opacity-50 transition-opacity duration-200"
    >
      <span
        className="block h-px bg-neutral-900 transition-all duration-300 origin-center"
        style={{ transform: open ? 'translateY(6px) rotate(45deg)' : 'none' }}
      />
      <span
        className="block h-px bg-neutral-900 transition-all duration-300"
        style={{ opacity: open ? 0 : 1 }}
      />
      <span
        className="block h-px bg-neutral-900 transition-all duration-300 origin-center"
        style={{ transform: open ? 'translateY(-6px) rotate(-45deg)' : 'none' }}
      />
    </button>
  );
}

type MenuItem = {
  label: string;
  href: string;
  submenu?: { label: string; href: string }[];
};

const menuItems: MenuItem[] = [
  { label: 'Brand', href: '#' },
  { label: 'Boutique', href: '#' },
  { label: 'Product Features', href: '#' },
  {
    label: 'Products',
    href: '#',
    submenu: [
      { label: 'View All', href: '/product/view-all' },
      { label: 'Abby', href: '/product/abby' },
      { label: 'Bella', href: '/product/bella' },
      { label: 'Others', href: '/product/others' },
      { label: 'Sale', href: '/product/sale' },
    ],
  },
  { label: 'Notice', href: '#' },
  { label: 'Contact Us', href: '#' },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHovered, setHeaderHovered] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  const showHeaderBar = headerHovered || menuOpen;

  return (
    <>
      {/* Top bar */}
      <nav
        onMouseEnter={() => setHeaderHovered(true)}
        onMouseLeave={() => setHeaderHovered(false)}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ease-in-out bg-white md:bg-transparent ${
          showHeaderBar ? 'md:bg-white' : ''
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-8 py-5">
          <div className="flex items-center justify-between">
            {/* Left — hamburger */}
            <div className="flex-1 flex items-center">
              <button onClick={() => setMenuOpen(true)} className="focus:outline-none">
                <HamburgerIcon open={false} />
              </button>
            </div>

            {/* Center — wordmark */}
            <div className="flex-shrink-0">
              <Link to="/" className="block focus:outline-none">
                <img
                  src={syclareLogo}
                  alt="SYCLARE"
                  className="w-[90px] sm:w-[110px] md:w-[140px] h-auto select-none"
                />
              </Link>
            </div>

            {/* Right — Contact + icons */}
            <div className="flex-1 flex items-center justify-end gap-7">
              <a
                href="#"
                className="hidden md:inline text-[11px] tracking-[0.18em] uppercase text-neutral-700 hover:opacity-50 transition-opacity duration-200"
              >
                Contact
              </a>
              <button aria-label="Wishlist" className="hover:opacity-50 transition-opacity duration-200">
                <Heart className="w-[18px] h-[18px]" strokeWidth={1.25} />
              </button>
              <button aria-label="My Account" className="hover:opacity-50 transition-opacity duration-200">
                <User className="w-[18px] h-[18px]" strokeWidth={1.25} />
              </button>
              <button aria-label="Shopping Bag" className="hover:opacity-50 transition-opacity duration-200">
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.25} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay backdrop */}
      <div
        className="fixed inset-0 z-[60] bg-black/20 backdrop-blur-[2px] transition-opacity duration-500"
        style={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'auto' : 'none' }}
        onClick={() => setMenuOpen(false)}
      />

      {/* Slide-in menu panel */}
      <div
        className="fixed top-0 left-0 z-[70] h-full w-full md:w-[420px] bg-white flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ transform: menuOpen ? 'translateX(0)' : 'translateX(-100%)' }}
      >
        {/* Panel header */}
        <div className="flex items-center justify-between px-10 py-6 border-b border-neutral-100">
          <span
            style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.28em' }}
            className="text-neutral-900"
          >
            SYCLARE
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="hover:opacity-50 transition-opacity duration-200"
          >
            <X className="w-5 h-5" strokeWidth={1.25} />
          </button>
        </div>

        {/* Primary nav */}
        <div className="flex-1 flex flex-col justify-between overflow-y-auto">
          <div className="px-10 pt-12 pb-8">
            <ul className="space-y-0">
              {menuItems.map((item) => {
                const isOpen = Boolean(item.submenu) && productOpen;

                return (
                  <li key={item.label}>
                    {item.submenu ? (
                      <button
                        onClick={() => setProductOpen((prev) => !prev)}
                        aria-expanded={isOpen}
                        className="group w-full flex items-center justify-between py-6 hover:opacity-50 transition-opacity duration-200"
                      >
                        <span
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 'clamp(1.05rem, 1.6vw, 1.35rem)',
                            fontWeight: 400,
                            letterSpacing: '0.04em',
                          }}
                          className="text-neutral-900"
                        >
                          {item.label}
                        </span>
                        <ChevronDown
                          className="w-4 h-4 text-neutral-400 transition-transform duration-300"
                          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                          strokeWidth={1.25}
                        />
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center py-6 hover:opacity-50 transition-opacity duration-200"
                      >
                        <span
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 'clamp(1.05rem, 1.6vw, 1.35rem)',
                            fontWeight: 400,
                            letterSpacing: '0.04em',
                          }}
                          className="text-neutral-900"
                        >
                          {item.label}
                        </span>
                      </a>
                    )}

                    {item.submenu && (
                      <div
                        className="overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
                        style={{ maxHeight: isOpen ? `${item.submenu.length * 48 + 16}px` : '0px' }}
                      >
                        <ul className="pb-4">
                          {item.submenu.map((sub) => {
                            const subStyle = {
                              fontFamily: "'Inter', sans-serif",
                              fontSize: '0.8rem',
                              fontWeight: 300,
                              letterSpacing: '0.08em',
                            };
                            const subClassName =
                              'block py-2.5 pl-1 text-neutral-500 hover:text-neutral-900 transition-colors duration-200';

                            return (
                              <li key={sub.label}>
                                {sub.href.startsWith('/') ? (
                                  <Link
                                    to={sub.href}
                                    onClick={() => setMenuOpen(false)}
                                    style={subStyle}
                                    className={subClassName}
                                  >
                                    {sub.label}
                                  </Link>
                                ) : (
                                  <a
                                    href={sub.href}
                                    onClick={() => setMenuOpen(false)}
                                    style={subStyle}
                                    className={subClassName}
                                  >
                                    {sub.label}
                                  </a>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}

                    <div className="h-px bg-neutral-100" />
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Footer */}
          <div className="px-10 py-8 border-t border-neutral-100">
            <p className="text-[10px] tracking-[0.12em] uppercase text-neutral-300">
              © 2026 SYCLARE. Seoul.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
