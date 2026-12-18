
import Link from "next/link";

import type { Destination } from "@/lib/destinations";
import Rating from "@/components/Rating";
import Badge from "@/components/ui/Badge";
import FavoriteButton from "@/components/FavoriteButton";

import styles from "./DestinationCard.module.css";

export default function DestinationCard({
  destination,
}: {
  destination: Destination;
}) {
  return (
    <article
      className={`${styles.card} group overflow-hidden rounded-2xl border border-slate-200 bg-white`}
    >
      
      <div className="relative overflow-hidden">

        <img
          src={destination.image}
          alt={`${destination.city}, ${destination.country}`}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-4 top-4">
          <Badge>{destination.tag}</Badge>
        </div>

        <div className="absolute right-4 top-4">
          <FavoriteButton />
        </div>
      </div>

      
      <div className="p-5">

        <div className="flex items-center justify-between gap-2">
          <p className="text-sm text-slate-500">
            {destination.country}
          </p>

          <Rating value={destination.rating} />
        </div>

        <h3 className="mt-1 text-xl font-extrabold text-slate-900">
          {destination.city}
        </h3>

        
        <div className="mt-4 flex items-end justify-between gap-3 border-t border-slate-200 pt-4">

          <div>
            <p className="text-xs text-slate-500">
              Starting from
            </p>

            <p className="text-xl font-black text-teal-600">
              ${destination.price.toLocaleString()}
              <span className="text-xs font-normal text-slate-500">
                {" "}/ person
              </span>
            </p>

            <p className="mt-1 text-xs text-slate-500">
              {destination.days} days
            </p>
          </div>

          <Link
            href={`/destinations/${destination.id}`}
            className="rounded-xl bg-slate-900 px-4 py-3 text-xs font-bold text-white transition hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2"
          >
            View details
          </Link>

        </div>
      </div>
    </article>
  );
}
