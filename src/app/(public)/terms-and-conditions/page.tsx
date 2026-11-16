export const metadata = {
  title: "Terms of Use — Lets Uncover",
  description: "Lets Uncover terms of use for its learning platform and services.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-background">
      <section className="relative flex min-h-48 items-center justify-center overflow-hidden bg-black px-4 py-16">
        <div className="absolute -left-20 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-brand-gold/20 blur-3xl" />
        <div className="absolute -right-20 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-brand-gold/15 blur-3xl" />
        <h1 className="relative text-center text-4xl font-extrabold uppercase tracking-wide text-brand-gold">
          Terms of Use
        </h1>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <article className="space-y-8 leading-relaxed text-foreground">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Terms of Use</h2>
            <div className="mt-6 space-y-4">
              <p>
                These Terms govern your access to and usage of all content, products, and services
                available on the Lets Uncover website and learning platform (the
                &quot;Service&quot;).
              </p>
              <p>
                Your access to our services is subject to your acceptance, without modification,
                of all the terms and conditions contained herein and all other operating rules and
                policies published, or that may be published from time to time, by us.
              </p>
              <p>
                Please read this Agreement carefully before accessing or using our Services. By
                accessing or using any part of our Services, you agree to be bound by these Terms.
                If you do not agree to any part of the Agreement, then you may not access or use
                our Services.
              </p>
            </div>
          </div>

          <section>
            <h2 className="mb-4 text-xl font-bold">Intellectual Property</h2>
            <p>
              The Agreement does not transfer from us to you any of our or third-party intellectual
              property. All right, title, and interest in and to such property will remain, as
              between the parties, solely with us and our licensors.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold">Third-Party Services</h2>
            <div className="space-y-4">
              <p>
                In using the Services, you may use third-party services, products, software,
                embeds, or applications developed by a third party (&quot;Third-Party
                Services&quot;).
              </p>
              <p>If you use any Third-Party Services, you understand that:</p>
              <ul className="list-disc space-y-3 pl-6">
                <li>
                  Any use of a Third-Party Service is at your own risk, and we shall not be
                  responsible or liable to anyone for third-party websites or services.
                </li>
                <li>
                  We shall not be responsible or liable for any damage or loss caused or alleged to
                  be caused by or in connection with the use of any content, goods, or services
                  available on or through such websites or services.
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold">Accounts</h2>
            <div className="space-y-4">
              <p>
                Where use of any part of our Services requires an account, you agree to provide us
                with complete and accurate information when you register for an account.
              </p>
              <p>
                You will be solely responsible and liable for any activity that occurs under your
                account. You are responsible for keeping your account information up to date and
                keeping your password secure.
              </p>
              <p>
                You are responsible for maintaining the security of your account used to access the
                Service. You shall not share or misuse your access credentials. You must notify us
                immediately of any unauthorized use of your account or upon becoming aware of any
                other breach of security.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold">Termination</h2>
            <div className="space-y-4">
              <p>
                We may terminate or suspend your access to all or any part of our Services at any
                time, with or without cause, with or without notice, effective immediately.
              </p>
              <p>
                If you wish to terminate the Agreement or your account, you may simply discontinue
                using our Services.
              </p>
              <p>
                All provisions of the Agreement which by their nature should survive termination
                shall survive termination, including, without limitation, ownership provisions,
                warranty disclaimers, indemnity, and limitations of liability.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold">Disclaimer</h2>
            <p>
              Our Services are provided &quot;AS IS&quot; and &quot;AS AVAILABLE&quot;. We and
              our suppliers and licensors disclaim all warranties of any kind, express or implied,
              including, without limitation, the warranties of merchantability, fitness for a
              particular purpose, and non-infringement. Neither we nor our suppliers and licensors
              make any warranty that our Services will be error free or that access thereto will be
              continuous or uninterrupted. You understand that you download from, or otherwise
              obtain content or services through, our Services at your own discretion and risk.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold">Jurisdiction and Applicable Law</h2>
            <p>
              Except to the extent any applicable law provides otherwise, the Agreement and any
              access to or use of our Services will be governed by applicable law.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold">Changes</h2>
            <div className="space-y-4">
              <p>
                We reserve the right, at our sole discretion, to modify or replace these Terms at
                any time.
              </p>
              <p>
                If we make changes that are material, we will let you know by posting them on our
                website, or by sending you an email or other communication before the changes take
                effect. The notice will designate a reasonable period of time after which the new
                terms will take effect.
              </p>
              <p>
                If you disagree with our changes, then you should stop using our Services within
                the designated notice period, or once the changes become effective.
              </p>
              <p>Your continued use of our Services will be subject to the new terms.</p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
