import { HomeHero } from "./_components/home-hero/home-hero";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HomeHero />
      </main>
      <SiteFooter />
    </>
  );
}
