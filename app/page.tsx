import Link from "next/link";
import SiteNav from "./components/SiteNav";
import StaticPhoto from "./components/StaticPhoto";

export default function Home() {

  const calloutClass =
    "rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-6";

  return (
    <>
      <SiteNav />

      <main id="top" className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <section className="grid items-center gap-10 md:grid-cols-[320px_1fr]">
            <div>
              <StaticPhoto
                name="mark-singh-hero"
                alt="Mark A. Singh"
                width={3868}
                height={4835}
                widths={[320, 480, 640, 768, 960, 1440]}
                sizes="(min-width: 768px) 320px, calc(100vw - 48px)"
                priority
                className="w-full rounded-2xl border border-slate-800"
              />
            </div>

            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
                Enterprise Technology · Technical Leadership · Applied AI · U.S. Army Veteran
              </p>

              <h1 className="text-5xl font-bold leading-tight text-white">
                Bridging <span className="text-cyan-400">Customers</span>,
                <br />
                Technology & Business
              </h1>

              <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-white">
                I help organizations understand complexity, create clarity, and
                move confidently through technology change.
              </p>

              <p className="mt-5 max-w-3xl leading-relaxed text-slate-300">
                My experience spans senior solutions engineering, support
                engineering leadership, enterprise software, R&amp;D collaboration,
                customer education, cybersecurity, and business formation—all
                centered on translating technical complexity into practical
                business decisions.
              </p>

              <p className="mt-5 max-w-3xl leading-relaxed text-slate-300">
                Today, I extend that experience into applied AI engineering—from
                business workflows and software applications to the architecture
                and development of original technology platforms.
              </p>

              <div className="mt-6">
                <h2 className="text-xl font-semibold text-white">
                  SALARA — Compile Once. Reuse with Confidence.
                </h2>
                <p className="mt-2 max-w-3xl leading-relaxed text-slate-300">
                  An Organizational Intelligence Runtime designed to compile
                  organizational knowledge into governed, reusable intelligence.
                </p>
              </div>

<div className="mt-8 flex flex-wrap gap-4">
  <Link
    href="/experience"
    className="inline-flex items-center rounded-full border border-cyan-500/40 px-6 py-3 font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/10"
  >
    Explore AI in Practice →
  </Link>

  <Link
    href="/experience/professional-journey"
    className="inline-flex items-center rounded-full border border-cyan-500/40 px-6 py-3 font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/10"
  >
    Explore My Professional Journey →
  </Link>

  <Link
    href="https://getsalara.com"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center rounded-full border border-cyan-500/40 px-6 py-3 font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/10"
  >
    Discover SALARA →
  </Link>
</div>

              </div>
          </section>

<section className="mt-24 space-y-12">
  {[
    {
      label: "Technology Lifecycle",
      title: "Technology Changes. Human Challenges Don't.",
      body:
        "For more than twenty-five years, I have worked through multiple waves of technology transformation—from client/server infrastructure and web adoption to cloud services, cybersecurity modernization, and artificial intelligence.",
      note:
        "Each wave introduced new tools, architectures, and ways of working. The organizational challenge remained familiar: understanding complexity, aligning stakeholders, reducing ambiguity, and helping people move forward with confidence.",
      stages: ["Client / Server", "Web", "Virtualization", "Cloud", "Cybersecurity", "AI"],
      href: "/portfolio#technology-lifecycle",
      cta: "Explore the Technology Lifecycle →",
    },
    {
      label: "Product Lifecycle",
      title: "A Career Built Across the Entire Lifecycle",
      body:
        "Twenty-two years inside an enterprise software company provided repeated exposure to how products move from vision to release, adoption, feedback, and continuous improvement.",
      note:
        "I experienced the software lifecycle through technical support, support engineering leadership, and senior solutions engineering, working with R&D, QA, documentation, and customer education teams.",
      stages: ["Customer Need", "Product Vision", "Engineering", "Release", "Customer Adoption", "Feedback"],
      href: "/experience/professional-journey#product-lifecycle",
      cta: "Explore the Product Lifecycle →",
      closing:
        "Seeing the entire lifecycle taught me that software succeeds through adoption, not deployment.",
    },
    {
      label: "Organizational Lifecycle",
      title: "Organizations Evolve Too.",
      body:
        "Technology initiatives succeed inside organizations, not in isolation. Throughout my career, I experienced business growth, acquisitions, reorganizations, leadership transitions, and organizational transformation from multiple perspectives.",
      note:
        "Those experiences reinforced that successful change depends on people, communication, leadership, and alignment as much as technical capability.",
      stages: ["Growth", "Scaling", "Acquisition", "Integration", "Leadership", "Transformation"],
      href: "/experience/professional-journey#organizational-lifecycle",
      cta: "Explore the Organizational Lifecycle →",
      closing:
        "Helping organizations navigate change became just as important as helping them deploy technology.",
    },
  ].map((item) => (
    <div key={item.label} className={calloutClass}>
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
        {item.label}
      </p>

      <h2 className="text-3xl font-bold text-white">{item.title}</h2>

      <p className="mt-5 max-w-4xl text-lg font-semibold leading-8 text-white">
        {item.body}
      </p>

      <p className="mt-5 max-w-4xl leading-relaxed text-slate-300">
        {item.note}
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-6">
        {item.stages.map((stage) => (
          <div
            key={stage}
            className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-4 text-sm font-semibold text-white"
          >
            {stage}
          </div>
        ))}
      </div>

      {item.closing && (
        <p className="mt-6 max-w-4xl leading-relaxed text-slate-300">
          {item.closing}
        </p>
      )}

      <div className="mt-6">
        <a
          href={item.href}
          className="inline-flex rounded-full border border-cyan-500/40 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-950/30 hover:text-white"
        >
          {item.cta}
        </a>
      </div>
    </div>
  ))}
</section>


          <section className="mt-24">
            <div className={calloutClass}>
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
                Current Focus
              </p>

              <h2 className="text-3xl font-bold text-white">
                Applied AI Architecture, Engineering & Validation
              </h2>

              <p className="mt-5 max-w-4xl leading-relaxed text-slate-300">
                I design AI-enabled applications and platforms, define how
                their components fit together, and translate those architectural
                decisions into software.
              </p>

              <p className="mt-4 max-w-4xl leading-relaxed text-slate-300">
                I validate how systems behave against defined requirements and
                representative scenarios, using the results to guide design and
                implementation decisions.
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}