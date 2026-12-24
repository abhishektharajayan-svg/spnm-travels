
"use client";

import { useState, type FormEvent } from "react";

const WHATSAPP = "919447220190";

const heroImage =
  "https://parkplus-bkt-img.parkplus.io/production/crawler/public/Crawler6423930242e111efba40c2b39d074c57_20240716010528733510.jpg";

const gallery = [
  {
    title: "The exterior",
    subtitle: "A refined travel experience",
    image: heroImage,
    className: "md:row-span-2",
  },
  {
    title: "Group journeys",
    subtitle: "Room for everyone",
    image: heroImage,
    className: "",
  },
  {
    title: "Travel in comfort",
    subtitle: "Designed for the journey",
    image: heroImage,
    className: "",
  },
];

const services = [
  {
    number: "01",
    title: "AC Bus Rentals",
    description:
      "Group transportation for family journeys, functions and travel across Kerala.",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    title: "Kerala Tour Packages",
    description:
      "Discover Kerala's landscapes, destinations and memorable experiences.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    title: "Houseboat Experiences",
    description:
      "Experience the beautiful backwaters of Alappuzha with SNM Houseboats.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function Home() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [passengers, setPassengers] = useState("1–5");
  const [details, setDetails] = useState("");

  function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const text = `Hello SPNM Travels,

I would like to enquire about Urbania rental.

Name: ${name}
Phone: ${phone}
Travel date: ${date}
Pickup: ${pickup}
Destination: ${destination}
Passengers: ${passengers}
Additional details: ${details}`;

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <main className="overflow-hidden bg-[#f4f0e8] text-[#172432]">

      {/* NAVIGATION */}
      <header className="absolute left-0 top-0 z-50 w-full border-b border-white/20">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">

          <a href="#home" className="text-white">
            <span className="text-2xl font-semibold tracking-[3px]">
              SPNM<span className="text-[#c8aa78]">.</span>
            </span>
            <span className="mt-1 block text-[9px] uppercase tracking-[5px] text-white/70">
              Travels
            </span>
          </a>

          <div className="hidden items-center gap-9 text-[10px] font-medium uppercase tracking-[2px] text-white/90 md:flex">
            <a href="#home" className="transition hover:text-[#c8aa78]">Home</a>
            <a href="#urbania" className="transition hover:text-[#c8aa78]">Urbania</a>
            <a href="#services" className="transition hover:text-[#c8aa78]">Services</a>
            <a href="#about" className="transition hover:text-[#c8aa78]">About</a>
            <a href="#contact" className="transition hover:text-[#c8aa78]">Contact</a>
          </div>

          <a
            href="#booking"
            className="border border-[#c8aa78] bg-[#c8aa78] px-5 py-3 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#172432] transition hover:bg-white hover:border-white"
          >
            Enquire Now ↗
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[760px] items-center bg-[#172432] md:min-h-[850px]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("${heroImage}")` }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101d2a]/95 via-[#101d2a]/75 to-[#101d2a]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101d2a]/65 via-transparent to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-44 lg:px-10">

          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-12 bg-[#c8aa78]" />
            <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#d8c39e]">
              Premium Group Transportation
            </p>
          </div>

          <h1 className="max-w-5xl text-5xl font-light leading-[1.12] tracking-tight text-white sm:text-6xl md:text-8xl">
            The journey
            <br />
            deserves
            <br />
            <span className="font-serif italic text-[#d8c39e]">
              something better.
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-sm leading-8 text-white/75 md:text-base">
            Discover a more comfortable way to travel together.
            Experience the 2026 Force Urbania with SPNM Travels
            across Kerala and beyond.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#booking"
              className="bg-[#c8aa78] px-8 py-5 text-[10px] font-bold uppercase tracking-[2px] text-[#172432] transition hover:bg-white"
            >
              Plan Your Journey ↗
            </a>

            <a
              href="#urbania"
              className="border border-white/60 px-8 py-5 text-[10px] font-semibold uppercase tracking-[2px] text-white transition hover:bg-white hover:text-[#172432]"
            >
              Discover Urbania
            </a>
          </div>

          <div className="mt-20 flex flex-wrap gap-12 border-t border-white/20 pt-8 text-white">
            <div>
              <p className="text-3xl font-light">2026</p>
              <p className="mt-2 text-[9px] uppercase tracking-[2px] text-white/60">Model</p>
            </div>
            <div>
              <p className="text-3xl font-light">16+1</p>
              <p className="mt-2 text-[9px] uppercase tracking-[2px] text-white/60">Seats</p>
            </div>
            <div>
              <p className="text-3xl font-light">Full AC</p>
              <p className="mt-2 text-[9px] uppercase tracking-[2px] text-white/60">Comfort</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 right-10 hidden text-[9px] uppercase tracking-[4px] text-white/60 md:block">
          Cherthala · Kochi · Kerala
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center lg:gap-24">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#a3865c]">
              The SPNM Experience
            </p>

            <h2 className="mt-7 text-4xl font-light leading-tight md:text-6xl">
              Travel is an art.
              <br />
              <span className="font-serif italic text-[#a3865c]">
                Make it memorable.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-[#68717a] md:text-base">
              At SPNM Travels, we bring together comfortable
              transportation and memorable travel experiences.
              Whether it is a family holiday, group outing or
              outstation journey, we help you travel together.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-[#dcd5c9] pt-8">
              <div>
                <p className="text-2xl font-light">01</p>
                <p className="mt-2 text-[9px] uppercase tracking-[2px] text-[#a3865c]">
                  Comfortable Travel
                </p>
              </div>
              <div>
                <p className="text-2xl font-light">02</p>
                <p className="mt-2 text-[9px] uppercase tracking-[2px] text-[#a3865c]">
                  Personalised Enquiries
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* URBANIA FEATURE */}
      <section id="urbania" className="bg-[#172432] px-6 py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 md:grid-cols-2 md:items-center lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#d8c39e]">
                The 2026 Force Urbania
              </p>

              <h2 className="mt-7 text-5xl font-light leading-tight md:text-6xl">
                Space to
                <br />
                travel.
                <br />
                <span className="font-serif italic text-[#d8c39e]">
                  Freedom to explore.
                </span>
              </h2>

              <p className="mt-7 max-w-md text-sm leading-8 text-white/65">
                Discover group travel with our 2026 Force Urbania.
                With a 16+1 seating configuration and full air
                conditioning, make your next journey more comfortable.
              </p>

              <div className="mt-10 flex flex-wrap gap-10 border-t border-white/15 pt-8">
                <div>
                  <p className="text-3xl font-light">16+1</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[2px] text-white/50">
                    Seating
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-light">2026</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[2px] text-white/50">
                    Model
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-light">Full AC</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[2px] text-white/50">
                    Comfort
                  </p>
                </div>
              </div>

              <a
                href="#booking"
                className="mt-10 inline-block bg-[#c8aa78] px-8 py-5 text-[10px] font-bold uppercase tracking-[2px] text-[#172432] transition hover:bg-white"
              >
                Enquire About Urbania ↗
              </a>
            </div>

            <div className="relative">
              <img
                src={heroImage}
                alt="Force Urbania exterior reference photograph"
                className="h-[360px] w-full object-cover md:h-[540px]"
              />
              <div className="absolute inset-0 border border-white/20" />
            </div>
          </div>

          {/* GALLERY */}
          <div className="mt-24 border-t border-white/15 pt-14">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] uppercase tracking-[4px] text-[#d8c39e]">
                  A closer look
                </p>
                <h3 className="mt-4 text-3xl font-light md:text-4xl">
                  The Urbania experience.
                </h3>
              </div>
              <p className="max-w-sm text-xs leading-7 text-white/50">
                A dedicated space for the vehicle exterior,
                interior and travel photographs.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {gallery.map((item) => (
                <div key={item.title} className="group relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-[260px] w-full object-cover transition duration-700 group-hover:scale-105 md:h-[320px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <p className="text-xl font-light text-white">{item.title}</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[2px] text-white/65">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PRICING */}
          <div className="mt-24 grid gap-8 border-t border-white/15 pt-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-[10px] uppercase tracking-[3px] text-[#d8c39e]">
                Chauffeur-driven rental
              </p>
              <p className="mt-4 text-5xl font-light">
                ₹6,500
                <span className="text-base text-white/50"> / day</span>
              </p>
              <p className="mt-3 text-xs text-white/60">
                100 km per day · Driver included
              </p>
            </div>

            <div className="md:text-right">
              <p className="text-sm leading-7 text-white/60">
                Have a different itinerary? Contact us for
                a quotation based on your travel requirements.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello SPNM Travels, I would like a quotation for Urbania rental.")}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block border border-[#c8aa78] px-7 py-4 text-[10px] font-bold uppercase tracking-[2px] text-[#d8c39e] transition hover:bg-[#c8aa78] hover:text-[#172432]"
              >
                Request a Quote ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRAVEL USE CASES */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#a3865c]">
            Travel together
          </p>

          <h2 className="mt-5 text-4xl font-light md:text-6xl">
            Every journey has
            <br />
            <span className="font-serif italic text-[#a3865c]">
              its own story.
            </span>
          </h2>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Family Holidays", "Comfortable transportation for family trips."],
              ["Group Outings", "Bring everyone together for the journey."],
              ["Functions & Events", "Travel arrangements for special occasions."],
              ["Outstation Travel", "Explore destinations beyond Kerala."],
            ].map(([title, description], index) => (
              <div key={title} className="border border-[#ded7ca] p-7 transition hover:border-[#a3865c]">
                <p className="text-xs text-[#a3865c]">0{index + 1}</p>
                <h3 className="mt-8 text-xl font-medium">{title}</h3>
                <p className="mt-4 text-xs leading-7 text-[#77818a]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section id="services" className="bg-[#eae4d9] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#a3865c]">
            Beyond Urbania
          </p>
          <h2 className="mt-5 text-4xl font-light md:text-5xl">
            More ways to explore.
          </h2>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.number} className="group bg-[#f8f5ef]">
                <div className="overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-[250px] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-8">
                  <p className="text-[10px] tracking-[3px] text-[#a3865c]">
                    {service.number}
                  </p>
                  <h3 className="mt-4 text-2xl font-medium">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#77818a]">
                    {service.description}
                  </p>
                  <a
                    href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello SPNM Travels, I would like to enquire about ${service.title}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 inline-block text-[10px] font-bold uppercase tracking-[2px] text-[#a3865c]"
                  >
                    Enquire Now ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-start lg:gap-24">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#a3865c]">
              Start your journey
            </p>

            <h2 className="mt-7 text-5xl font-light leading-tight md:text-6xl">
              Let's make
              <br />
              your next
              <br />
              <span className="font-serif italic text-[#a3865c]">
                trip happen.
              </span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-[#77818a]">
              Tell us about your travel plans. Send an enquiry
              directly through WhatsApp and our team can discuss
              availability and your trip requirements.
            </p>

            <div className="mt-12 border-t border-[#ded7ca] pt-8">
              <p className="text-[10px] uppercase tracking-[3px] text-[#a3865c]">
                Speak with us
              </p>
              <a href="tel:+919447220190" className="mt-4 block text-2xl">
                +91 94472 20190
              </a>
              <p className="mt-4 text-xs text-[#77818a]">
                Cherthala · Kochi · Kerala
              </p>
            </div>
          </div>

          <form
            onSubmit={sendEnquiry}
            className="border border-[#ded7ca] bg-white p-7 md:p-10"
          >
            <p className="text-[10px] uppercase tracking-[3px] text-[#a3865c]">
              Booking enquiry
            </p>
            <h3 className="mt-4 text-2xl font-medium">
              Tell us about your trip.
            </h3>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              <label className="text-[10px] font-semibold uppercase tracking-[1.5px]">
                Your name *
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="mt-3 w-full border border-[#e3ded4] bg-[#faf9f6] px-4 py-4 text-sm font-normal normal-case outline-none focus:border-[#a3865c]"
                />
              </label>

              <label className="text-[10px] font-semibold uppercase tracking-[1.5px]">
                Phone number *
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your number"
                  className="mt-3 w-full border border-[#e3ded4] bg-[#faf9f6] px-4 py-4 text-sm font-normal normal-case outline-none focus:border-[#a3865c]"
                />
              </label>

              <label className="text-[10px] font-semibold uppercase tracking-[1.5px]">
                Travel date *
                <input
                  required
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-3 w-full border border-[#e3ded4] bg-[#faf9f6] px-4 py-4 text-sm outline-none focus:border-[#a3865c]"
                />
              </label>

              <label className="text-[10px] font-semibold uppercase tracking-[1.5px]">
                Passengers
                <select
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  className="mt-3 w-full border border-[#e3ded4] bg-[#faf9f6] px-4 py-4 text-sm outline-none focus:border-[#a3865c]"
                >
                  {["1–5", "6–10", "11–15", "16", "17 or more"].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>

              <label className="text-[10px] font-semibold uppercase tracking-[1.5px] sm:col-span-2">
                Pickup location *
                <input
                  required
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Enter pickup location"
                  className="mt-3 w-full border border-[#e3ded4] bg-[#faf9f6] px-4 py-4 text-sm font-normal normal-case outline-none focus:border-[#a3865c]"
                />
              </label>

              <label className="text-[10px] font-semibold uppercase tracking-[1.5px] sm:col-span-2">
                Destination *
                <input
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Where are you travelling?"
                  className="mt-3 w-full border border-[#e3ded4] bg-[#faf9f6] px-4 py-4 text-sm font-normal normal-case outline-none focus:border-[#a3865c]"
                />
              </label>

              <label className="text-[10px] font-semibold uppercase tracking-[1.5px] sm:col-span-2">
                Additional details
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us more about your trip..."
                  className="mt-3 w-full resize-y border border-[#e3ded4] bg-[#faf9f6] px-4 py-4 text-sm font-normal normal-case outline-none focus:border-[#a3865c]"
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-7 w-full bg-[#172432] px-8 py-5 text-[10px] font-bold uppercase tracking-[2px] text-white transition hover:bg-[#a3865c]"
            >
              Send Enquiry on WhatsApp ↗
            </button>

            <p className="mt-4 text-center text-[10px] text-[#899097]">
              Your enquiry opens in WhatsApp for you to send.
            </p>
          </form>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#172432] px-6 py-20 text-center text-white md:py-28">
        <p className="text-[10px] uppercase tracking-[4px] text-[#d8c39e]">
          SPNM Travels
        </p>
        <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-light leading-tight md:text-6xl">
          Make the journey
          <br />
          <span className="font-serif italic text-[#d8c39e]">
            worth remembering.
          </span>
        </h2>
        <a
          href="#booking"
          className="mt-10 inline-block bg-[#c8aa78] px-9 py-5 text-[10px] font-bold uppercase tracking-[2px] text-[#172432] transition hover:bg-white"
        >
          Plan Your Journey ↗
        </a>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#101b26] px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 md:flex-row md:items-center">
          <div>
            <p className="text-2xl font-semibold tracking-[3px]">
              SPNM<span className="text-[#c8aa78]">.</span>
            </p>
            <p className="mt-2 text-[9px] uppercase tracking-[4px] text-white/45">
              Travels
            </p>
          </div>

          <div className="text-xs leading-7 text-white/50">
            Cherthala · Kochi · Kerala
            <br />
            +91 94472 20190
            <br />
            prasadchertala@gmail.com
          </div>

          <p className="text-[10px] text-white/40">
            © {new Date().getFullYear()} SPNM Travels. All rights reserved.
          </p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact SPNM Travels on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-xl transition hover:scale-110"
      >
        ☎
      </a>
    </main>
  );
}

