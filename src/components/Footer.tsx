import { useState } from 'react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Visit Us', href: '#location' },
];

const socials = [
  { label: 'Instagram', icon: '📷', href: 'https://instagram.com' },
  { label: 'Facebook', icon: '👍', href: 'https://facebook.com' },
  { label: 'Twitter', icon: '🐦', href: 'https://twitter.com' },
];

function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer className="bg-espresso-dark text-cream/80">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-display text-2xl font-bold text-cream">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-caramel text-lg text-espresso-dark">
                ☕
              </span>
              Hearth &amp; Bean
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Small-batch coffee, roasted in-house and served with warmth. Your
              neighborhood spot to slow down and savor the moment.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 text-lg transition-colors hover:bg-caramel hover:text-espresso-dark"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-bold text-cream">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-caramel-light">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-bold text-cream">
              Stay in the Loop
            </h3>
            <p className="mb-4 text-sm">
              Get news on seasonal blends and events.
            </p>
            {submitted ? (
              <p className="rounded-lg bg-caramel/20 px-4 py-3 text-sm text-caramel-light">
                Thanks for subscribing! ☕
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="rounded-full bg-cream/10 px-4 py-2.5 text-sm text-cream placeholder:text-cream/40 outline-none ring-1 ring-cream/15 focus:ring-caramel"
                />
                <button
                  type="submit"
                  className="rounded-full bg-caramel px-4 py-2.5 text-sm font-semibold text-espresso-dark transition-colors hover:bg-caramel-light"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-cream/10 pt-6 text-center text-sm text-cream/50">
          © {new Date().getFullYear()} Hearth &amp; Bean Coffee. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
