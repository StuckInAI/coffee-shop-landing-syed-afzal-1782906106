import type { MenuItem } from '@/types';

const items: MenuItem[] = [
  {
    name: 'Classic Flat White',
    description: 'Silky microfoam over a double shot of our house espresso.',
    price: '$4.50',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Caramel Latte',
    description: 'Espresso, steamed milk, and a ribbon of house-made caramel.',
    price: '$5.25',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Cold Brew',
    description: 'Steeped 18 hours for a smooth, low-acid, refreshing cup.',
    price: '$4.75',
    image:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Almond Croissant',
    description: 'Buttery, flaky layers filled with sweet almond cream.',
    price: '$4.00',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Blueberry Muffin',
    description: 'Baked fresh each morning, bursting with real blueberries.',
    price: '$3.50',
    image:
      'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Matcha Latte',
    description: 'Stone-ground ceremonial matcha whisked with steamed milk.',
    price: '$5.00',
    image:
      'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
  },
];

function MenuPreview() {
  return (
    <section id="menu" className="bg-cream-dark/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-caramel">
            Our Favorites
          </p>
          <h2 className="font-display text-3xl font-bold text-espresso sm:text-4xl">
            A taste of the menu
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.name}
              className="overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-5">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold text-espresso">
                    {item.name}
                  </h3>
                  <span className="whitespace-nowrap font-semibold text-caramel">
                    {item.price}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-mocha">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#location"
            className="inline-block rounded-full border-2 border-espresso px-8 py-3 font-semibold text-espresso transition-colors hover:bg-espresso hover:text-cream"
          >
            See Full Menu In Store
          </a>
        </div>
      </div>
    </section>
  );
}

export default MenuPreview;
