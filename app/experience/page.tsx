import Link from "next/link";
import SiteNav from "../components/SiteNav";

const applicationProjects = [
  {
    title: "MarkASingh.com",
    label: "Professional Representation",
    href: "https://www.markasingh.com",
    challenge:
      "Traditional professional profiles no longer provided enough context to accurately represent decades of work across enterprise support, engineering collaboration, solutions engineering, cybersecurity, leadership, and entrepreneurship in the age of AI.",
    approach:
      "Built a modern professional platform using AI-assisted research, structured content development, GitHub, SEO, Open Graph optimization, and public evidence to create a more accurate digital representation.",
    outcome:
      "A more complete professional representation that gives recruiters, hiring managers, and business leaders better context before a conversation begins and makes public evidence available alongside the career narrative.",
  },
  {
    title: "GetSALARA.com",
    label: "Public Research Website",
    href: "https://www.getsalara.com",
    challenge:
      "Create a public home for SALARA and the organizational intelligence research behind it.",
    approach:
      "Used AI-assisted design, development, and deployment to publish educational material and research documentation.",
    outcome:
      "The public site includes the Guided Intelligence Handbook, Research Library, and Proof Space.",
  },
];

const businessProjects = [
  {
    title: "Gallivanting Travel",
    label: "Customer Engagement",
    href: "https://www.gallivantingtravel.com",
    challenge:
      "Travel planning often begins with uncertainty. Customers may know they want a meaningful trip, but not yet know how to translate preferences, budget, timing, occasion, and travel style into a clear planning conversation.",
    approach:
      "Designed an AI-assisted guided intake experience that helps travelers organize intent before advisor handoff, creating better context for the human expert. Early development predated the formal methodology and involved manually integrating ChatGPT-generated code into Visual Studio Code.",
    outcome:
      "The intake organizes traveler preferences for the advisor handoff. The travel advisor leads the planning conversation.",
  },
];

const stackItems = [
  [
    "AI Architecture & Engineering",
    "My engineering practice has evolved from conversational AI-assisted coding into a structured, multi-model development methodology.",
    "Within the SALARA engineering workflow, I use ChatGPT for architectural research and coordination, Codex for repository-aware implementation, and Claude for independent technical challenge and verification.",
    "The approach combines AI capabilities with human-directed requirements, controlled implementation, testing, security considerations, and evidence-based acceptance.",
    "Next.js, React, and TypeScript support much of the web application work shown here, while platform architecture is evaluated according to each component's requirements.",
  ],
  [
    "Research & Development",
    "I use technical research, prototypes, and representative data to investigate design questions. Compass One supplies organizational context and sample operational records for that work.",
  ],
  [
    "Software Validation & Testing",
    "I review software against its requirements and use build checks, browser testing, and repository validation tooling where they fit the project.",
  ],
  [
    "Repositories, Version Control & Deployment",
    "Git and GitHub track changes and make public project artifacts available. Vercel supports web deployment.",
  ],
  [
    "Human Authority & Technical Judgment",
    "I define requirements, evaluate tradeoffs, and make the final technical decisions. In the travel workflow, the advisor leads the planning conversation.",
  ],
  [
    "Discoverability",
    "SEO, JSON-LD, Open Graph, and structured content help search engines, AI systems, and people better understand the work.",
  ],
  [
    "Measurement",
    "Analytics and Microsoft Clarity help observe how visitors interact with the experience and where improvements may be needed.",
  ],
];

const principles = [
  [
    "AI should accelerate execution, not replace judgment.",
    "Human experience remains responsible for strategy, ethics, context, and final decisions.",
  ],
  [
    "Start with the business problem.",
    "Technology choices only matter when they help solve a real operational, customer, or communication challenge.",
  ],
  [
    "Create shared context before the conversation begins.",
    "Good systems reduce ambiguity so people can spend more time on judgment, fit, and meaningful decisions.",
  ],
];

