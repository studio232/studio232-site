import { EMAIL, Layout } from "@/components/Layout";

const Privacy = () => (
  <Layout title="Privacy · Two Three Two">
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-16 md:px-10 md:pt-24">
      <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-6xl">Privacy</h1>
      <p className="mb-12 text-sm text-neutral-500">Last updated 30 December 2026</p>
      <div className="space-y-10 text-lg leading-relaxed text-neutral-600">
        <section>
          <h2 className="mb-3 text-2xl font-medium text-neutral-950">This website</h2>
          <p>
            studio232.co is an informational website run by TwoThreeTwo LLC, which operates as Studio
            232. It has no accounts, no
            forms, no advertising and no analytics cookies.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-medium text-neutral-950">What is collected</h2>
          <p>
            Our hosting provider keeps standard server logs, such as IP address, browser type and
            the pages requested, to deliver the site and keep it secure. If you email us, we receive
            your email address and whatever you choose to include in your message.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-medium text-neutral-950">How it is used</h2>
          <p>
            We use your email only to reply to you and to work with you if you become a client. We
            do not sell personal information or share it for marketing.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-medium text-neutral-950">Our products</h2>
          <p>
            Apps and services we publish have their own privacy policies, linked from each product.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-medium text-neutral-950">Contact</h2>
          <p>
            To ask what we hold about you, or to have it deleted, email{" "}
            <a href={`mailto:${EMAIL}`} className="text-neutral-950 underline underline-offset-4">
              {EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  </Layout>
);

export default Privacy;
