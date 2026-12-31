import { ReactNode } from "react";
import { EMAIL, Layout } from "@/components/Layout";

const services = [
  {
    name: "Get found",
    detail:
      "Generative engine optimization (GEO), so your business is the answer when people ask AI assistants and search engines.",
  },
  {
    name: "Never miss a customer",
    detail: "AI voice assistants that answer every call, at any hour and in any language.",
  },
  {
    name: "Free up your people",
    detail: "We automate the repetitive work, so your team spends its time on customers and growth.",
  },
  {
    name: "Do more with less",
    detail: "Digital team members that take on the routine, so you can grow without growing headcount.",
  },
];

const steps = [
  {
    name: "Understand",
    detail: "We start with your goals, your bottlenecks, and where the biggest gains are.",
  },
  {
    name: "Build",
    detail: "We design and develop a setup that fits your business: voice agents, chatbots or workflows.",
  },
  {
    name: "Integrate",
    detail: "It goes into the systems and processes you already use, with minimal disruption.",
  },
  {
    name: "Launch and improve",
    detail: "We train your team where needed, go live, and keep refining as your needs change.",
  },
];

const ourselves = [
  {
    name: "What we build",
    detail: "Small, focused apps for everyday life. Each one does one thing and does it well.",
  },
  {
    name: "Why we build",
    detail: "Because we're curious, and because some things should exist and don't yet.",
  },
  {
    name: "What it gives clients",
    detail:
      "Shipping our own products keeps us honest. What we learn from real users goes straight into the work we do for you.",
  },
];

const Section = ({
  id,
  label,
  heading,
  children,
}: {
  id: string;
  label: string;
  heading: string;
  children: ReactNode;
}) => (
  <section id={id} className="scroll-mt-8 border-t border-neutral-200">
    <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <p className="mb-5 text-sm text-neutral-500">{label}</p>
      <h2 className="mb-12 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight md:mb-16 md:text-6xl">
        {heading}
      </h2>
      {children}
    </div>
  </section>
);

const Rows = ({ items }: { items: { name: string; detail: string; status?: string }[] }) => (
  <ol className="border-b border-neutral-200">
    {items.map((item, i) => (
      <li
        key={item.name}
        className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 border-t border-neutral-200 py-6 md:grid-cols-[4rem_1fr_1.2fr] md:items-baseline md:py-7"
      >
        <span className="pt-1 text-sm tabular-nums text-neutral-400">
          {String(i + 1).padStart(2, "0")}
        </span>
        <h3 className="text-2xl font-medium tracking-tight md:text-3xl">{item.name}</h3>
        <div className="col-start-2 md:col-start-3">
          <p className="text-lg leading-relaxed text-neutral-600">{item.detail}</p>
          {item.status && <p className="mt-2 text-sm text-neutral-500">{item.status}</p>}
        </div>
      </li>
    ))}
  </ol>
);

const Index = () => (
  <Layout title="Two Three Two">
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-28">
      <p className="mb-6 text-sm text-neutral-500">Two Three Two · a software studio</p>
      <h1 className="max-w-5xl text-5xl font-bold leading-[1.02] tracking-tight md:text-8xl">
        We build software people enjoy using.
      </h1>
      <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-2 md:gap-16">
        <p className="text-xl leading-relaxed text-neutral-600">
          <strong className="font-bold text-neutral-950">For businesses.</strong> We build the tools
          that help you grow: get found, win more customers, and do more with the team you have.
        </p>
        <p className="text-xl leading-relaxed text-neutral-600">
          <strong className="font-bold text-neutral-950">For ourselves.</strong> We build and launch
          our own ideas: things we're curious about, and things we think should exist.
        </p>
      </div>
    </section>

    <Section id="work" label="For businesses" heading="Built to help you grow.">
      <Rows items={services} />
    </Section>

    <Section id="process" label="How we work" heading="Four steps, no surprises.">
      <Rows items={steps} />
    </Section>

    <Section id="ourselves" label="For ourselves" heading="We build what we'd want to use.">
      <Rows items={ourselves} />
    </Section>

    <Section id="studio" label="The studio" heading="Small on purpose.">
      <div className="grid gap-8 text-xl leading-relaxed text-neutral-600 md:grid-cols-2 md:gap-16">
        <p>
          Two Three Two is an independent software studio, operated by TwoThreeTwo LLC. We design,
          build and run software, for clients and for ourselves.
        </p>
        <p>
          You talk to the people doing the work. We keep projects small enough to ship quickly and
          to keep improving after launch. We work with teams in New York, Toronto and Dubai.
        </p>
      </div>
    </Section>

    <Section id="contact" label="Contact" heading="Tell us where you want to grow.">
      <a
        href={`mailto:${EMAIL}`}
        className="break-all text-3xl font-medium tracking-tight underline decoration-neutral-300 underline-offset-8 transition-colors hover:decoration-neutral-950 md:text-5xl"
      >
        {EMAIL}
      </a>
      <p className="mt-6 text-lg text-neutral-600">We reply within two working days.</p>
    </Section>
  </Layout>
);

export default Index;
