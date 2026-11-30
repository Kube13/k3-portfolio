"use client";

import Link from "next/link";
import UatExample from "./UatExample";
import WispMotionPreview from "./WispMotionPreview";
import WebsitePreview, { type WebsitePreviewSlug } from "./WebsitePreview";
import { portfolioCopy } from "./portfolio-copy";
import { usePortfolioLanguage } from "./usePortfolioLanguage";
import { HeroGarden, SakuraBranch, SectionOrnament } from "./decorative/SakuraGeometry";
import SiteNav from "./SiteNav";
import { DEBUG_BLOSSOM, HERO_GLITCH_LOOP_MS, HERO_GLITCH_SLOT_MS, useHeroGlitch } from "./useHeroGlitch";
import { GlitchText } from "./GlitchSystem";

const websiteSlugs: WebsitePreviewSlug[] = ["cafe", "restaurant", "law-firm"];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "K3",
  url: "https://k3labs.me/",
  jobTitle: "Data Analyst & Automation Engineer",
  sameAs: [
    "https://www.linkedin.com/in/kaung-khant-kyaw-658a4a203/",
    "https://github.com/Kube13",
  ],
  knowsAbout: ["Data analysis", "Product analytics", "Business analysis", "Python automation", "Applied AI"],
};

function DataWorkflowPreview({ language }: { language: "en" | "my" }) {
  const steps = language === "my"
    ? ["Schema စစ်ဆေးမှု", "Missing value စစ်ဆေးမှု", "Duplicate စစ်ဆေးမှု", "ပြင်ဆင်ထားသော dataset"]
    : ["Schema review", "Missing-value review", "Duplicate review", "Prepared dataset"];

  return <div className="project-system-preview data-preview" aria-hidden="true">
    <div className="system-preview-head"><span>PERSONAL INTELLIGENCE LAB</span><span>WORKFLOW PREVIEW</span></div>
    <div className="data-preview-body">
      <div className="data-preview-table"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
      <ol>{steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><b>{step}</b><i>✓</i></li>)}</ol>
    </div>
  </div>;
}

