import { GuonopediaLanding } from "@/features/guonopedia/landing";
import { buildPageMetadata } from "@/lib/seo";
import React from "react";

export const metadata = buildPageMetadata({
  title: "Guọnọpedia — Urhobo Dictionary, Names & Places",
  description:
    "Explore Guọnọpedia, Guọnọ's Urhobo knowledge hub: dictionary entries, names and places, with more Urhobo cultural sections coming soon.",
  path: "/guonopedia",
  absoluteTitle: true,
});

const GuonopediaPage = () => {
  return <GuonopediaLanding />;
};

export default GuonopediaPage;
