import Image from "next/image";
import Link from "next/link";

const lanes = [
  {
    title: "Research",
    text: "Reading, testing, and writing notes about technology, privacy, networks, and internet infrastructure.",
  },
  {
    title: "Homelab",
    text: "Running services at home, trying network setups, watching logs, and learning by dealing with real problems.",
  },
  {
    title: "Programming",
    text: "Web projects, scripts, automation, and small tools for things I actually want to use or understand better.",
  },
];

const stats = [
  ["Base", "Hamburg"],
  ["Roots", "Arizona"],
  ["Focus", "research / homelab"],
  ["Mode", "schizo journalist"],
];

const principles = [
  "No fingerprinting",
  "No trackers",
  "No logs",
  "Nothing stored",
];

export default function Home() {
  return (
    <main>
      <section className="shell" aria-labelledby="intro-title">
        <header className="nav" aria-label="Site navigation">
          <Link className="brand" href="/" aria-label="Zach Schneider home">
            <Image src="/mark.svg" alt="" width={34} height={34} priority />
            <span>Zach Schneider</span>
          </Link>
          <nav>
            <a href="#work">Work</a>
            <a href="#privacy">Privacy</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <div className="hero">
          <div className="intro">
            <p className="kicker">Research / Homelab / Programming</p>
            <h1 id="intro-title">
              I learn by taking systems apart and running my own.
            </h1>
            <p className="lede">
              I am Zach Schneider, originally from Arizona and now based in
              Hamburg. I spend my time researching technology, self-hosting
              services, programming, and using my homelab to understand how
              infrastructure actually behaves.
            </p>
            <div className="actions" aria-label="Primary actions">
              <a className="button primary" href="#contact">
                Contact
              </a>
              <a className="button secondary" href="#work">
                What I do
              </a>
            </div>
          </div>

          <aside className="terminal" aria-label="Profile status">
            <div className="terminalBar">
              <span />
              <span />
              <span />
              <small>zschneider.de</small>
            </div>
            <div className="terminalBody">
              <p>
                <span>$</span> whoami
              </p>
              <strong>Zach Schneider</strong>
              <p>
                <span>$</span> areas
              </p>
              <code>research homelab self-hosting programming privacy</code>
            </div>
            <dl className="stats">
              {stats.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="work" id="work" aria-labelledby="work-title">
        <div className="sectionHead">
          <p className="sectionLabel">Work</p>
          <h2 id="work-title">Stuff I spend time on.</h2>
        </div>
        <div className="laneGrid">
          {lanes.map((lane) => (
            <article className="lane" key={lane.title}>
              <span aria-hidden="true" />
              <h3>{lane.title}</h3>
              <p>{lane.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="privacy" id="privacy" aria-labelledby="privacy-title">
        <div className="sectionHead">
          <p className="sectionLabel">Privacy</p>
          <h2 id="privacy-title">
            That is all you need to know. If you tell the world everything, is
            it really private?
          </h2>
        </div>
        <div className="principles" aria-label="Privacy principles">
          {principles.map((principle) => (
            <span key={principle}>{principle}</span>
          ))}
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div>
          <p className="sectionLabel">Contact</p>
          <h2 id="contact-title">Contact</h2>
        </div>
        <p>
          Send research notes, technical questions, project ideas, or anything
          else that makes sense. If it is sensitive, keep it short and do not
          include extra personal details.
        </p>
        <a className="button primary" href="mailto:me@zschneider.de">
          me@zschneider.de
        </a>
      </section>
    </main>
  );
}
