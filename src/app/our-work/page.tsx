import { createPageMetadata } from '@/lib/page-metadata';
// import Breadcrumbs from "@/components/Breadcrumbs";
// import Industries from "@/components/industries/industries-section";
import Our_work_herosection from "./startup/components/Our_work_herosection";
import Work_portfolio_gallery from "./startup/components/Work_portfolio_gallery";


export const metadata = createPageMetadata({
  title: 'Our Work',
  description:
    'See projects by MH Social Media and find out how we can help you reach your digital marketing goals.',
  path: '/our-work',
});

export default function About() {
  return (
    <>
      <Our_work_herosection />
      {/* <Breadcrumbs pageTitle="Industries We Serve" /> */}
      {/* <Industries /> */}
      <Work_portfolio_gallery />
    </>
  );
}
