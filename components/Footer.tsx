
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">

        
        <div>
          <Link
            href="/"
            className="text-2xl font-black text-teal-400 transition hover:text-teal-300"
          >
            TravelGo.
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
            Find your next escape. Discover places, plan meaningful trips and
            collect unforgettable memories.
          </p>
        </div>

        
        <div>
          <h3 className="font-bold">Explore</h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/destinations" className="transition hover:text-teal-400">
              Destinations
            </Link>

            <Link href="/favorites" className="transition hover:text-teal-400">
              Favorites
            </Link>

            <Link href="/about" className="transition hover:text-teal-400">
              About us
            </Link>
          </div>
        </div>

        
        <div>
          <h3 className="font-bold">Support</h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/contact" className="transition hover:text-teal-400">
              Contact
            </Link>

            <Link href="/destinations" className="transition hover:text-teal-400">
              Plan your trip
            </Link>
          </div>
        </div>

        
        <div>
          <h3 className="font-bold">Get inspired</h3>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            A new destination is waiting for you. Start exploring today.
          </p>
        </div>
      </div>

      
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
        2026 TravelGo. All rights reserved.
      </div>
    </footer>
  );
}
