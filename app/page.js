import Hero from "@/components/Hero";
import Featured from "@/components/Featured";
import Projects from "@/components/Projects";
import { AboutSummary } from "@/components/About";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Featured />
      <Projects />
      <AboutSummary />
    </>
  );
}
