
"use client";

import { useState } from "react";

export default function BookingForm({
  destination,
}: {
  destination: string;
}) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6"
    >
      <h3 className="text-xl font-bold text-slate-900">
        Plan your booking
      </h3>

      <p className="mt-1 text-sm text-slate-600">
        Send a trip request for {destination}.
      </p>

      <div className="mt-5 grid gap-3">
        <label className="text-xs font-bold text-slate-700">
          Full name
          <input
            required
            type="text"
            placeholder="Your name"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </label>

        <label className="text-xs font-bold text-slate-700">
          Email address
          <input
            required
            type="email"
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </label>

        <label className="text-xs font-bold text-slate-700">
          Travel date
          <input
            required
            type="date"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </label>

        <label className="text-xs font-bold text-slate-700">
          Travelers
          <select className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition focus:border-teal-600">
            <option>1 traveler</option>
            <option>2 travelers</option>
            <option>3 travelers</option>
            <option>4+ travelers</option>
          </select>
        </label>
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-xl bg-teal-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-300"
      >
        Send booking request
      </button>

      {sent && (
        <p className="mt-3 text-sm font-semibold text-emerald-600">
          Your demo request has been received. No real reservation was made.
        </p>
      )}
    </form>
  );
}
