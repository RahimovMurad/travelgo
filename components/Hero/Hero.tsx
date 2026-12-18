
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28 lg:px-14">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide text-white backdrop-blur">
            YOUR NEXT ADVENTURE STARTS HERE
          </span>

          <h1 className="mt-7 text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Discover the world.
            <br />
            <span className="text-teal-300">Feel alive.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-white/85 sm:text-lg">
            Find amazing destinations, plan your trip and create unforgettable
            memories with TravelGo.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/destinations"
              className="rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-300"
            >
              Explore destinations
            </Link>

            <Link
              href="/about"
              className="rounded-xl border border-white/50 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
            >
              Learn more
            </Link>
          </div>
        </div>

        <div className="mt-12 max-w-3xl">
          <SearchBar />
        </div>

        <div className="mt-10 flex flex-wrap gap-8 text-white">
          <div>
            <b className="block text-2xl">500+</b>
            <span className="text-xs text-white/70">Destinations</span>
          </div>

          <div>
            <b className="block text-2xl">50K+</b>
            <span className="text-xs text-white/70">Happy travelers</span>
          </div>

          <div>
            <b className="block text-2xl">24/7</b>
            <span className="text-xs text-white/70">Travel support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
