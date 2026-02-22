import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | AutoParts Leads",
  description:
    "Terms and conditions governing the use of AutoParts Leads services.",
};

export default function TermsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary-dark to-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Terms & Conditions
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
                1. Service Description
              </h2>
              <div className="text-text-muted leading-relaxed space-y-3">
                <p>
                  AutoParts Leads provides a lead generation service that
                  connects auto parts suppliers with potential buyers. Our
                  service includes the sourcing, verification, and delivery of
                  leads based on the requirements specified by our clients.
                </p>
                <p>
                  By using our services, you agree to these terms and conditions
                  in their entirety. If you do not agree with any part of these
                  terms, you should discontinue use of our services.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                2. Use of Services
              </h2>
              <div className="text-text-muted leading-relaxed space-y-3">
                <p>When using our services, you agree to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    Provide accurate and complete information when submitting
                    requests or creating an account.
                  </li>
                  <li>
                    Use the leads provided exclusively for legitimate business
                    purposes.
                  </li>
                  <li>
                    Not redistribute, resell, or share leads with third parties
                    without our prior written consent.
                  </li>
                  <li>
                    Comply with all applicable laws and regulations in your use
                    of the leads and our services.
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                3. Payment Terms
              </h2>
              <div className="text-text-muted leading-relaxed space-y-3">
                <p>
                  Payment terms are agreed upon during the onboarding process.
                  All fees are due as specified in your service agreement.
                  Failure to make timely payments may result in suspension or
                  termination of services.
                </p>
                <p>
                  We reserve the right to modify our pricing with 30 days&apos;
                  written notice.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                4. Limitation of Liability
              </h2>
              <div className="text-text-muted leading-relaxed space-y-3">
                <p>
                  AutoParts Leads provides leads on an &quot;as-is&quot; basis.
                  While we take every effort to verify the accuracy of leads, we
                  do not guarantee that every lead will result in a completed
                  sale or business transaction.
                </p>
                <p>
                  To the maximum extent permitted by law, AutoParts Leads shall
                  not be liable for any indirect, incidental, special,
                  consequential, or punitive damages arising from the use of our
                  services.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                5. Intellectual Property
              </h2>
              <p className="text-text-muted leading-relaxed">
                All content, trademarks, and intellectual property on this
                website are owned by AutoParts Leads. You may not reproduce,
                distribute, or create derivative works from our content without
                our express written permission.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                6. Termination
              </h2>
              <p className="text-text-muted leading-relaxed">
                Either party may terminate the service agreement with 30 days&apos;
                written notice. We reserve the right to immediately suspend or
                terminate services in cases of violation of these terms, misuse
                of leads, or non-payment.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                7. Governing Law
              </h2>
              <p className="text-text-muted leading-relaxed">
                These terms shall be governed by and construed in accordance
                with the laws of the State of Michigan, without regard to
                conflict of law provisions.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text mb-4">
                8. Contact Information
              </h2>
              <p className="text-text-muted leading-relaxed">
                If you have any questions about these Terms & Conditions, please
                contact us:
              </p>
              <div className="mt-4 p-4 rounded-lg bg-surface border border-border">
                <p className="text-sm text-text">
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:legal@autopartsleads.com"
                    className="text-primary hover:underline"
                  >
                    legal@autopartsleads.com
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
