import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | AutoParts Leads",
  description:
    "Learn how AutoParts Leads collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary-dark to-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Privacy Policy
          </h1>
          <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
            Last updated: February 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                1. Information We Collect
              </h2>
              <div className="text-text-muted leading-relaxed space-y-3">
                <p>
                  When you use our services, we may collect the following types
                  of information:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong className="text-text">Personal Information:</strong>{" "}
                    Name, email address, phone number, and business details
                    provided through our contact forms.
                  </li>
                  <li>
                    <strong className="text-text">Usage Data:</strong>{" "}
                    Information about how you interact with our website,
                    including pages visited, time spent, and referral sources.
                  </li>
                  <li>
                    <strong className="text-text">
                      Cookies & Tracking Data:
                    </strong>{" "}
                    We use cookies and similar technologies to enhance your
                    browsing experience and analyze site traffic.
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                2. How We Use Your Information
              </h2>
              <div className="text-text-muted leading-relaxed space-y-3">
                <p>We use the information collected for the following purposes:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    To process and respond to your inquiries and requests for
                    auto parts leads.
                  </li>
                  <li>
                    To communicate with you about our services, updates, and
                    promotional offers.
                  </li>
                  <li>
                    To improve our website, services, and overall user
                    experience.
                  </li>
                  <li>
                    To comply with legal obligations and protect our rights and
                    interests.
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                3. Information Sharing
              </h2>
              <div className="text-text-muted leading-relaxed space-y-3">
                <p>
                  We do not sell, trade, or rent your personal information to
                  third parties. We may share your information only in the
                  following circumstances:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    With service providers who assist us in operating our
                    business (e.g., hosting, analytics).
                  </li>
                  <li>
                    When required by law or to respond to legal processes.
                  </li>
                  <li>
                    To protect the rights, property, or safety of AutoParts
                    Leads, our users, or the public.
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                4. Data Security
              </h2>
              <p className="text-text-muted leading-relaxed">
                We implement industry-standard security measures to protect your
                personal information from unauthorized access, disclosure,
                alteration, or destruction. However, no method of transmission
                over the Internet is 100% secure, and we cannot guarantee
                absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                5. Your Rights
              </h2>
              <div className="text-text-muted leading-relaxed space-y-3">
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access the personal information we hold about you.</li>
                  <li>
                    Request correction or deletion of your personal data.
                  </li>
                  <li>Opt out of marketing communications at any time.</li>
                  <li>
                    Request a copy of your data in a portable format.
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                6. Contact Us
              </h2>
              <p className="text-text-muted leading-relaxed">
                If you have any questions about this Privacy Policy or your
                personal data, please contact us at:
              </p>
              <div className="mt-4 p-4 rounded-lg bg-surface border border-border">
                <p className="text-sm text-text">
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:privacy@autopartsleads.com"
                    className="text-primary hover:underline"
                  >
                    privacy@autopartsleads.com
                  </a>
                </p>
                <p className="text-sm text-text mt-2">
                  <strong>Phone:</strong>{" "}
                  <a
                    href="tel:+1234567890"
                    className="text-primary hover:underline"
                  >
                    +1 (234) 567-890
                  </a>
                </p>
                <p className="text-sm text-text mt-2">
                  <strong>Address:</strong> 123 Auto Drive, Suite 100, Detroit,
                  MI 48201
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
