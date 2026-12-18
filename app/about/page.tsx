
import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="space-y-10">
      
      <div className="rounded-3xl bg-teal-50 px-6 py-14 text-center sm:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
          Our story
        </p>

        <h1 className="mt-3 text-4xl font-black text-slate-900 sm:text-5xl">
          Travel more. Worry less.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
          TravelGo is a travel and trip planner concept created to make
          discovering the world feel simple, inspiring and accessible.
        </p>
      </div>

      
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Our mission
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            We believe every journey starts with curiosity. Our goal is
            to bring destination inspiration and useful trip information
            together in one clear place.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-black text-slate-900">
            What we value
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Thoughtful planning, memorable experiences and a welcoming
            travel community are at the heart of the TravelGo experience.
          </p>
        </div>
      </div>

      
      <div className="rounded-3xl bg-slate-950 p-8 text-white sm:p-12">
        <h2 className="text-3xl font-black">
          Ready to discover somewhere new?
        </h2>

        <p className="mt-3 text-slate-300">
          Your next adventure is closer than you think.
        </p>

        <Link
          href="/destinations"
          className="mt-6 inline-flex rounded-xl bg-teal-600 px-6 py-3 font-bold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2"
        >
          Explore destinations →
        </Link>
      </div>
    </section>
  );
}
