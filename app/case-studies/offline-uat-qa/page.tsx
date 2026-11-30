import Link from "next/link";
import type { Metadata } from "next";
import UatExample from "../../UatExample";

export const metadata: Metadata = {
  title: "Offline UAT QA Case Study | K3Labs",
  description: "How K3 built an offline validator to help support staff review API requests during UAT.",
  alternates: { canonical: "/case-studies/offline-uat-qa/" },
};

export default function OfflineUatQaCaseStudy() {
  return <main className="case">
    <nav className="case-nav shell" aria-label="Case study navigation">
      <Link className="brand" href="/"><span>K3LABS</span><i /></Link>
      <Link href="/#work">← All selected work</Link>
    </nav>
    <header className="case-hero case-hero-compact shell">
      <span>OPERATIONS TOOL · UAT</span>
      <h1>Offline UAT QA</h1>
      <p>A local tool that helps support staff find and correct common API request errors before a UAT retry.</p>
      <div><b>ROLE</b> Business analysis, validation rules, and implementation</div>
    </header>
    <section className="case-visual"><div className="shell">
      <div className="case-visual-head">
        <div><h2>From an error to a field you can fix</h2></div>
        <p>This example recreates a field-name error with synthetic data.</p>
      </div>
      <UatExample />
    </div></section>
    <section className="case-section shell" aria-label="Project decisions and evidence">
      <div className="case-story">
        <article><h2>The problem</h2><p>Support staff need to identify missing or misspelled fields and decide what to do next, even when they cannot reach the gateway.</p></article>
        <article><h2>My contribution</h2><p>I translated recurring UAT findings into local JSON Schema and rule-based checks, then built an interface for reviewing suggested corrections.</p></article>
        <article><h2>What the validator checks</h2><p>It flags key and casing errors, blank fields, and enquiry/confirm pairs when the pasted records contain identifiers that can be matched.</p></article>
        <article><h2>What the output tells support</h2><p>The output identifies issues in the supplied request or logs and suggests a correction. Confirming gateway behavior still requires a UAT run.</p></article>
      </div>
    </section>
  </main>;
}
