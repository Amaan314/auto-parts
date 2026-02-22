import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      {/* ========== HERO SECTION ========== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-surface via-white to-blue-50">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231E3A5F' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                Trusted by 500+ Suppliers
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-tight">
                High-Quality Auto Parts Leads{" "}
                <span className="text-primary">Delivered Daily</span>
              </h1>
              <p className="mt-6 text-lg text-text-muted max-w-xl leading-relaxed">
                We connect auto parts suppliers with ready-to-buy customers
                across the country. Verified leads, real-time delivery, maximum
                conversions.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="#contact-form"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-light hover:scale-105 active:scale-95 transition-all"
                >
                  Get Started
                  <svg
                    className="ml-2 h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </Link>
                <a
                  href="tel:+1234567890"
                  className="inline-flex items-center justify-center rounded-lg border-2 border-accent bg-white px-8 py-3.5 text-sm font-semibold text-accent hover:bg-accent hover:text-white hover:scale-105 active:scale-95 transition-all"
                >
                  <svg
                    className="mr-2 h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                  Call Now
                </a>
              </div>
            </div>

            {/* Right illustration */}
            <div className="hidden lg:flex items-center justify-center animate-fade-in-up-delay-2">
              <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-primary/5 blur-3xl" />
                <svg
                  className="relative w-full max-w-md text-primary"
                  viewBox="0 0 400 300"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Car body */}
                  <path
                    d="M60 200C60 200 80 140 120 120C160 100 240 100 280 120C320 140 340 200 340 200"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="currentColor"
                    fillOpacity="0.05"
                  />
                  {/* Car roof */}
                  <path
                    d="M130 120C130 120 150 80 200 80C250 80 270 120 270 120"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="currentColor"
                    fillOpacity="0.03"
                  />
                  {/* Windows */}
                  <path
                    d="M145 118L160 88H195V118"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="currentColor"
                    fillOpacity="0.08"
                  />
                  <path
                    d="M205 118L205 88H240L255 118"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="currentColor"
                    fillOpacity="0.08"
                  />
                  {/* Front bumper */}
                  <path
                    d="M50 200H350"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {/* Headlights */}
                  <ellipse
                    cx="80"
                    cy="180"
                    rx="15"
                    ry="10"
                    fill="currentColor"
                    fillOpacity="0.2"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="320"
                    cy="180"
                    rx="15"
                    ry="10"
                    fill="currentColor"
                    fillOpacity="0.2"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  {/* Wheels */}
                  <circle
                    cx="120"
                    cy="210"
                    r="25"
                    fill="currentColor"
                    fillOpacity="0.15"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <circle cx="120" cy="210" r="10" fill="currentColor" fillOpacity="0.3" />
                  <circle
                    cx="280"
                    cy="210"
                    r="25"
                    fill="currentColor"
                    fillOpacity="0.15"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <circle cx="280" cy="210" r="10" fill="currentColor" fillOpacity="0.3" />
                  {/* Speed lines */}
                  <path d="M30 150H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
                  <path d="M25 170H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.2" />
                  <path d="M30 190H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
                  {/* Gear/cog decoration */}
                  <g transform="translate(350, 60)" opacity="0.15">
                    <circle cx="0" cy="0" r="20" stroke="currentColor" strokeWidth="2" fill="none" />
                    <circle cx="0" cy="0" r="8" fill="currentColor" />
                    <rect x="-3" y="-25" width="6" height="10" rx="2" fill="currentColor" />
                    <rect x="-3" y="15" width="6" height="10" rx="2" fill="currentColor" />
                    <rect x="-25" y="-3" width="10" height="6" rx="2" fill="currentColor" />
                    <rect x="15" y="-3" width="10" height="6" rx="2" fill="currentColor" />
                  </g>
                  {/* Wrench decoration */}
                  <g transform="translate(360, 130) rotate(45)" opacity="0.1">
                    <rect x="-2" y="-30" width="4" height="60" rx="2" fill="currentColor" />
                    <circle cx="0" cy="-30" r="8" stroke="currentColor" strokeWidth="3" fill="none" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US SECTION ========== */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text">
              Why Choose <span className="text-primary">Us</span>
            </h2>
            <p className="mt-4 text-text-muted text-lg">
              We deliver results that drive your business forward with premium
              auto parts leads.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "High-Intent Leads",
                description:
                  "Every lead we provide is from customers actively searching for auto parts, ensuring maximum conversion rates.",
                icon: (
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                  </svg>
                ),
              },
              {
                title: "Exclusive Distribution",
                description:
                  "Leads are never shared with multiple suppliers. You get exclusive access to every potential customer.",
                icon: (
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                  </svg>
                ),
              },
              {
                title: "Fast Delivery",
                description:
                  "Receive fresh leads delivered directly to you within hours, not days. Speed is our priority.",
                icon: (
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                title: "Verified Customers",
                description:
                  "Every lead is verified and screened to ensure you are connecting with genuine, ready-to-buy customers.",
                icon: (
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                  </svg>
                ),
              },
            ].map((card, index) => (
              <div
                key={card.title}
                className={`group rounded-xl border border-border bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 animate-fade-in-up-delay-${index % 4}`}
              >
                <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-primary/10 p-3 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {card.icon}
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS SECTION ========== */}
      <section className="py-20 sm:py-24 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text">
              How It <span className="text-primary">Works</span>
            </h2>
            <p className="mt-4 text-text-muted text-lg">
              Getting started is simple. Three easy steps to start receiving
              high-quality leads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Submit Your Requirement",
                description:
                  "Fill out our simple form with details about the auto parts leads you need. Tell us your target market and preferences.",
                icon: (
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                ),
              },
              {
                step: "02",
                title: "We Match You With Buyers",
                description:
                  "Our system matches you with verified buyers actively looking for the specific auto parts you supply.",
                icon: (
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                  </svg>
                ),
              },
              {
                step: "03",
                title: "Start Receiving Leads",
                description:
                  "Get exclusive, high-intent leads delivered directly to your inbox. Start closing deals immediately.",
                icon: (
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-xl bg-white border border-border p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center justify-center rounded-full bg-primary px-4 py-1 text-xs font-bold text-white shadow-md">
                  Step {item.step}
                </div>
                <div className="mt-4 mb-5 inline-flex items-center justify-center rounded-full bg-primary/10 p-4 text-primary">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-text mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CONTACT FORM SECTION ========== */}
      <section id="contact-form" className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left info */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-text">
                Ready to <span className="text-primary">Get Started?</span>
              </h2>
              <p className="mt-4 text-text-muted text-lg leading-relaxed">
                Tell us what you need and our team will connect you with
                high-quality auto parts leads tailored to your business.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "No setup fees or hidden costs",
                  "Leads delivered within 24 hours",
                  "100% verified customer contacts",
                  "Dedicated account manager",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                      <svg
                        className="h-3.5 w-3.5 text-green-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="3"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                    </div>
                    <span className="text-sm text-text-muted">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-5 rounded-xl bg-surface border border-border">
                <p className="text-sm text-text-muted">
                  <span className="font-semibold text-text">Need help?</span>{" "}
                  Call us directly at{" "}
                  <a
                    href="tel:+1234567890"
                    className="text-primary font-medium hover:underline"
                  >
                    +1 (234) 567-890
                  </a>{" "}
                  or email us at{" "}
                  <a
                    href="mailto:info@autopartsleads.com"
                    className="text-primary font-medium hover:underline"
                  >
                    info@autopartsleads.com
                  </a>
                </p>
              </div>
            </div>

            {/* Right form */}
            <div className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-text mb-6">
                Submit Your Request
              </h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
