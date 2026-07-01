import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    quote:
      'The flat white here is the best in the city, hands down. I stop by every morning before work and it never disappoints.',
    name: 'Sofia Reyes',
    role: 'Regular since 2019',
    rating: 5,
  },
  {
    quote:
      'Such a warm, welcoming spot. The staff remember my order and the almond croissants are dangerously good.',
    name: 'James Whitfield',
    role: 'Local writer',
    rating: 5,
  },
  {
    quote:
      'You can taste the freshness in every cup. It’s clear they care about the coffee and the people who drink it.',
    name: 'Priya Nair',
    role: 'Coffee enthusiast',
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="mb-4 flex gap-1 text-caramel-light">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  );
}

function Testimonials() {
  return (
    <section className="bg-espresso py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-caramel-light">
            Kind Words
          </p>
          <h2 className="font-display text-3xl font-bold text-cream sm:text-4xl">
            Loved by our regulars
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl bg-cream/5 p-8 ring-1 ring-cream/10 backdrop-blur"
            >
              <Stars count={t.rating} />
              <blockquote className="flex-1 leading-relaxed text-cream/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-cream/10 pt-5">
                <p className="font-semibold text-cream">{t.name}</p>
                <p className="text-sm text-cream/60">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
