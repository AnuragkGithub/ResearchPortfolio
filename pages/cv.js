import Head from "next/head";
import Link from "next/link";
import AcademicLayout from "../components/AcademicLayout";

const education = [
  {
    degree: "Master of Engineering in Computer Science",
    institution: "Thapar Institute of Engineering and Technology, Patiala",
    period: "Aug 2024 – Aug 2026",
    result: "CGPA 8.73 / 10",
  },
  {
    degree: "B.Tech Information Technology — Honors (Cyber Security)",
    institution: "CHRIST (Deemed to be University), Bangalore",
    period: "Jun 2019 – Jun 2023",
    result: "CGPA 8.94 / 10 · Rank Holder, 2023 Batch",
  },
];

const experience = [
  {
    role: "Software Engineer",
    organization: "STMicroelectronics",
    period: "Jul 2025 – Jun 2026",
    location: "Greater Noida, India",
    summary: "Enterprise applications, automation testing, REST integrations, and ServiceNow SPM workspace configuration.",
  },
  {
    role: "Cyber Security Developer and Researcher",
    organization: "Tata Elxsi",
    period: "Aug 2022 – Nov 2022",
    location: "Bengaluru, India",
    summary: "Security research and fuzzing framework development for identifying malicious code and vulnerabilities.",
  },
  {
    role: "Software Developer",
    organization: "Infelearn",
    period: "May 2021 – Jun 2021",
    location: "Bengaluru, India",
    summary: "Web chatbot and donation portal development, with attention to dependable user workflows.",
  },
];

const projects = [
  ["AgentOps-AI", "AI-assisted operations workflows and monitoring."],
  ["ESG-Data-Ingestion", "Data ingestion and validation for ESG reporting."],
  ["Scalable-Data-Processing-API", "API for data processing, integration, and delivery."],
  ["Data-AI-Assistant", "Conversational assistant for data and analytics workflows."],
];