export default function ExperiencePage() {
  return (
    <>
      <SiteNav />

      <main className="min-h-screen bg-[#020617] px-6 py-32 text-slate-100">
        <section className="mx-auto max-w-5xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Applied AI Engineering
          </p>

<h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl">
  <span className="text-cyan-300">AI</span> in{" "}
  <span className="text-cyan-300">Practice</span>
</h1>

          <p className="mt-6 max-w-4xl text-xl font-semibold leading-8 text-white">
            My applied AI practice spans business enablement, application
            engineering, enterprise modeling, and platform architecture.
          </p>

          <p className="mt-6 max-w-4xl text-base leading-7 text-slate-300">
            I use AI to design customer workflows, build web applications,
            model organizational information, and research how platforms can
            compile and reuse that knowledge. I direct the work and evaluate
            the results against each project’s requirements.
          </p>
        </section>

<section className="mx-auto mt-16 max-w-5xl">
  <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-6">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
      My Approach
    </p>

    <h2 className="text-2xl font-bold text-white">
      Understand First. Apply AI With Purpose.
    </h2>

    <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-300">
      I start with the problem and define what the work needs to accomplish.
      That may mean clarifying a customer handoff, modeling how an enterprise
      owns and maintains documents, or defining requirements for a platform.
    </p>

    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {[
        "Understand",
        "Create Clarity",
        "Design",
        "Apply AI",
        "Execute",
        "Measure",
        "Improve",
      ].map((step) => (
        <div
          key={step}
          className="rounded-xl border border-slate-700/70 bg-slate-900/70 px-4 py-3 text-sm font-semibold text-white"
        >
          {step}
        </div>
      ))}
    </div>

    <p className="mt-6 max-w-4xl text-sm leading-7 text-slate-300">
      AI assists with research, design, and implementation. I use technical
      judgment to review the results and decide what to carry forward.
    </p>
  </div>
</section>

        <section
          aria-labelledby="capability-first-ai-engineering"
          className="mx-auto mt-16 max-w-5xl rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-6"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Applied AI Engineering Research
          </p>
          <h2 id="capability-first-ai-engineering" className="text-3xl font-bold text-white">
            Capability-First AI Engineering
          </h2>
          <div className="mt-4 max-w-4xl space-y-4 text-sm leading-7 text-slate-300">
            <p>
              As my work evolved from AI-assisted business applications to more
              complex software and platform engineering, I began investigating a
              broader question:
            </p>
            <p className="font-semibold text-white">
              Could the engineering capabilities of frontier AI models be
              organized into a repeatable methodology for designing,
              implementing, and independently verifying technology solutions?
            </p>
            <p>
              This exploration led to Capability-First AI Engineering, a
              human-governed, multi-model approach developed through practical
              engineering research.
            </p>
            <p>
              The methodology assigns distinct responsibilities to available AI
              engineering capabilities, including architectural reasoning,
              repository-aware implementation, independent design challenge,
              and adversarial verification.
            </p>
            <p>Its foundation includes:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Specialized AI engineering roles</li>
              <li>Contract-driven development</li>
              <li>Deterministic acceptance criteria</li>
              <li>Independent technical verification</li>
              <li>Evidence preservation and provenance</li>
              <li>Human decision authority</li>
            </ul>
            <p>
              Rather than recreating capabilities already available through
              frontier AI models, the approach seeks to make disciplined use of
              existing intelligence while remaining adaptable as the technology
              advances.
            </p>
            <p>
              SALARA serves as the primary engineering case study through which
              this methodology continues to be evaluated and refined.
            </p>
          </div>
        </section>

        <h2 className="mx-auto mt-16 max-w-5xl text-3xl font-bold text-white">
          From Business Workflows to Platform Architecture.
        </h2>

        <section className="mx-auto mt-8 max-w-5xl rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Platform Architecture &amp; R&amp;D
          </p>
          <h2 className="text-3xl font-bold text-white">
            Compile Once. Reuse with Confidence.
          </h2>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-300">
            SALARA is my flagship engineering project, an original Organizational
            Intelligence Runtime designed to compile organizational knowledge
            into governed, reusable intelligence.
          </p>

          <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-300">
            SALARA also serves as the primary engineering environment for
            evaluating Capability-First AI Engineering, including specialized
            model responsibilities, contract-driven implementation, independent
            verification, and evidence-based acceptance.
          </p>

          <h3 className="mt-6 text-sm font-semibold text-white">Engineering focus</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-300">
            <li>Platform architecture</li>
            <li>Knowledge governance</li>
            <li>Deterministic execution</li>
            <li>Engineering research and validation</li>
          </ul>

          <a
            href="https://www.getsalara.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-full border border-cyan-500/40 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-950/30 hover:text-white"
          >
            Explore SALARA ↗
          </a>
        </section>

        <section className="mx-auto mt-16 max-w-5xl rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Enterprise Modeling &amp; Testbed Engineering
          </p>
          <h2 className="text-3xl font-bold text-white">
            Engineering a Reference Enterprise with AI
          </h2>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-300">
            Compass One is a fictional industrial technology enterprise I
            developed using Claude in a separate engineering assignment. It provides
            a representative environment for
            organizational intelligence research, knowledge acquisition,
            validation, and demonstration.
          </p>

          <h3 className="mt-6 text-sm font-semibold text-white">
            Repository snapshot from the December 15 review
          </h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-300">
            <li>Approximately 850 modeled employees</li>
            <li>154 tracked repository files</li>
            <li>Eight document-owning departments</li>
            <li>
              Seven document and operational content formats (Markdown, PDF,
              Word, Excel, CSV, PowerPoint, and HTML)
            </li>
          </ul>

          <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-300">
            SALARA also serves as the primary engineering environment for
            evaluating Capability-First AI Engineering, including specialized
            model responsibilities, contract-driven implementation, independent
            verification, and evidence-based acceptance.
          </p>

          <h3 className="mt-6 text-sm font-semibold text-white">Engineering focus</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-300">
            <li>Enterprise information architecture</li>
            <li>Organizational structure and governance</li>
            <li>Document ownership and lifecycle</li>
            <li>Representative operational records and business scenarios</li>
            <li>Machine-readable registries and repository validation tooling</li>
          </ul>

          <a
            href="https://github.com/masingh882/compass-one-reference-enterprise"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-full border border-cyan-500/40 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-950/30 hover:text-white"
          >
            View the Compass One repository ↗
          </a>
        </section>

        {[
          {
            title: "Application & Web Engineering",
            description: "MarkASingh.com and GetSALARA.com are examples of AI-assisted digital platform design, development, and deployment.",
            projects: applicationProjects,
          },
          {
            title: "AI-Enabled Business Operations",
            description: "Gallivanting Travel uses AI-assisted intake to organize traveler preferences before the advisor handoff.",
            projects: businessProjects,
          },
        ].map(({ title, description, projects }) => (
          <section key={title} className="mx-auto mt-16 max-w-5xl">
            <h2 className="text-3xl font-bold text-white">{title}</h2>
            <p className="mt-4 max-w-4xl text-sm leading-6 text-slate-300">
              {description}
            </p>
            <div className="mt-6 grid gap-6">
              {projects.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6 transition hover:border-cyan-500/60 hover:bg-cyan-950/20"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
                        {item.label}
                      </p>

                      <h3 className="text-2xl font-bold text-white">
                        {item.title}
                      </h3>
                    </div>

                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-cyan-300 transition hover:text-white"
                    >
                      Visit {item.title} ↗
                    </a>
                  </div>

                  <div className="mt-6 grid gap-5 md:grid-cols-3">
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                        Business Challenge
                      </h4>
                      <p className="mt-3 text-sm leading-6 text-slate-300">
                        {item.challenge}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                        AI-Assisted Approach
                      </h4>
                      <p className="mt-3 text-sm leading-6 text-slate-300">
                        {item.approach}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                        What Was Built
                      </h4>
                      <p className="mt-3 text-sm leading-6 text-slate-300">
                        {item.outcome}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="mx-auto mt-16 max-w-5xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Modern Workflow
          </p>

          <h2 className="max-w-3xl text-3xl font-bold text-white">
            Technology Stack &amp; Engineering Practices
          </h2>

          <p className="mt-4 max-w-4xl text-sm leading-6 text-slate-300">
            These tools and practices support research, design, implementation,
            and review across the projects on this page.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {stackItems.map(([title, ...paragraphs]) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5"
              >
                <h3 className="text-lg font-bold text-white">{title}</h3>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-sm leading-6 text-slate-300">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-5xl">
          <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
              Guiding Principles
            </p>

            <h2 className="text-2xl font-bold text-white">
              Technology Should Improve Human Decisions
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {principles.map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5"
                >
                  <h3 className="text-lg font-bold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-5xl">
          <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
              Foundation
            </p>

            <h2 className="text-2xl font-bold text-white">
              Built on a Broader Professional Journey
            </h2>

            <p className="mt-4 max-w-4xl text-sm leading-6 text-slate-300">
              The way I apply AI today is shaped by more than twenty-five years
              across military logistics, enterprise support, R&D collaboration,
              solutions engineering, cybersecurity, customer education, and
              business building.
            </p>

            <div className="mt-6">
              <Link
                href="/experience/professional-journey"
                className="inline-flex rounded-full border border-cyan-500/40 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-950/30 hover:text-white"
              >
                Explore My Professional Journey →
              </Link>
            </div>
          </div>
        </section>

<section className="mx-auto mt-16 max-w-5xl">
  <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-6">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
      ABOUT THIS PLATFORM
    </p>

    <h2 className="text-2xl font-bold text-white">
      Understanding This Platform
    </h2>

    <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-300">
      MarkASingh.com is my professional platform for documenting how I help
      organizations navigate technology change. It brings together my
      experience, leadership philosophy, public evidence, and current work
      in applied AI engineering and business enablement.
    </p>

    <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-300">
      The questions below provide additional context about the approach,
      projects, and principles presented throughout the platform.
    </p>
  </div>

  <div className="mt-8 space-y-4">
    {[
      {
        question: "What is MarkASingh.com?",
        answer:
          "It is my professional website. It documents my enterprise technology experience, links to public evidence, and serves as an example of AI-assisted web design and development.",
      },
      {
        question: "How do SALARA and Compass One relate?",
        answer:
          "SALARA is designed to compile organizational knowledge into governed, reusable intelligence. Compass One is a fictional industrial enterprise with representative documents, ownership records, and business scenarios for organizational intelligence research and validation.",
      },
      {
        question: "What can I explore on GetSALARA.com?",
        answer:
          "GetSALARA.com is the public research website for SALARA. It hosts the Guided Intelligence Handbook, Research Library, and Proof Space.",
      },
      {
        question: "How does Gallivanting Travel use AI?",
        answer:
          "Its AI-assisted intake helps travelers organize preferences before speaking with an advisor. The advisor leads the planning conversation.",
      },
      {
        question: "Who makes technical decisions in AI-assisted work?",
        answer:
          "I set the requirements, review the work, and make the final technical decisions. AI supports research, drafting, prototyping, and implementation.",
      },
    ].map((item) => (
      <details
        key={item.question}
        className="group rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6 transition hover:border-cyan-500/60 hover:bg-cyan-950/20"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold text-white">
          {item.question}

          <span className="text-2xl font-light text-cyan-300 transition-transform duration-300 group-open:rotate-45">
            +
          </span>
        </summary>

        <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-300">
          {item.answer}
        </p>
      </details>
    ))}
  </div>
</section>

<section className="mx-auto mt-16 max-w-5xl">
  <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-8">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
      Looking Ahead
    </p>

    <h2 className="text-3xl font-bold text-white">
      Technology Will Continue to Change.
    </h2>

    <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-300">
      Every generation experiences a new wave of technology—from client/server
      computing and the internet to cloud, cybersecurity, and now artificial
      intelligence. While the tools continue to evolve, the underlying business
      challenge remains remarkably consistent.
    </p>

    <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-300">
      Organizations still need people who can understand complexity, create
      clarity, align stakeholders, and guide successful adoption. Throughout my
      career, that has been the common thread connecting customer support,
      engineering collaboration, enterprise solutions, leadership, and today&apos;s
      applied AI engineering and business operations.
    </p>

    <div className="mt-8 rounded-xl border border-slate-700/70 bg-slate-900/70 p-6">
      <p className="text-xl font-semibold text-white">
        Understand.
        <br />
        Create clarity.
        <br />
        Enable Action.
      </p>
    </div>
  </div>
</section>

        <section className="mx-auto mt-12 max-w-5xl border-t border-slate-800 pt-8">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Continue Exploring
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              [
                "/portfolio",
                "Portfolio",
                "Explore representative stories behind the work.",
              ],
              [
                "/evidence",
                "Evidence",
                "Review public presentations and technical work.",
              ],
              [
                "/contact",
                "Contact",
                "Start a conversation about business, technology, or customer outcomes.",
              ],
            ].map(([href, title, desc]) => (
              <Link
                key={href}
                href={href}
                className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5 transition hover:border-cyan-500/60 hover:bg-cyan-950/20"
              >
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {desc}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
