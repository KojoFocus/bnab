import About from "@/components/About";
import Leadership from "@/components/Leadership";
import PageHeader from "@/components/PageHeader";
import { COMPANY } from "@/components/content";

export const metadata = {
  title: "About",
  description:
    "Founded in 2008, BNAB Ghana Ltd is a wholly Ghanaian-owned technology and construction firm defined by a culture of absolute ownership and professional discipline.",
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
