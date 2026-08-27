import type { Metadata } from "next";
import { notFound } from "next/navigation";
import en from "@/data/en.json";
import ja from "@/data/ja.json";
import zhHant from "@/data/zh-hant.json";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProfileSection } from "@/components/sections/profile-section";
import { QualificationsSection } from "@/components/sections/qualifications-section";
import { WorksSection } from "@/components/sections/works-section";

const dictionaries = { ja, "zh-hant": zhHant, en } as const;
type Locale = keyof typeof dictionaries;

export function generateStaticParams() {
  return Object.keys(dictionaries).map((locale) => ({ locale }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!(locale in dictionaries)) return {};
  const data = dictionaries[locale as Locale];
  return { title: `Chiu Kwok Ho | ${data.hero.eyebrow}`, description: data.hero.description };
}

export default async function Portfolio({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!(locale in dictionaries)) notFound();
  const data = dictionaries[locale as Locale];
  const labels = { ja: "JP", "zh-hant": "繁", en: "EN" };
  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#top">
            Chiu<span>.</span>Kwok Ho
          </a>
          <nav className="nav" aria-label="Primary navigation">
            <a href="#profile">{data.nav.profile}</a>
            <a href="#qualifications">{data.nav.qualifications}</a>
            <a href="#works">{data.nav.works}</a>
            <a href="#contact">{data.nav.contact}</a>
          </nav>
          <div className="header-actions">
            <div className="destination-links" aria-label="Additional destinations">
              <button type="button" disabled>BLOG</button>
              <button type="button" disabled>SANDBOX</button>
            </div>
            <div className="languages" aria-label="Language selection">
              {(Object.keys(labels) as Locale[]).map((code) => (
                <a key={code} href={`/${code}`} className={code === locale ? "active" : ""}>
                  {labels[code]}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>
      <main id="top">
        <HeroSection hero={data.hero} stats={data.stats} />
        <ProfileSection profile={data.profile} skills={data.skills} />
        <QualificationsSection heading={data.qualificationsSection} items={data.qualifications} />
        <WorksSection heading={data.worksSection} works={data.works} />
        <ContactSection contact={data.contact} />
      </main>
      <footer className="footer">
        <div className="container">
          <span>© 2026 Chiu Kwok Ho</span>
          <span>Tokyo, Japan</span>
        </div>
      </footer>
    </>
  );
}
