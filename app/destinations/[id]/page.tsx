
import Link from "next/link";
import { notFound } from "next/navigation";

import { getDestinationById } from "@/lib/destinations";
import Rating from "@/components/Rating";
import Badge from "@/components/ui/Badge";
import BookingForm from "@/components/BookingForm";
import ReviewForm from "@/components/ReviewForm";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DestinationDetailPage({ params }: Props) {
  const { id } = await params;

  const destination = getDestinationById(id);

  if (!destination) {
    notFound();
  }

  return (
    <section className="space-y-9">

      
      <Link
        href="/destinations"
        className="text-sm font-bold text-teal-600 transition hover:underline"
      >
        Back to destinations
      </Link>

      
      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">

        <div className="overflow-hidden rounded-3xl">

          <img
            src={destination.image}
            alt={`${destination.city}, ${destination.country}`}
            className="h-[340px] w-full object-cover sm:h-[480px]"
          />
        </div>

        <div className="flex flex-col justify-center">
          <Badge>{destination.tag}</Badge>

          <p className="mt-5 text-sm font-semibold text-slate-500">
            {destination.country} · {destination.region}
          </p>

          <h1 className="mt-2 text-4xl font-black text-slate-900 sm:text-5xl">
            {destination.city}
          </h1>

          <div className="mt-4">
            <Rating
              value={destination.rating}
              count="2,461 reviews"
            />
          </div>

          <p className="mt-6 leading-7 text-slate-600">
            {destination.description}
          </p>

          
          <div className="mt-7 grid grid-cols-2 gap-3">

            <div className="rounded-2xl bg-teal-50 p-4">
              <p className="text-xs text-slate-500">
                Price per person
              </p>

              <p className="mt-1 text-2xl font-black text-teal-800">
                ${destination.price.toLocaleString()}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">
                Trip duration
              </p>

              <p className="mt-1 text-2xl font-black text-slate-900">
                {destination.days} days
              </p>
            </div>

          </div>
        </div>
      </div>

      
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">

        <div className="space-y-8">

          
          <div>
            <h2 className="text-2xl font-black text-slate-900">
              About this trip
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              {destination.description} This sample itinerary gives
              you time to explore the highlights while enjoying the
              local atmosphere at your own pace.
            </p>
          </div>

          
          <div>
            <h2 className="text-2xl font-black text-slate-900">
              Your itinerary
            </h2>

            <div className="mt-5 space-y-4">
              {destination.itinerary.map((item, index) => (
                <div
                  key={item}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 font-black text-teal-700">
                    {index + 1}
                  </div>

                  <div>
                    <p className="font-bold text-slate-900">
                      Day {index + 1}
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                      {item}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          
          <ReviewForm />

        </div>

        
        <div>
          <div className="sticky top-24">
            <BookingForm destination={destination.city} />

            <p className="mt-3 text-center text-xs text-slate-500">
              Demo project Booking is not connected to a real service.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
