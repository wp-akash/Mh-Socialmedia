import { createPageMetadata } from '@/lib/page-metadata';
import AboutSection from "@/components/about-section";
import TeamSection from "@/components/team-section";
// import Corevalues from "./componets/Corevalues";
// import WhatweOffer from "./componets/WhatweOffer";
// import Breadcrumbs from "../../components/Breadcrumbs";
import Worldwide from "@/components/Worldwide";
import Story_countrt from "@/components/Story_countrt";
import Testimonials from "@/components/Testimonials";
import Industries from "@/components/Industries";
import AboutCalltoAction from "./componets/AboutCalltoAction";
// import About_info from "@/components/About_info";
// import OurJourneyTimeline from "@/components/OurJourneyTimeline";


export const metadata = createPageMetadata({
  title: 'About Us: Digital Marketing Agency in Dubai',
  description:
    'MH Social is a Dubai-based digital marketing and technology agency helping businesses build stronger brands, reach the right customers and grow online.',
  path: '/about',
});

export default function About() {
  return (
    <>
      {/* <Breadcrumbs pageTitle="About Us" /> */}
      <Story_countrt />
      {/* <About_info /> */}
      <AboutSection />
      <Industries />
      {/* <OurJourneyTimeline/> */}
      {/* <Corevalues /> */}
      <Worldwide />
      {/* <WhatweOffer /> */}
      <TeamSection />

      <Testimonials />
      <AboutCalltoAction />

    </>
  );
}
