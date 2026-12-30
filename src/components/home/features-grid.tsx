import Link from "next/link";

const CASE_STUDY_IMAGE =
  "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a5387a0b-52c6-40c2-b3be-ef86329b19cc_1600w.webp";

export function FeaturesGrid() {
  return (
    <div className="flex flex-col z-10 w-full mt-20 mr-auto mb-20 ml-auto relative">
      <div className="overflow-hidden min-h-[500px] lg:min-h-[600px] shadow-zinc-900/30 bg-zinc-900 rounded-4xl relative shadow-2xl">
        <div className="grid grid-cols-1 min-h-[500px] h-full relative gap-y-3 lg:min-h-[600px]">
          <div className="flex flex-col md:p-12 lg:p-16 bg-center bg-cover pt-8 pr-8 pb-8 pl-8 saturate-50 justify-center relative">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${CASE_STUDY_IMAGE})` }}
            />
            <div className="relative z-10">
              <p className="leading-relaxed text-base font-medium text-zinc-50 mb-2">
                Case study - Workly
              </p>
              <h2 className="leading-tight md:text-4xl lg:text-5xl text-2xl font-normal text-white tracking-tight mb-8">
                Redesigned product UX and brand positioning after poor early
                adoption. Result: clearer value proposition, higher retention,
                stronger sales demos.
              </h2>
              <Link
                href="/work"
                className="group flex items-center gap-3 bg-white hover:bg-zinc-100 transition-all text-zinc-900 text-sm font-medium rounded-full px-6 py-3 w-fit shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <span>View Work</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
