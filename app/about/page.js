import About from "@/components/About";
import Leadership from "@/components/Leadership";
import PageHeader from "@/components/PageHeader";
import { COMPANY } from "@/components/content";

export const metadata = {
  title: "About",
  description:
    "Who BNAB Ghana Ltd is, what we have built since 2008, and the five people who lead the company.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={COMPANY.legalName}
        description={`A Ghanaian construction company, working since ${COMPANY.founded}.`}
        image="trunkLoader"
      />
      <About />
      <Leadership />
    </>
  );
}
