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

export default page;
