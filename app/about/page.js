import About from "@/components/About";
import Leadership from "@/components/Leadership";
import PageHeader from "@/components/PageHeader";
import { COMPANY } from "@/components/content";

export const metadata = {
  title: "About",
  description:
    "BNAB Ghana Ltd has been wholly Ghanaian-owned since 2008, working across technology and construction from Accra.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={COMPANY.legalName}
        description={`Wholly Ghanaian-owned technology and construction, since ${COMPANY.founded}.`}
        image="meeting"
      />
      <About showTitle={false} />
      <Leadership />
    </>
  );
}