export default function CV({ mode, setMode }) {
  return (
    <>
      <Head>
        <title>Academic CV | Anurag Karmakar</title>
        <meta name="description" content="Academic and engineering curriculum vitae for Anurag Karmakar." />
      </Head>
      <AcademicLayout mode={mode} setMode={setMode}>
        <main className="cvPage">
          <div className="cvSheet">
            <header className="cvHeader">
              <div>
                <p className="cvEyebrow"><span aria-hidden="true">◈</span> ACADEMIC CV / RESUME</p>
                <h1>Anurag Karmakar</h1>
                <p className="cvRole">Software Engineer · Applied Researcher</p>
              </div>
              <button className="cvPrintButton" type="button" onClick={() => window.print()}>
                <span aria-hidden="true">⇩</span> Print / Save PDF
              </button>
            </header>

            <div className="cvContact" aria-label="Contact and profiles">
              <a href="mailto:anuragkar2503@gmail.com"><span aria-hidden="true">✉</span> anuragkar2503@gmail.com</a>
              <a href="tel:+918073497325"><span aria-hidden="true">⌕</span> +91 80734 97325</a>
              <a href="https://www.linkedin.com/in/anurag-karmakar-a23b8918a/" target="_blank" rel="noreferrer"><span aria-hidden="true">↗</span> LinkedIn</a>
              <a href="https://github.com/AnuragkGithub" target="_blank" rel="noreferrer"><span aria-hidden="true">⌘</span> GitHub</a>
              <a href="https://scholar.google.com/citations?user=XKO3qUEAAAAJ&hl=en" target="_blank" rel="noreferrer"><span aria-hidden="true">◎</span> Google Scholar</a>
            </div>

            <section className="cvSection cvSummary">
              <h2><span>01</span> Profile</h2>
              <p>Computer science graduate working across applied AI, data engineering, and cybersecurity research. Connects research questions with practical software through prototyping, testing, and engineering.</p>
            </section>

            <section className="cvSection cvTwoColumn">
              <div>
                <h2><span>02</span> Research interests</h2>
                <ul>
                  <li>Applied artificial intelligence and machine learning</li>
                  <li>Cybersecurity and software assurance</li>
                  <li>Data engineering and analytics systems</li>
                  <li>Computer vision and research prototyping</li>
                </ul>
              </div>
              <div>
                <h2><span>03</span> Technical areas</h2>
                <ul>
                  <li>Next.js, React, Node.js, FastAPI, and Django REST</li>
                  <li>PostgreSQL and MongoDB</li>
                  <li>Machine learning, computer vision, and AI integrations</li>
                  <li>TypeScript, Vue.js, Java, and Spring Boot</li>
                </ul>
              </div>
            </section>

            <section className="cvSection">
              <h2><span>04</span> Education</h2>
              <div className="cvEntries">
                {education.map((item) => (
                  <article className="cvEntry" key={item.degree}>
                    <div className="cvEntryHeading"><h3>{item.degree}</h3><span>{item.period}</span></div>
                    <p>{item.institution}</p>
                    <small>{item.result}</small>
                  </article>
                ))}
              </div>
            </section>

            <section className="cvSection">
              <h2><span>05</span> Experience</h2>
              <div className="cvEntries">
                {experience.map((item) => (
                  <article className="cvEntry" key={item.organization}>
                    <div className="cvEntryHeading"><h3>{item.role}</h3><span>{item.period}</span></div>
                    <p>{item.organization} · {item.location}</p>
                    <small>{item.summary}</small>
                  </article>
                ))}
              </div>
            </section>

            <section className="cvSection cvTwoColumn">
              <div>
                <h2><span>06</span> Teaching &amp; service</h2>
                <ul>
                  <li>Data Structures and Algorithms</li>
                  <li>Introduction to Python Programming</li>
                  <li>Software Engineering</li>
                  <li>Academic coordination, project guidance, and technical mentoring</li>
                </ul>
              </div>
              <div>
                <h2><span>07</span> Research &amp; projects</h2>
                <ul>
                  {projects.map(([name, description]) => <li key={name}><strong>{name}</strong> — {description}</li>)}
                </ul>
              </div>
            </section>

            <footer className="cvFooter">
              <Link href="/">← Return to portfolio</Link>
              <span>RESEARCH / ENGINEERING / TEACHING</span>
            </footer>
          </div>
        </main>
      </AcademicLayout>
      <style jsx>{`
        .cvPage { min-height: 100vh; padding: 120px 24px 64px; color: var(--text); }
        .cvSheet { width: min(1120px, 100%); margin: 0 auto; }
        .cvHeader { display: flex; align-items: flex-end; justify-content: space-between; gap: 28px; padding: 38px 0 32px; border-bottom: 2px solid var(--accent); }
        .cvEyebrow { margin: 0 0 16px; color: var(--accent); font-size: 11px; font-weight: 800; letter-spacing: 1.4px; }
        .cvEyebrow span { margin-right: 7px; }
        .cvHeader h1 { margin: 0; font-family: 'Literata', Georgia, serif; font-size: 56px; font-weight: 500; line-height: 1.1; }
        .cvRole { margin: 10px 0 0; color: var(--text-muted); font-size: 15px; }
        .cvPrintButton { display: inline-flex; min-height: 44px; align-items: center; gap: 9px; padding: 0 14px; border: 1px solid var(--accent); border-radius: 4px; background: var(--accent); color: var(--accent-contrast, var(--bg)); cursor: pointer; font-size: 12px; font-weight: 700; }
        .cvContact { display: flex; flex-wrap: wrap; gap: 12px 24px; padding: 18px 0; border-bottom: 1px solid var(--border); }
        .cvContact a { color: var(--text-muted); font-size: 12px; }
        .cvContact a span { margin-right: 6px; color: var(--accent); }
        .cvSection { padding: 26px 0; border-bottom: 1px solid var(--border); }
        .cvSection h2 { display: flex; align-items: baseline; gap: 12px; margin: 0 0 18px; font-family: 'Literata', Georgia, serif; font-size: 23px; font-weight: 500; }
        .cvSection h2 span { color: var(--accent); font-family: 'DM Sans', sans-serif; font-size: 10px; font-weight: 800; }
        .cvSummary p { max-width: 860px; margin: 0; color: var(--text-muted); font-size: 14px; line-height: 1.8; }
        .cvEntries { display: grid; gap: 20px; }
        .cvEntry { padding-left: 18px; border-left: 2px solid var(--border-strong); }
        .cvEntryHeading { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 18px; }
        .cvEntry h3 { margin: 0; font-size: 15px; line-height: 1.5; }
        .cvEntryHeading > span { color: var(--accent); font-size: 11px; font-weight: 700; }
        .cvEntry p { margin: 4px 0 6px; color: var(--text-muted); font-size: 12px; }
        .cvEntry small { display: block; max-width: 870px; color: var(--text-muted); font-size: 12px; line-height: 1.7; }
        .cvTwoColumn { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 44px; }
        .cvTwoColumn ul { display: grid; gap: 9px; margin: 0; padding-left: 18px; color: var(--text-muted); font-size: 12px; line-height: 1.65; }
        .cvTwoColumn li::marker { color: var(--accent); }
        .cvTwoColumn strong { color: var(--text); }
        .cvFooter { display: flex; justify-content: space-between; gap: 16px; padding-top: 22px; color: var(--text-muted); font-size: 10px; font-weight: 700; letter-spacing: 1px; }
        .cvFooter a { color: var(--accent); }
        @media (max-width: 700px) {
          .cvPage { padding: 105px 18px 40px; }
          .cvHeader { align-items: flex-start; flex-direction: column; }
          .cvHeader h1 { font-size: 42px; }
          .cvTwoColumn { grid-template-columns: 1fr; gap: 26px; }
          .cvFooter { align-items: flex-start; flex-direction: column; }
        }
        @media print {
          .cvPage { padding: 0; color: #17211d; }
          .cvHeader h1, .cvEntry h3, .cvTwoColumn strong, .cvSection h2 { color: #17211d; }
          .cvPrintButton, .cvFooter a { display: none; }
          .cvContact a, .cvSummary p, .cvEntry p, .cvEntry small, .cvTwoColumn ul, .cvFooter { color: #33423a; }
          .cvSection { break-inside: avoid; }
        }
      `}</style>
      <style jsx global>{`
        @media print {
          body { background: white !important; color: #17211d !important; }
          .sharedNavbar, .customCursor { display: none !important; }
        }
      `}</style>
    </>
  );
}
