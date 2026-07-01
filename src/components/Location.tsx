const hours = [
  { day: 'Monday – Friday', time: '6:30 AM – 7:00 PM' },
  { day: 'Saturday', time: '7:00 AM – 8:00 PM' },
  { day: 'Sunday', time: '7:30 AM – 5:00 PM' },
];

const ADDRESS = '128 Elm Street, Rosewood District';
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS,
)}`;

function Location() {
  return (
    <section id="location" className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <div className="grid items-stretch gap-8 md:grid-cols-2">
        <div className="flex flex-col justify-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-caramel">
            Come Say Hello
          </p>
          <h2 className="font-display text-3xl font-bold text-espresso sm:text-4xl">
            Find us in Rosewood
          </h2>

          <div className="mt-6 flex items-start gap-3 text-mocha">
            <span className="mt-0.5 text-xl text-caramel">📍</span>
            <p className="leading-relaxed">
              128 Elm Street
              <br />
              Rosewood District, CA 90210
            </p>
          </div>

          <div className="mt-8">
            <h3 className="mb-4 font-display text-lg font-bold text-espresso">
              Opening Hours
            </h3>
            <ul className="space-y-3">
              {hours.map((h) => (
                <li
                  key={h.day}
                  className="flex items-center justify-between border-b border-cream-dark pb-3 text-sm"
                >
                  <span className="font-medium text-espresso">{h.day}</span>
                  <span className="text-mocha">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={MAP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block w-full rounded-full bg-caramel px-8 py-3.5 text-center font-semibold text-espresso-dark shadow-sm transition-transform hover:scale-105 hover:bg-caramel-light sm:w-auto"
          >
            Get Directions
          </a>
        </div>

        <a
          href={MAP_URL}
          target="_blank"
          rel="noreferrer"
          className="group relative block h-72 overflow-hidden rounded-2xl shadow-lg md:h-auto"
        >
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1000&q=80"
            alt="Map of shop location"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 grid place-items-center bg-espresso-dark/40 transition-colors group-hover:bg-espresso-dark/30">
            <span className="rounded-full bg-cream px-6 py-3 font-semibold text-espresso shadow-lg">
              Open in Maps →
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}

export default Location;
