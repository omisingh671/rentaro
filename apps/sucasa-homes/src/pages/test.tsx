export default function TestPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-white to-[rgb(var(--color-surface-2))] p-8 font-body">
      <div className="container mx-auto">
        <header className="mb-10">
          <div className="flex items-center gap-4">
            <div className="brand p-1 w-20">HAFH</div>
            <h1 className="heading heading-lg">Badge & Pill Test Page</h1>
          </div>
          <p className="text-muted mt-2">
            A visual playground for badges and pills — copy examples into your
            components.
          </p>
        </header>

        <section className="mb-12">
          <h2 className="heading-sm mb-4">Badges — default variants</h2>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="badge">Neutral</span>
            <span className="badge badge-primary">Primary</span>
            <span className="badge badge-accent">Accent</span>
            <span className="badge badge-success">Success</span>
            <span className="badge badge-warning">Warning</span>
            <span className="badge badge-danger">Danger</span>
            <span className="badge badge-info">Info</span>
            <span className="badge badge-default">Default</span>
            <span className="badge badge-sm badge-default">Small</span>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="heading-sm mb-4">Badges — icon + label</h2>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="badge badge-primary">
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2L15 8H9L12 2Z" fill="currentColor" />
              </svg>
              Featured
            </span>

            <span className="badge badge-accent">
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="12" cy="12" r="5" fill="currentColor" />
              </svg>
              Furnished
            </span>

            <span className="badge badge-success">
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20 6L9 17L4 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Verified
            </span>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="heading-sm mb-4">Dot — status examples</h2>
          <div className="flex items-center gap-6 flex-wrap">
            <span className="dot">Available</span>
            <span className="dot" style={{ color: "var(--color-muted)" }}>
              Occupied
            </span>
            <span className="dot" style={{ color: "var(--color-muted)" }}>
              Cleaning
            </span>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="heading-sm mb-4">
            Floating badges (image overlay style)
          </h2>
          <div className="flex items-center gap-4 flex-wrap">
            <div
              className="rounded-lg overflow-hidden shadow-medium"
              style={{ width: 320 }}
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80"
                  alt="room"
                  className="w-full h-48 object-cover"
                />
                <div className="absolute left-6 bottom-6">
                  <div className="float-badge">
                    “Better than a hotel.”{" "}
                    <small className="text-muted ml-2">— Guest</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="heading-sm mb-4">Pills — CTA & nav</h2>
          <div className="flex items-center gap-3 flex-wrap">
            <button className="pill pill-accent pill-lg">Book Now</button>
            <button className="pill pill-accent">Reserve</button>
            <button className="pill pill-ghost">Contact Us</button>
            <button className="pill pill-ghost pill-sm">Learn</button>
            <button className="pill pill-icon pill-accent">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 12h18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Book
            </button>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="heading-sm mb-4">Interactive states</h2>
          <div className="flex items-center gap-3 flex-wrap">
            <button className="pill pill-accent pill-accent-active">
              Accent Active
            </button>
            <button className="pill pill-ghost pill-ghost-active">
              Ghost Active
            </button>
            <button
              className="pill pill-accent"
              onClick={() => alert("CTA clicked")}
            >
              Click
            </button>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="heading-sm mb-4">
            Grid of feature badges (example usage)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="card card-shadow flex items-center gap-3">
              <span className="badge badge-primary">Wi‑Fi</span>
              <div>
                <div className="font-heading">High-Speed Wi‑Fi</div>
                <div className="text-muted text-sm">Unlimited data</div>
              </div>
            </div>

            <div className="card card-shadow flex items-center gap-3">
              <span className="badge badge-default">Parking</span>
              <div>
                <div className="font-heading">Parking Available</div>
                <div className="text-muted text-sm">Secure parking</div>
              </div>
            </div>

            <div className="card card-shadow flex items-center gap-3">
              <span className="badge badge-accent">Housekeeping</span>
              <div>
                <div className="font-heading">Housekeeping</div>
                <div className="text-muted text-sm">Twice a week</div>
              </div>
            </div>
          </div>
        </section>

        <footer className="pt-10 border-t mt-10 text-muted text-sm">
          Test page — copy markup examples into your app to preview.
        </footer>
      </div>
    </div>
  );
}
