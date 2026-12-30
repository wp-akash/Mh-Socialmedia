import { createPageMetadata } from '@/lib/page-metadata';
import Breadcrumbs from "@/components/Breadcrumbs";
import React from "react";
import Client_list from "./componets/Client_list";

function page() {
  return (
    <>
      <Breadcrumbs pageTitle="Clients" />
      {/* <div></div> */}
      <Client_list />
    </>
  );
}

export const metadata = createPageMetadata({
  title: 'Our Clients',
  description:
    'Meet the brands that work with MH Social Media for digital marketing, design and web development.',
  path: '/client',
});

export default page;
