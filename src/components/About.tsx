function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
            alt="Barista pouring latte art"
            loading="lazy"
            className="h-80 w-full rounded-2xl object-cover shadow-lg sm:h-[26rem]"
          />
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-caramel px-6 py-5 text-espresso-dark shadow-xl sm:block">
            <p className="font-display text-3xl font-bold">12+</p>
            <p className="text-sm font-medium">years of roasting</p>
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-caramel">
            Our Story
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight text-espresso sm:text-4xl">
            Born from a love of the perfect cup
          </h2>
          <p className="mt-6 leading-relaxed text-mocha">
            Hearth &amp; Bean started as a tiny cart on the corner of Elm Street,
            run by two friends who believed great coffee should feel like coming
            home. What began with a single roaster and a lot of early mornings
            has grown into the warm little shop you see today.
          </p>
          <p className="mt-4 leading-relaxed text-mocha">
            We still roast every batch ourselves, still greet regulars by name,
            and still pour every cup like it matters — because to us, it does.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80"
              alt="Founder"
              loading="lazy"
              className="h-14 w-14 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-espresso">Maya &amp; Theo</p>
              <p className="text-sm text-mocha">Founders &amp; Head Roasters</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
