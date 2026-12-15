import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";

const description =
  "Explore the public engineering artifacts, research, working applications, enterprise demonstrations and technical publications behind my professional experience.";
const socialTitle = "Engineering Evidence | Mark A. Singh";
const socialImage = "/images/og/markasingh-og.jpg";

export const metadata: Metadata = {
  title: "Engineering Evidence",
  description,
  alternates: { canonical: "/evidence" },
  openGraph: {
    title: socialTitle,
    description,
    url: "/evidence",
    type: "website",
    siteName: "Mark A. Singh",
    images: [{ url: socialImage, width: 1200, height: 630, alt: "Mark A. Singh" }],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description,
    images: [socialImage],
  },
};

const salaraArtifacts = [
  {
    label: "Read the SALARA architecture",
    href: "https://www.getsalara.com/handbook/chapter-6",
    scope: "The Guided Intelligence Handbook explains the runtime’s architecture and design objectives.",
  },
  {
    label: "Browse the Research Library",
    href: "https://www.getsalara.com/research-library",
    scope: "Published sources and the project’s interpretation of how they relate to organizational intelligence.",
  },
  {
    label: "Explore Proof Space",
    href: "https://www.getsalara.com/proof-space",
    scope: "A public demonstration with selected fictional policies. Start with the purchasing approval example and inspect its source document.",
  },
  {
    label: "Read the public engineering record",
    href: "https://github.com/masingh882/proof-space-engineering/blob/main/CLAIMS.md",
    scope: "The project’s own validation record describes the scope and limits of its reported results.",
  },
];

const compassRepository =
  "https://github.com/masingh882/compass-one-reference-enterprise";
const compassRevision = "1a308e8dff1c7527eaf470e4e3d4b487f3e39036";
const compassArtifacts = [
  {
    label: "Read the governance model",
    href: `${compassRepository}/blob/${compassRevision}/architecture/governance-model.md`,
    scope: "Document ownership, authority, and lifecycle.",
  },
  {
    label: "Inspect machine-readable registries",
    href: `${compassRepository}/tree/${compassRevision}/registry`,
    scope: "Structured records of documents and repository contents.",
  },
  {
    label: "Browse representative operational records",
    href: `${compassRepository}/tree/${compassRevision}/records`,
    scope: "Sample records for functions including finance, HR, and operations.",
  },
  {
    label: "Read the repository validator source",
    href: `${compassRepository}/blob/${compassRevision}/tools/validate.py`,
    scope: "Tooling for checking the reference repository’s own documents and registries.",
  },
];

const professionalArtifacts = [
  {
    title: "WhatsUp Gold demonstration",
    source: "Tech Field Day · May 6, 2022",
    description:
      "At Networking Field Day 28, Mark demonstrated WhatsUp Gold features including integrated log management and the Flowmon integration.",
    links: [
      {
        label: "View the Networking Field Day session",
        href: "https://techfieldday.com/appearance/progress-presents-at-networking-field-day-28/",
      },
      {
        label: "Watch Mark’s WhatsUp Gold demonstration",
        href: "https://www.youtube.com/watch?v=hHr0ZwxMRZE",
      },
    ],
  },
  {
    title: "WhatsUp Gold Basics with Mark Singh",
    source: "Progress WhatsUp Gold · On-demand webinar",
    description:
      "Progress lists Mark as Senior Solutions Engineer for this customer education session on discovery, mapping, monitoring, and alerting. The listing is public. Playback requires a form.",
    links: [
      {
        label: "View the WhatsUp Gold Basics webinar listing",
        href: "https://www.whatsupgold.com/resources/webinars/whatsup-gold-basics",
      },
    ],
  },
  {
    title: "Configuring a device to monitor VoIP SLA",
    source: "Progress WhatsUp Gold · March 23, 2022",
    description:
      "Mark’s bylined article walks readers through configuring VoIP monitoring and viewing the results in WhatsUp Gold.",
    links: [
      {
        label: "Read Mark’s VoIP SLA configuration article",
        href: "https://www.whatsupgold.com/blog/whatsup-gold-lesson-configure-device-monitor-voip-sla",
      },
    ],
  },
];

const cardClass =
  "rounded-2xl border border-slate-700/70 bg-slate-900/80 p-6 shadow-xl shadow-black/20";
const sectionTitleClass = "text-3xl font-bold tracking-tight text-white";
const linkClass =
  "font-semibold text-cyan-300 underline decoration-cyan-500/50 underline-offset-4 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300";

function ArtifactLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className={linkClass}>
      {label}
    </a>
  );
}

function ArtifactList({
  artifacts,
}: {
  artifacts: { href: string; label: string; scope: string }[];
}) {
  return (
    <ul className="mt-6 grid gap-5 border-t border-slate-700/70 pt-6 text-sm leading-6 sm:grid-cols-2">
      {artifacts.map(({ href, label, scope }) => (
        <li key={href}>
          <ArtifactLink href={href} label={label} />
          <p className="mt-1 text-slate-300">{scope}</p>
        </li>
      ))}
    </ul>
  );
}

