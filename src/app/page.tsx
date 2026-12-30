import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntroduction } from "@/components/home/HomeIntroduction";
import {
  ContactCtaSection,
  CurrentlyExploringSection,
  EngineeringFocusSection,
  LatestWritingSection,
  TechnicalStackSection,
} from "@/components/home/HomeSections";
import { SelectedWork } from "@/components/home/SelectedWork";
import { JsonLd } from "@/components/ui/JsonLd";
import { siteConfig } from "@/config/site";
import { buildPersonJsonLd, buildWebSiteJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: siteConfig.seo.home.title,
  description: siteConfig.seo.home.description,
  path: "/",
  type: "website",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={[buildPersonJsonLd(), buildWebSiteJsonLd()]} />
      <HomeHero />
      <HomeIntroduction />
      <SelectedWork />
      <EngineeringFocusSection />
      <TechnicalStackSection />
      <LatestWritingSection />
      <CurrentlyExploringSection />
      <ContactCtaSection />
    </>
  );
}
