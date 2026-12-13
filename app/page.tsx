
const whatsapp = "919447220190";

const services = [
  {
    number: "01",
    name: "Houseboat Experiences",
    description:
      "Discover the tranquil backwaters of Alappuzha aboard SNM Houseboats. Designed for unforgettable moments.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",
    detail: "2, 3 & 4 Bedroom Houseboats",
    link: "#contact",
  },
  {
    number: "02",
    name: "Luxury Urbania",
    description:
      "Travel across Kerala in comfort with our 2026 model Force Urbania, featuring spacious interiors and full AC.",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=85",
    detail: "16+1 Seats · Full AC",
    link: "#contact",
  },
  {
    number: "03",
    name: "Kerala Journeys",
    description:
      "From misty mountains to peaceful beaches, discover the beauty of God's Own Country with us.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    detail: "Explore Destinations Across Kerala",
    link: "#contact",
  },
];

function EnquireLink({ label }: { label: string }) {
  return (
    <a
      href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
        `Hello SPNM Travels, I would like to enquire about ${label}.`
      )}`}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-3 text-sm font-semibold text-[#d4e8cb] hover:text-white transition"
    >
      Enquire Now <span>↗</span>
    </a>
  );
}

export default function Home() {
  return (
    <main className="bg-[#f8faf6] text-[#193326]">

      {/* NAVIGATION */}
      <header className="absolute top-0 left-0 z-50 w-full border-b border-white/20">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">

          <a href="#" className="text-2xl font-bold tracking-tight text-white">
            SPNM<span className="text-[#c6e0b8]">.</span>
            <span className="block text-[9px] font-medium uppercase tracking-[5px]">
              Travels
            </span>
          </a>

          <div className="hidden items-center gap-9 text-xs font-medium uppercase tracking-[2px] text-white/85 md:flex">
            <a href="#home" className="hover:text-[#c6e0b8]">Home</a>
            <a href="#experiences" className="hover:text-[#c6e0b8]">Experiences</a>
            <a href="#about" className="hover:text-[#c6e0b8]">About</a>
            <a href="#contact" className="hover:text-[#c6e0b8]">Contact</a>
          </div>

          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="border border-white/60 px-5 py-3 text-[10px] font-semibold uppercase tracking-[2px] text-white transition hover:bg-white hover:text-[#193326]"
          >
            Plan Your Trip ↗
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-[750px] items-center overflow-hidden bg-[#193326] md:min-h-[850px]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=2200&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071b13]/85 via-[#071b13]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071b13]/65 via-transparent to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-48 lg:px-10">

          <p className="mb-8 text-xs font-medium uppercase tracking-[5px] text-[#d4e8cb]">
            Cherthala · Kochi · Kerala
          </p>

          <h1 className="max-w-4xl text-5xl font-light leading-[1.12] tracking-tight text-white sm:text-6xl md:text-8xl">
            Discover
            <br />
            <span className="font-serif italic text-[#d4e8cb]">
              Kerala
            </span>
            , Beyond
            <br />
            The Ordinary.
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-white/75 md:text-lg">
            Extraordinary journeys begin with exceptional experiences.
            Explore Kerala through luxury houseboats, comfortable journeys
            and thoughtfully planned travel experiences.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-7">
            <a
              href="#experiences"
              className="bg-[#d4e8cb] px-8 py-4 text-xs font-bold uppercase tracking-[2px] text-[#193326] transition hover:bg-white"
            >
              Explore Experiences ↗
            </a>

            <EnquireLink label="travel services" />
          </div>

          <div className="mt-24 flex items-center gap-4 text-[10px] uppercase tracking-[3px] text-white/65">
            <span className="h-px w-12 bg-[#d4e8cb]" />
            Your journey. Our passion.
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="px-6 py-24 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center lg:gap-24">

          <div>
            <p className="text-xs uppercase tracking-[4px] text-[#789b77]">
              Welcome to SPNM Travels
            </p>

            <h2 className="mt-7 text-4xl font-light leading-tight md:text-6xl">
              Travel is not just
              <br />
              about destinations.
              <br />
              <span className="font-serif italic text-[#789b77]">
                It is about moments.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-[#69796d]">
              At SPNM Travels, we bring together comfortable transportation
              and memorable travel experiences. From peaceful backwater
              stays in Alappuzha to journeys across Kerala, we help you
              discover the beauty of every destination.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-[#dce6d9] pt-8">
              <div>
                <p className="text-3xl font-light text-[#193326]">01</p>
                <p className="mt-2 text-xs uppercase tracking-[2px] text-[#789b77]">
                  Personalised Travel
                </p>
              </div>
              <div>
                <p className="text-3xl font-light text-[#193326]">02</p>
                <p className="mt-2 text-xs uppercase tracking-[2px] text-[#789b77]">
                  Comfortable Journeys
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section id="experiences" className="bg-[#edf2e9] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[4px] text-[#789b77]">
                Curated Experiences
              </p>
              <h2 className="mt-5 text-4xl font-light md:text-6xl">
                Travel Your Way.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#69796d]">
              Explore our travel services and find the experience
              that makes your journey special.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group overflow-hidden bg-white"
              >
                <div className="relative h-[390px] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                  <span className="absolute bottom-6 left-7 text-xs tracking-[3px] text-white">
                    {service.number} / 03
                  </span>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-medium">
                    {service.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#778278]">
                    {service.description}
                  </p>

                  <p className="mt-6 border-t border-[#e4ebe1] pt-5 text-[10px] font-semibold uppercase tracking-[2px] text-[#789b77]">
                    {service.detail}
                  </p>

                  <div className="mt-7">
                    <a
                      href={service.link}
                      className="text-xs font-bold uppercase tracking-[2px] hover:text-[#789b77]"
                    >
                      Discover More →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* URBANIA HIGHLIGHT */}
      <section className="relative overflow-hidden bg-[#193326] px-6 py-28 text-white md:py-36">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <p className="text-xs uppercase tracking-[4px] text-[#c6e0b8]">
              Travel in Comfort
            </p>

            <h2 className="mt-7 text-5xl font-light leading-tight md:text-6xl">
              Every Mile.
              <br />
              <span className="font-serif italic text-[#c6e0b8]">
                An Experience.
              </span>
            </h2>

            <p className="mt-7 max-w-md leading-8 text-white/65">
              Discover comfortable group travel with our 2026 model
              Force Urbania. Enjoy spacious seating and full AC for
              journeys across Kerala.
            </p>

            <div className="mt-10 flex flex-wrap gap-10">
              <div>
                <p className="text-3xl font-light">16+1</p>
                <p className="mt-2 text-[10px] uppercase tracking-[2px] text-white/55">
                  Seating Capacity
                </p>
              </div>

              <div>
                <p className="text-3xl font-light">₹6,500</p>
                <p className="mt-2 text-[10px] uppercase tracking-[2px] text-white/55">
                  Per Day · 100 km
                </p>
              </div>
            </div>

            <div className="mt-10">
              <EnquireLink label="Urbania rental" />
            </div>
          </div>

          <div className="relative h-[360px] md:h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1400&q=90"
              alt="Luxury passenger transportation"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 border border-white/20" />
          </div>
        </div>
      </section>

      {/* KERALA DESTINATIONS */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[4px] text-[#789b77]">
              The Beauty of God's Own Country
            </p>
            <h2 className="mt-5 text-4xl font-light md:text-6xl">
              Kerala Awaits.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                name: "Alappuzha",
                image: "photo-1602216056096-3b40cc0c9944",
              },
              {
                name: "Munnar",
                image: "photo-1464822759023-fed622ff2c3b",
              },
              {
                name: "Wayanad",
                image: "photo-1472396961693-142e6e269027",
              },
              {
                name: "Kochi",
                image: "photo-1512343879784-a960bf40e7f2",
              },
            ].map((place) => (
              <div key={place.name} className="group relative h-64 overflow-hidden md:h-96">
                <img
                  src={`https://images.unsplash.com/${place.image}?auto=format&fit=crop&w=800&q=85`}
                  alt={place.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <h3 className="absolute bottom-7 left-6 font-serif text-2xl italic text-white">
                  {place.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#e5eee1] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-5xl text-center">

          <p className="text-xs uppercase tracking-[4px] text-[#789b77]">
            Your Next Adventure Begins Here
          </p>

          <h2 className="mt-7 text-5xl font-light leading-tight md:text-7xl">
            Let's Make Your
            <br />
            <span className="font-serif italic text-[#789b77]">
              Journey Memorable.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl leading-8 text-[#69796d]">
            Whether you're planning a houseboat stay, a family trip
            or a comfortable road journey, our team is ready to help.
          </p>

          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
              "Hello SPNM Travels, I would like to plan a trip."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-block bg-[#193326] px-10 py-5 text-xs font-bold uppercase tracking-[2px] text-white transition hover:bg-[#315a40]"
          >
            Start Your Enquiry ↗
          </a>

          <div className="mt-16 grid gap-7 border-t border-[#cad9c5] pt-10 md:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[2px] text-[#789b77]">
                Call Us
              </p>
              <p className="mt-3 text-sm">9447220190</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[2px] text-[#789b77]">
                Email
              </p>
              <p className="mt-3 text-sm">prasadchertala@gmail.com</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[2px] text-[#789b77]">
                Locations
              </p>
              <p className="mt-3 text-sm">Cherthala · Kochi</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#10251b] px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <h3 className="text-3xl font-bold">
              SPNM<span className="text-[#c6e0b8]">.</span>
            </h3>
            <p className="mt-2 text-xs uppercase tracking-[4px] text-white/50">
              Travels
            </p>
          </div>

          <p className="text-xs text-white/50">
            Cherthala · Kochi · Kerala
          </p>

          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} SPNM Travels. All rights reserved.
          </p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={`https://wa.me/${whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact SPNM Travels on WhatsApp"
        className="fixed bottom-7 right-7 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-xl transition hover:scale-110"
      >
        ☎
      </a>

    </main>
  );
}
