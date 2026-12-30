const REASONS = [
  {
    title: "Engineering-first mindset",
    description:
      "I start with system design and load behaviour. Visual polish comes after.",
  },
  {
    title: "Embedded collaboration",
    description:
      "You get async updates on Slack and review my code on GitHub, like any other engineer on your team.",
  },
  {
    title: "Predictable delivery",
    description:
      "Each week has a written milestone, so you know what ships and when.",
  },
  {
    title: "Built for iteration",
    description:
      "Startups pivot. I design systems that adapt without painful rewrites or wasted effort.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="animate-fade-up w-full">
      <div className="grid lg:grid-cols-12 gap-8 relative">
        <div className="lg:col-span-4 space-y-6">
          <h2 className="lg:text-4xl text-3xl font-medium text-neutral-900 tracking-tight">
            Why startups choose rohimdev.com
          </h2>
          <p className="text-[17px] leading-relaxed font-normal text-neutral-600">
            Early-stage startups need a design partner who understands product
            as deeply as it understands design. We help you build software that
            looks great and works even better.
          </p>
        </div>

        <div className="lg:col-span-8">
          <dl className="border-t border-neutral-200">
            {REASONS.map(({ title, description }) => (
              <div key={title} className="py-6 border-b border-neutral-200">
                <dt className="text-lg font-medium text-neutral-900 mb-2">
                  {title}
                </dt>
                <dd className="text-[15px] leading-relaxed text-neutral-600">
                  {description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