export default function EvidencePage() {
  return (
    <>
      <SiteNav />
      <main className="min-h-screen bg-[#020617] px-6 py-32 text-slate-100">
        <header className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Evidence Library
          </p>
          <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl">
            Technology in <span className="text-cyan-300">Action</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-slate-300">
            {description}
          </p>
        </header>

        <div className="mx-auto mt-12 max-w-6xl space-y-14">
          <section className="rounded-2xl border border-cyan-500/40 bg-cyan-950/20 p-6 sm:p-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
              SALARA · Platform Architecture
            </p>
            <h2 className={sectionTitleClass}>
              Compile Once. Reuse with Confidence.
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-300">
              SALARA is an Organizational Intelligence Runtime designed to
              compile organizational knowledge into governed, reusable
              intelligence.
            </p>
            <ArtifactList artifacts={salaraArtifacts} />
          </section>

          <section className="rounded-2xl border border-cyan-500/30 bg-slate-900/80 p-6 sm:p-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Enterprise Modeling &amp; Testbed Engineering
            </p>
            <h2 className={sectionTitleClass}>Compass One</h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-300">
              Compass One is a fictional industrial technology enterprise. Its
              public repository models how departments own, maintain, and use
              organizational documents and operational records.
            </p>
            <h3 className="mt-6 font-semibold text-white">
              December 15, 2026 repository snapshot
            </h3>
            <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { value: "≈850", label: "Modeled employees", approximate: true },
                { value: "154", label: "Tracked repository files" },
                { value: "8", label: "Document-owning departments" },
                { value: "7", label: "Document and operational content formats" },
              ].map(({ value, label, approximate }) => (
                <div
                  key={label}
                  className="flex flex-col-reverse justify-end gap-2 rounded-xl border border-slate-700/70 bg-slate-950/60 p-3"
                >
                  <dt className="text-sm leading-5 text-slate-300">{label}</dt>
                  <dd className="text-3xl font-bold tabular-nums text-cyan-300 sm:text-4xl">
                    {approximate ? (
                      <>
                        <span className="sr-only">Approximately 850</span>
                        <span aria-hidden="true">{value}</span>
                      </>
                    ) : value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm leading-6">
              <ArtifactLink
                href={`${compassRepository}/tree/${compassRevision}`}
                label="Inspect the pinned Compass One repository snapshot"
              />
            </p>
            <ArtifactList artifacts={compassArtifacts} />
          </section>

          <section>
            <h2 className={sectionTitleClass}>Application &amp; Web Engineering</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <article className={cardClass}>
                <h3 className="text-xl font-bold text-white">MarkASingh.com</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  A deployed professional website with public source code for
                  its pages, navigation, and metadata.
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-6">
                  <li><ArtifactLink href="https://www.markasingh.com/" label="Visit MarkASingh.com" /></li>
                  <li><ArtifactLink href="https://github.com/masingh882/markasingh-portfolio" label="Inspect the portfolio source repository" /></li>
                </ul>
              </article>
              <article className={cardClass}>
                <h3 className="text-xl font-bold text-white">GetSALARA.com</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  The deployed research website that brings together the
                  Handbook, Research Library, and interactive Proof Space.
                </p>
                <p className="mt-4 text-sm leading-6">
                  <ArtifactLink href="https://www.getsalara.com/" label="Visit the SALARA research website" />
                </p>
              </article>
            </div>
          </section>

          <section>
            <h2 className={sectionTitleClass}>AI-Enabled Business Operations</h2>
            <article className={`mt-6 ${cardClass}`}>
              <h3 className="text-xl font-bold text-white">Gallivanting Travel</h3>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
                The public guided intake collects traveler preferences and
                presents them for review before a trip request for an advisor.
              </p>
              <p className="mt-4 text-sm leading-6">
                <ArtifactLink
                  href="https://www.gallivantingtravel.com/start-your-journey"
                  label="Explore Gallivanting Travel’s guided intake"
                />
              </p>
            </article>
          </section>

          <section>
            <h2 className={sectionTitleClass}>
              Enterprise Technology &amp; Customer Enablement
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {professionalArtifacts.map(({ title, source, description, links }) => (
                <article key={title} className={`flex flex-col ${cardClass}`}>
                  <p className="text-sm font-semibold text-cyan-300">{source}</p>
                  <h3 className="mt-2 text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
                  <ul className="mt-auto space-y-2 pt-5 text-sm leading-6">
                    {links.map(({ href, label }) => (
                      <li key={href}><ArtifactLink href={href} label={label} /></li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <nav aria-label="Related pages" className="border-t border-slate-800 pt-8">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm leading-6">
              <li><Link href="/experience" className={linkClass}>Explore the Practice page</Link></li>
              <li><Link href="/experience/professional-journey" className={linkClass}>Explore my Professional Journey</Link></li>
            </ul>
          </nav>
        </div>
      </main>
    </>
  );
}
