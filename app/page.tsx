const highlights = [
  { title: "Lakefront tents", desc: "Wake up to Pawana’s sunrise just 50m from the water." },
  { title: "BBQ + Music night", desc: "Evening snacks, live grills, and unplugged vibes." },
  { title: "Safety & parking", desc: "Secured campsite with guarded parking and clean washrooms." },
];

const packages = [
  {
    name: "Classic Lakeside",
    price: "₹1,499 / person",
    perks: ["Evening tea & snacks", "Unlimited veg/non-veg dinner", "Live BBQ (veg/non-veg)", "Bonfire & acoustic music", "Breakfast (poha/upma/tea)"],
  },
  {
    name: "Premium Stargazer",
    price: "₹1,899 / person",
    perks: ["All Classic inclusions", "Priority lakeview tents", "Private seating deck", "Early check-in (3 PM)", "Kayak/boating option (add-on)"],
  },
];

const faqs = [
  { q: "What should I carry?", a: "Warm clothes, personal medication, power bank, and an ID proof. We provide tents, bedding, and meals." },
  { q: "Are washrooms available?", a: "Yes, clean common washrooms with running water are available on-site." },
  { q: "Is parking included?", a: "Yes, we have dedicated, guarded parking next to the campsite." },
  { q: "How do I confirm my booking?", a: "Call or WhatsApp us; a small advance secures your slot and tent category." },
];