export default function Home() {
  const { language, chooseLanguage } = usePortfolioLanguage();
  const glitch = useHeroGlitch();
  const t = portfolioCopy[language];
  const lab = t.work.projects[0];
  const burmese = language === "my";
  const websiteExamples = t.demos.items.slice(0, 3);
  const navigationLinks = [
    { href: "#work", label: t.nav.work },
    { href: "#capabilities", label: t.capabilities.label },
    { href: "/websites", label: t.nav.websites },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return <main
    className={language === "my" ? "lang-my" : "lang-en"}
    data-glitch-stage={glitch.stage}
    data-glitch-phase={glitch.phase}
    data-glitch-active={glitch.phase === "stable" ? "false" : "true"}
    data-blossom-variant={glitch.blossomVariant}
    data-blossom-debug={DEBUG_BLOSSOM ? "true" : "false"}
    data-glitch-motion={glitch.reducedMotion ? "reduced" : "full"}
    data-glitch-loop={HERO_GLITCH_LOOP_MS}
    data-glitch-slot={HERO_GLITCH_SLOT_MS}
  >
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

    <SiteNav
      language={language}
      chooseLanguage={chooseLanguage}
      links={navigationLinks}
      languageLabel={language === "my" ? "ဘာသာစကား ရွေးချယ်ရန်" : "Choose language"}
      navigationLabel={language === "my" ? "အဓိက လမ်းညွှန်" : "Primary navigation"}
      brandHref="#top"
      availabilityLabel={t.nav.available}
    />

    <header className="hero hero-focused shell" id="top">
      <div className="eyebrow"><span>{t.hero.eyebrow}</span></div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-role">{t.hero.kicker}</p>
          <h1 className="hero-statement">{t.hero.titleLead}<em>{t.hero.titleAccent}</em></h1>
          <p className="hero-intro">{t.hero.body}</p>
          <div className="actions"><Link className="button primary hero-primary-cta" href="#work" aria-label={t.hero.workCta}><span aria-hidden="true" className="hero-cta-label" data-text={t.hero.workCta}>{t.hero.workCta}</span><span className="hero-cta-arrow" aria-hidden="true">↘</span></Link><a className="hero-secondary-cta" href="/k3-cv.html" target="_blank" rel="noreferrer">{t.hero.cvCta} <span>↗</span></a></div>
        </div>
        <HeroGarden />
      </div>
      <div className="hero-projects">
        <Link href="/case-studies/offline-uat-qa"><strong>Offline UAT QA</strong><span>{burmese ? "API request များကို offline စစ်ဆေးခြင်း" : "Offline API request validation"}</span></Link>
        <Link href="/case-studies/wisp"><strong>Wisp</strong><span>{burmese ? "နှစ်ဘာသာသုံး product နှင့် funnel analysis" : "Bilingual product and funnel analysis"}</span></Link>
      </div>
    </header>

    <section className="section shell selected-work" id="work">
      <div className="section-head"><div><span className="index">{t.work.label}</span><h2>{t.work.title}</h2></div><p>{t.work.intro}</p></div>
      <div className="selected-project-grid">
        <article className="selected-project">
          <div className="selected-project-visual"><UatExample language={language} /></div>
          <div className="selected-project-copy">
            <div className="project-meta"><small>{burmese ? "လုပ်ငန်းသုံး QA ကိရိယာ" : "OPERATIONS TOOL · UAT"}</small></div>
            <h3>Offline UAT QA</h3>
            <p className="project-role">{burmese ? "Business analysis · စစ်ဆေးမှု စည်းမျဉ်းများ" : "Business analysis · Validation rules · Tool development"}</p>
            <p>{burmese ? "API request တွေကို offline စစ်ဆေးပြီး ပြင်ဆင်ရမယ့် field နဲ့ အကြောင်းရင်းကို ပြပေးတဲ့ ကိရိယာပါ။" : "I built an offline validator that points support staff to the field, rule, and correction when a UAT request fails."}</p>
            <Link className="card-link" href="/case-studies/offline-uat-qa" aria-label={`${t.work.caseStudy} · Offline UAT QA`}>{t.work.caseStudy} <span aria-hidden="true">→</span></Link>
          </div>
        </article>
        <article className="selected-project">
          <div className="selected-project-visual wisp-project-visual"><WispMotionPreview language={language} /></div>
          <div className="selected-project-copy">
            <div className="project-meta"><small>{t.work.flagship}</small></div>
            <h3><GlitchText type="signal" duration={220}>Wisp</GlitchText></h3>
            <p className="project-role">{t.work.wispRole}</p>
            <p>{t.work.wispLede} {t.work.wispBody}</p>
            <div className="metric-context">{t.work.metricContext}</div>
            <div className="metrics"><div><strong>101</strong><small>{t.work.metrics[0]}</small></div><div><strong>70</strong><small>{t.work.metrics[1]}</small></div><div><strong>69.3%</strong><small>{t.work.metrics[2]}</small></div></div>
            <div className="feature-links"><Link className="card-link" href="/case-studies/wisp" aria-label={`${t.work.caseStudy} · Wisp`}>{t.work.caseStudy} <span aria-hidden="true">→</span></Link><a className="text-link" href="https://wispguide.com/" target="_blank" rel="noreferrer">{t.work.liveProduct} <span aria-hidden="true">↗</span></a></div>
          </div>
        </article>
        <article className="selected-project">
          <div className="selected-project-visual"><DataWorkflowPreview language={language} /></div>
          <div className="selected-project-copy">
            <div className="project-meta"><small>{lab.type}</small></div>
            <h3>{lab.name}</h3><p className="project-role">{lab.role}</p><p>{lab.line}</p>
            <div className="tool-row">{lab.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
            <Link className="card-link" href="/case-studies/personal-intelligence-lab" aria-label={`${t.work.caseStudy} · ${lab.name}`}>{t.work.caseStudy} <span aria-hidden="true">→</span></Link>
          </div>
        </article>
      </div>
    </section>
    <SectionOrnament />

    <section className="section capabilities" id="capabilities"><div className="shell"><div className="section-head"><div><span className="index">{t.capabilities.label}</span><h2>{t.capabilities.title}</h2></div><p>{t.capabilities.intro}</p></div><div className="capability-thread" aria-hidden="true"><span /><i /><i /></div><div className="cap-grid">{t.capabilities.items.map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></div></section>

    <section className="section shell website-work" id="websites">
      <div className="section-head"><div><span className="index">{t.demos.label}</span><h2>{t.demos.title}</h2></div><div className="section-side"><p>{t.demos.intro}</p><Link className="section-route-link" href="/websites">{t.demos.allExamples} <span>→</span></Link></div></div>
      <div className="homepage-demo-grid homepage-demo-teaser">{websiteExamples.map((demo, index) => <Link className="homepage-demo-card" href={`/demos/${websiteSlugs[index]}`} key={demo.slug}>
        <WebsitePreview slug={websiteSlugs[index]} />
        <div><span>{t.demos.demoLabel} · {demo.type}</span><h3>{demo.name}</h3></div>
      </Link>)}</div>
      <div className="website-teaser-actions"><Link className="button primary" href="/websites">{t.freelance.examplesCta} <span>→</span></Link><Link className="button ghost" href="/services">{t.freelance.servicesCta} <span>↗</span></Link></div>
    </section>

    <section className="section shell about-section about-brief" id="about">
      <div><span className="index">{t.about.label}</span><h2>{t.about.title}</h2></div>
      <div className="about-copy">{t.about.paragraphs.slice(0, 2).map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
    </section>

    <section className="contact dual-contact" id="contact"><div className="shell">
      <article><span className="index">{t.contact.candidateLabel}</span><h2>{t.contact.candidateTitle}</h2><p>{t.contact.body}</p><div className="contact-actions"><a className="button light" href="/k3-cv.html" target="_blank" rel="noreferrer">{t.contact.cv} <span>↗</span></a><a className="contact-link" href="https://www.linkedin.com/in/kaung-khant-kyaw-658a4a203/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a></div></article>
      <article><span className="index">{t.contact.clientLabel}</span><h2>{t.contact.clientTitle}</h2><p>{t.contact.clientBody}</p><div className="contact-actions"><a className="button light" href="mailto:kgkhant456@gmail.com?subject=Website%20or%20automation%20project">{t.contact.discussProject} <span>↗</span></a><Link className="contact-link" href="/services">{t.contact.viewServices} <span>→</span></Link></div></article>
    </div></section>

    <footer className="footer shell"><SakuraBranch className="footer-branch" /><Link className="brand" href="#top"><span>K3LABS</span><i /></Link><p>{t.contact.footerRole}</p><div><a href="https://www.linkedin.com/in/kaung-khant-kyaw-658a4a203/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/Kube13" target="_blank" rel="noreferrer">GitHub</a><a href="mailto:kgkhant456@gmail.com">Email</a></div><small>© 2026 K3Labs · Yangon, Myanmar.</small></footer>
  </main>;
}
