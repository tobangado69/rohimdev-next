const SERVICES = [
  {
    title: "Product Design",
    items: [
      "Web Apps",
      "Mobile Apps",
      "Design Systems",
      "Prototyping & Ideation",
    ],
  },
  {
    title: "Web Design",
    items: [
      "Landing Pages",
      "Multi-Page Websites",
      "Aura Development",
      "Animations",
    ],
  },
  {
    title: "Brand Identity",
    items: ["Brand Guidelines", "Brand Assets", "Logos & Marks", "Pitch Decks"],
  },
];

export function ServicesOverview() {
  return (
    <section className="animate-fade-up lg:pb-0 lg:pt-0 w-full my-24 pt-20 pb-0">
      <div className="grid lg:grid-cols-12 lg:gap-4 gap-12">
        <div className="lg:col-span-4 space-y-6">
          <h2 className="lg:text-4xl text-3xl font-medium text-neutral-900 tracking-tight">
            What I do
          </h2>
          <p className="text-[17px] leading-relaxed font-normal text-neutral-600">
            Full-stack systems, from the first screen to the database.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="grid sm:grid-cols-3 gap-4">
            {SERVICES.map(({ title, items }) => (
              <div key={title} className="border-t border-neutral-200 pt-4">
                <h3 className="text-base font-medium text-neutral-900 mb-3">
                  {title}
                </h3>
                <ul className="space-y-3 text-[15px] text-neutral-600">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