const gallery = [
  { label: "Sunset point", src: "https://placehold.co/600x380?text=Sunset+View" },
  { label: "Lakeside tents", src: "https://placehold.co/600x380?text=Lakeside+Tents" },
  { label: "BBQ & music", src: "https://placehold.co/600x380?text=BBQ+Night" },
  { label: "Morning mist", src: "https://placehold.co/600x380?text=Morning+Mist" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 select-none opacity-50">
        <div className="absolute left-10 top-[-10%] h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute right-10 top-20 h-80 w-80 rounded-full bg-amber-400/10 blur-[120px]" />
      </div>

      <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/15 text-lg font-semibold text-cyan-300">
            PL
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Pawana Lake</p>
            <p className="text-lg font-semibold text-white">Lakeside Camping</p>
          </div>
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <a
            href="tel:+919876543210"
            className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400/60 hover:text-cyan-200"
          >
            Call to book
          </a>
          <a
            href="https://wa.me/919876543210"
            className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-14 px-5 pb-16 sm:px-6 lg:px-10">
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-cyan-500/10 backdrop-blur">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="flex flex-col gap-6 p-8 sm:p-12">
              <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
                Pawana Lake • Camping
              </p>
              <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Camp under the stars by Pawana Lake with BBQ, music, and calm mornings.
              </h1>
              <p className="text-base text-slate-300 sm:text-lg">
                Perfect for friends, couples, and teams. Clean tents, hot meals, safe parking, and a front-row view of the lake—just 2.5 hrs from Mumbai & Pune.
              </p>
              <div className="flex flex-col gap-3 text-sm text-slate-200 sm:flex-row sm:text-base">
                <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-3">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Same-day slots open on weekends
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-3">
                  <span className="h-2 w-2 rounded-full bg-amber-300" />
                  Kids-friendly & pet-friendly
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://wa.me/919876543210"
                  className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-5 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  Check availability
                </a>
                <a
                  href="#packages"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-base font-semibold text-white transition hover:border-cyan-400/60 hover:text-cyan-200"
                >
                  View packages
                </a>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
                <div className="rounded-2xl bg-white/5 px-4 py-3">
                  <p className="text-xs text-slate-400">Drive time</p>
                  <p className="text-lg font-semibold text-white">2.5h Pune · 3h Mumbai</p>
                </div>
                <div className="rounded-2xl bg-white/5 px-4 py-3">
                  <p className="text-xs text-slate-400">Meals</p>
                  <p className="text-lg font-semibold text-white">Snacks · BBQ · Dinner · Breakfast</p>
                </div>
                <div className="rounded-2xl bg-white/5 px-4 py-3">
                  <p className="text-xs text-slate-400">Best for</p>
                  <p className="text-lg font-semibold text-white">Couples · Groups · Offsites</p>
                </div>
              </div>
            </div>
            <div className="relative min-h-[320px] bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-950">
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute right-6 top-6 h-24 w-24 rounded-full border border-cyan-200/50 bg-white/5 blur-[2px]" />
                <div className="absolute left-8 bottom-10 h-28 w-28 rounded-full border border-amber-200/40 bg-white/5 blur-[2px]" />
              </div>
              <div className="relative flex h-full items-center justify-center p-6 sm:p-10">
                <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-6 shadow-xl backdrop-blur">
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Placeholder Image</p>
                    <div className="h-52 w-full rounded-xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 ring-1 ring-white/10">
                      <div className="flex h-full items-center justify-center text-slate-400">
                        Replace with your hero image
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-xl bg-white/5 px-4 py-3 text-white">
                      <p className="text-xs text-slate-400">Check-in</p>
                      <p className="font-semibold">4:00 PM</p>
                    </div>
                    <div className="rounded-xl bg-white/5 px-4 py-3 text-white">
                      <p className="text-xs text-slate-400">Check-out</p>
                      <p className="font-semibold">11:00 AM</p>
                    </div>
                    <div className="rounded-xl bg-white/5 px-4 py-3 text-white">
                      <p className="text-xs text-slate-400">Meals</p>
                      <p className="font-semibold">Evening to Breakfast</p>
                    </div>
                    <div className="rounded-xl bg-white/5 px-4 py-3 text-white">
                      <p className="text-xs text-slate-400">Add-ons</p>
                      <p className="font-semibold">Kayak, Trek, Cake</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/20">
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-400" />
                <div className="space-y-2">
                  <p className="text-base font-semibold text-white">{item.title}</p>
                  <p className="text-sm text-slate-300">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </section>

        <section id="packages" className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Choose your stay</h2>
            <p className="text-sm text-slate-300">Transparent pricing. No hidden charges.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {packages.map((plan) => (
              <div key={plan.name} className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.16em] text-cyan-200">{plan.name}</p>
                    <p className="text-2xl font-semibold text-white">{plan.price}</p>
                  </div>
                  <a
                    href="https://wa.me/919876543210?text=I%20want%20to%20book%20Pawana%20camping"
                    className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                  >
                    Book now
                  </a>
                </div>
                <div className="grid grid-cols-1 gap-2 text-sm text-slate-200 sm:grid-cols-2">
                  {plan.perks.map((perk) => (
                    <div key={perk} className="flex items-start gap-2 rounded-xl bg-white/5 px-4 py-3">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      <p>{perk}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30">
            <h3 className="text-xl font-semibold text-white">Sample itinerary</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-200">
              <div className="flex gap-3 rounded-2xl bg-white/5 p-3">
                <span className="text-xs font-semibold text-cyan-200">04:00 PM</span>
                <p>Check-in, lake view welcome, tent allocation.</p>
              </div>
              <div className="flex gap-3 rounded-2xl bg-white/5 p-3">
                <span className="text-xs font-semibold text-cyan-200">05:30 PM</span>
                <p>Tea & snacks; click photos at the golden hour.</p>
              </div>
              <div className="flex gap-3 rounded-2xl bg-white/5 p-3">
                <span className="text-xs font-semibold text-cyan-200">07:30 PM</span>
                <p>Live BBQ with acoustic music; optional cake/celebrations.</p>
              </div>
              <div className="flex gap-3 rounded-2xl bg-white/5 p-3">
                <span className="text-xs font-semibold text-cyan-200">09:00 PM</span>
                <p>Unlimited dinner (veg/non-veg) with lake breeze.</p>
              </div>
              <div className="flex gap-3 rounded-2xl bg-white/5 p-3">
                <span className="text-xs font-semibold text-cyan-200">10:30 PM</span>
                <p>Bonfire, stargazing, unplugged music till 12 AM.</p>
              </div>
              <div className="flex gap-3 rounded-2xl bg-white/5 p-3">
                <span className="text-xs font-semibold text-cyan-200">07:30 AM</span>
                <p>Breakfast, kayaking/boating (add-on), wrap-up.</p>
              </div>
              <div className="flex gap-3 rounded-2xl bg-white/5 p-3">
                <span className="text-xs font-semibold text-cyan-200">11:00 AM</span>
                <p>Check-out with memories and photos.</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">Gallery placeholders</h3>
              <span className="text-xs text-slate-400">Replace with your photos</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {gallery.map((item) => (
                <div key={item.label} className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
                  <img src={item.src} alt={item.label} className="h-48 w-full object-cover" />
                  <div className="flex items-center justify-between px-4 py-3 text-sm text-slate-200">
                    <span>{item.label}</span>
                    <span className="text-xs text-slate-400">Placeholder</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-semibold text-white">FAQs</h3>
            <div className="space-y-3">
              {faqs.map((item) => (
                <div key={item.q} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-base font-semibold text-white">{item.q}</p>
                  <p className="mt-2 text-sm text-slate-200">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30">
            <h3 className="text-xl font-semibold text-white">Ready to book?</h3>
            <p className="text-sm text-slate-200">
              Share your dates, number of guests, and meal preference. We respond in under 10 minutes during the day.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-5 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Call +91 98765 43210
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20book%20Pawana%20Lake%20camping"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-base font-semibold text-white transition hover:border-cyan-400/60 hover:text-cyan-200"
              >
                Chat on WhatsApp
              </a>
            </div>
            <div className="rounded-2xl bg-black/40 p-4 text-sm text-slate-200">
              <p className="font-semibold text-white">Location</p>
              <p className="mt-1 text-slate-300">Pawana Lake Campsite, Lonavala, Maharashtra</p>
              <a
                href="https://maps.google.com/?q=Pawana+Lake"
                className="mt-2 inline-flex text-cyan-200 underline decoration-cyan-400/60 underline-offset-4"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/5 bg-slate-950/80 px-5 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-white">Pawana Lake Camping</p>
            <p className="text-slate-400">Lakeside tents • BBQ • Music • Safe parking</p>
          </div>
          <div className="flex gap-3">
            <a href="tel:+919876543210" className="rounded-full border border-white/10 px-4 py-2 hover:border-cyan-400/60 hover:text-cyan-200">
              Call
            </a>
            <a href="https://wa.me/919876543210" className="rounded-full border border-white/10 px-4 py-2 hover:border-cyan-400/60 hover:text-cyan-200">
              WhatsApp
            </a>
            <a href="#packages" className="rounded-full border border-white/10 px-4 py-2 hover:border-cyan-400/60 hover:text-cyan-200">
              Packages
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
