
import Link from "next/link";

import Hero from "@/components/Hero/Hero";
import DestinationCard from "@/components/DestinationCard/DestinationCard";
import Rating from "@/components/Rating";
import { destinations } from "@/lib/destinations";

const reviews = [
  {
    name: "Emily Carter",
    place: "United Kingdom",
    text: "An amazing experience! Everything was perfectly organized.",
    stars: 5,
    initials: "EC",
  },
  {
    name: "James Miller",
    place: "United States",
    text: "Beautiful destinations and great support from the team.",
    stars: 5,
    initials: "JM",
  },
  {
    name: "Sophia Lee",
    place: "Singapore",
    text: "TravelGo made my dream trip so easy and enjoyable.",
    stars: 5,
    initials: "SL",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-16">

      
      <Hero />

      
      <section>
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
              Handpicked for you
            </p>

            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              Popular destinations
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Explore our most loved locations around the world.
            </p>
          </div>

          <Link
            href="/destinations"
            className="shrink-0 text-sm font-bold text-teal-600 transition hover:text-teal-700"
          >
            View all
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.slice(0, 3).map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      </section>

    
      <section className="grid items-center gap-8 rounded-3xl bg-teal-50 p-7 sm:p-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
            Travel made simple
          </p>

          <h2 className="mt-3 text-3xl font-black text-slate-900">
            Your journey, thoughtfully planned.
          </h2>

          <p className="mt-4 max-w-lg leading-7 text-slate-600">
            From inspiring places to practical trip details, TravelGo
            helps you find the right escape and make every moment count.
          </p>

          <Link
            href="/destinations"
            className="mt-6 inline-flex rounded-xl bg-teal-600 px-6 py-3 font-bold text-white transition hover:bg-teal-700"
          >
            Find your trip
          </Link>
        </div>

        
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white p-6">
            <span className="text-3xl"></span>
            <p className="mt-4 text-2xl font-black text-slate-900">
              500+
            </p>
            <p className="text-sm text-slate-500">Destinations</p>
          </div>

          <div className="rounded-2xl bg-white p-6">
            <span className="text-3xl"></span>
            <p className="mt-4 text-2xl font-black text-slate-900">
              50K+
            </p>
            <p className="text-sm text-slate-500">Happy travelers</p>
          </div>

          <div className="rounded-2xl bg-white p-6">
            <span className="text-3xl"></span>
            <p className="mt-4 text-2xl font-black text-slate-900">
              24/7
            </p>
            <p className="text-sm text-slate-500">Travel support</p>
          </div>

          <div className="rounded-2xl bg-white p-6">
            <span className="text-3xl"></span>
            <p className="mt-4 text-2xl font-black text-slate-900">
              Best
            </p>
            <p className="text-sm text-slate-500">Trip experience</p>
          </div>
        </div>
      </section>

      
      <section>
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
              Curated experiences
            </p>

            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              Featured tours
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Handpicked trips for your next great story.
            </p>
          </div>

          <Link
            href="/destinations"
            className="shrink-0 text-sm font-bold text-teal-600 transition hover:text-teal-700"
          >
            Explore all 
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {destinations.slice(3, 6).map((destination) => (
            <Link
              key={destination.id}
              href={`/destinations/${destination.id}`}
              className="group relative overflow-hidden rounded-2xl"
            >
              
              <img
                src={destination.image}
                alt={`${destination.city}, ${destination.country}`}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" />

              <div className="absolute bottom-0 left-0 p-5 text-white">
                <p className="text-xs font-semibold text-teal-200">
                  {destination.days} days · {destination.country}
                </p>

                <h3 className="mt-1 text-2xl font-black">
                  {destination.city}
                </h3>

                <p className="mt-2 text-sm font-bold">
                  From ${destination.price.toLocaleString()} / person
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      
      <section>
        <div className="mb-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
            Kind words
          </p>

          <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            What our travelers say
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Real stories from happy travelers.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-lg"
            >
              <Rating value={review.stars} />

              <p className="mt-4 leading-7 text-slate-600">
                “{review.text}”
              </p>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-800">
                  {review.initials}
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {review.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {review.place}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

    </div>
  );
}
