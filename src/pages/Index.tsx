import ContactForm from "@/components/ContactForm";
import PromoBanner from "@/components/PromoBanner";
import Faqs from "@/components/site/Faqs";
import { ClipRow, Founders, HomeHero, Prices, Results, ServiceArea, ServiceCards } from "@/components/site/HomeSections";
import Page from "@/components/site/Page";
import { ReviewWall } from "@/components/site/Reviews";
import Snowfall from "@/components/winter/Snowfall";
import SpringLockIn from "@/components/winter/SpringLockIn";
import { isWinterPhase, winterFaqs } from "@/config/season";
import { HOME_FAQS } from "@/content/services";
import { useSeasonPhase } from "@/hooks/use-season-phase";

const Index = () => {
  const phase = useSeasonPhase();
  const winter = isWinterPhase(phase);
  return (
    <Page banner={<PromoBanner />}>
      <HomeHero />
      <Results />
      <ServiceCards />
      <ClipRow clips={["house-rinse", "driveway-cleaner", "window-high", "steps"]} title="This is how it goes" text="No stock video. That's us, on jobs around here." />
      <ReviewWall />
      <Prices />
      {winter && <SpringLockIn />}
      <Founders />
      <ServiceArea />
      <Faqs items={[...winterFaqs(phase), ...HOME_FAQS]} />
      <ContactForm />
      {winter && <Snowfall />}
    </Page>
  );
};

export default Index;
