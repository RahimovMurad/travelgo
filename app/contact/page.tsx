
export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">

      
      <div className="rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
          Contact us
        </p>

        <h1 className="mt-3 text-4xl font-black">
          Lets talk about your next trip.
        </h1>

        <p className="mt-5 leading-7 text-slate-300">
          Have a question or need help choosing a destination?
          Send us a message using the form.
        </p>

        <div className="mt-10 space-y-6 text-sm">
          <p>
            
            <span className="ml-2 text-slate-300">
              hello@travelgo.example
            </span>
          </p>

          <p>
            
            <span className="ml-2 text-slate-300">
              +1 (555) 010-2026
            </span>
          </p>

          <p>
            ⌖
            <span className="ml-2 text-slate-300">
              TravelGo support team
            </span>
          </p>
        </div>
      </div>

      
      <form
        action="/contact"
        method="GET"
        className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9"
      >
        <h2 className="text-2xl font-black text-slate-900">
          Get in touch
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          We would love to hear from you.
        </p>

        <div className="mt-6 space-y-4">

          <label className="block text-xs font-bold text-slate-700">
            Your name
            <input
              required
              name="name"
              placeholder="Full name"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            />
          </label>

          <label className="block text-xs font-bold text-slate-700">
            Your email
            <input
              required
              type="email"
              name="email"
              placeholder="Email address"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            />
          </label>

          <label className="block text-xs font-bold text-slate-700">
            Subject
            <input
              name="subject"
              placeholder="How can we help?"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            />
          </label>

          <label className="block text-xs font-bold text-slate-700">
            Your message
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Write your message..."
              className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            />
          </label>

        </div>

        <button
          type="submit"
          className="mt-6 w-full rounded-xl bg-teal-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2"
        >
          Send message
        </button>

        <p className="mt-3 text-center text-xs text-slate-500">
          Demo contact form No message is sent to a server.
        </p>
      </form>

    </section>
  );
}
