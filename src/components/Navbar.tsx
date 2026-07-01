import { useState, useEffect } from 'react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#location' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/95 shadow-md backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#home"
          className={`flex items-center gap-2 font-display text-2xl font-bold tracking-tight ${
            scrolled ? 'text-espresso' : 'text-cream'
          }`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-caramel text-lg text-espresso-dark">
            ☕
          </span>
          Hearth &amp; Bean
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-caramel ${
                  scrolled ? 'text-espresso' : 'text-cream'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#menu"
          className="hidden rounded-full bg-caramel px-5 py-2.5 text-sm font-semibold text-espresso-dark shadow-sm transition-transform hover:scale-105 hover:bg-caramel-light md:inline-block"
        >
          Order Now
        </a>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className={`grid h-10 w-10 place-items-center rounded-lg md:hidden ${
            scrolled ? 'text-espresso' : 'text-cream'
          }`}
        >
          <span className="text-2xl">{open ? '✕' : '☰'}</span>
        </button>
      </nav>

      {open && (
        <div className="mx-4 mb-3 rounded-2xl bg-cream p-4 shadow-lg md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 font-medium text-espresso hover:bg-cream-dark"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#menu"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-full bg-caramel px-4 py-3 text-center font-semibold text-espresso-dark"
              >
                Order Now
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
