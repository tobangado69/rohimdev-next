const STEPS = [
  {
    title: "Kickoff",
    description:
      "We write down the goal and the deadline, then split the work into weekly milestones.",
  },
  {
    title: "Build",
    description:
      "Code lands on GitHub. Daily questions go to Slack, with a sync call when one is needed.",
  },
  {
    title: "Handoff",
    description: "I deploy the app and hand over the repository.",
  },
];

export function HowWeWork() {
  return (
    <section className="animate-fade-up w-full">
      <h2 className="text-4xl lg:text-5xl font-medium text-neutral-900 tracking-tight mb-6">
        How I work
      </h2>
      <dl className="border-t border-neutral-200">
        {STEPS.map(({ title, description }) => (
          <div
            key={title}
            className="grid sm:grid-cols-12 gap-2 py-6 border-b border-neutral-200"
          >
            <dt className="sm:col-span-4 text-2xl text-neutral-900 tracking-tight">
              {title}
            </dt>
            <dd className="sm:col-span-8 text-neutral-600 max-w-[52ch]">
              {description}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
