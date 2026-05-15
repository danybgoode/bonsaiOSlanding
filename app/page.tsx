const calUrl = process.env.NEXT_PUBLIC_CAL_URL ?? "https://cal.com";
const atlasInstallUrl = "#";
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@example.com";
const linkedInUrl =
  process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://www.linkedin.com";

const pains = [
  {
    title: "Too many metrics, no direction.",
    body: "Every team tracks something different. Nobody agrees on what winning looks like. Roadmap decisions become political.",
  },
  {
    title: "Building but nothing's moving.",
    body: "Features ship. Adoption doesn't follow. You can't tell if it's the product, the market, or the prioritization.",
  },
  {
    title: "Engineers are a cost line, not a growth lever.",
    body: "The exec team sees R&D spend with no revenue line next to it. You feel it every budget cycle.",
  },
];

const workshops = [
  {
    title: "North Star Workshop",
    body: "One session. Your team leaves with one metric, four inputs that drive it, and a prioritized list of what to build next. No more guessing. No more politics.",
  },
  {
    title: "PMF Narrative",
    body: "Is your product solving the right problem for the right person? We dissect your market position across six dimensions and surface the gaps before they become expensive mistakes.",
  },
  {
    title: "Deliberate Risk Validation",
    body: "What are you most likely wrong about? We identify the highest-risk assumption in your strategy and design the cheapest possible test to validate it before you build.",
  },
];

const atlasSteps = [
  "Click Install Atlas OS",
  "Claude opens with the OS ready",
  "Type: Run the North Star workshop with me",
  "That's it.",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[var(--color-page)] text-[var(--color-ink)]">
      <Hero />

      <section className="section-shell section-tight">
        <div className="section-heading">
          <p className="eyebrow">The Pain</p>
        </div>
        <div className="grid gap-3 md:grid-cols-3 md:gap-4">
          {pains.map((pain) => (
            <article className="glass-panel quote-panel copy-card" key={pain.title}>
              <h3>{pain.title}</h3>
              <p>{pain.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <div className="section-heading wide">
          <h2>The Methodology</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {workshops.map((workshop) => (
            <article className="glass-panel service-panel" key={workshop.title}>
              <h3>{workshop.title}</h3>
              <p>{workshop.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <div className="atlas-band" id="atlas-os">
          <div className="atlas-copy">
            <p className="eyebrow">Installed Operating System</p>
            <h2>The Atlas OS</h2>
            <p>
              Every workshop produces outputs that live somewhere and die there.
              Not here. The Atlas OS is your Notion workspace, your GSheets
              financial templates, your scrum and kanban boards — all
              pre-configured with our methodology baked in. Your North Star
              lives there. Your backlog is tested against it. Your reports run
              from it.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell section-tight" id="atlas-cta">
        <div className="cta-grid">
          <article className="glass-panel action-panel">
            <h2>Run it with Claude</h2>
            <p>
              Install the Atlas OS in Claude in one click. Get the full
              methodology as a native Claude experience.
            </p>
            <ol className="step-list">
              {atlasSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <a className="glass-button glass-button-primary" href={atlasInstallUrl}>
              Install Atlas OS
            </a>
          </article>

          <article className="glass-panel action-panel action-panel-dark">
            <h2>Run it with us</h2>
            <p>
              We facilitate live, bring your industry benchmarks, and stay until
              it clicks. For teams who want a human in the room.
            </p>
            <a className="glass-button" href={calUrl}>
              Book a session
            </a>
          </article>
        </div>
      </section>

      <footer className="footer-shell">
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        <a href={linkedInUrl}>LinkedIn</a>
        <a href={calUrl}>cal.com</a>
      </footer>
    </main>
  );
}

function Hero() {
  return (
    <section className="hero-shell">
      <div className="hero-visual" aria-hidden="true">
        <div className="liquid-field" />
      </div>

      <div className="hero-content hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Atlas OS</p>
          <h1>Turn your product team from cost center to revenue engine.</h1>
          <p className="hero-subhead">
            Run our methodology and walk away knowing exactly what your product
            should optimize for, what to build next, and why — with your whole
            team aligned.
          </p>
          <div className="hero-actions">
            <a className="glass-button glass-button-primary" href={atlasInstallUrl}>
              Install Atlas OS in Claude
            </a>
            <a className="glass-button" href={calUrl}>
              Run it with me
            </a>
          </div>
        </div>

        <aside className="hero-quote-card">
          <blockquote>
            Your product is playing a Productivity game. Your North Star is
            Weekly Active Users. It moves when you improve breadth, depth, and
            frequency. That means your next three builds should focus on
            activation, retention, and channel expansion.
          </blockquote>
          <p>
            This is what clarity looks like. This is what we produce.
          </p>
        </aside>
      </div>
    </section>
  );
}
