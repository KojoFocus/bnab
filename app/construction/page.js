import LinePage from "@/components/LinePage";
import Projects from "@/components/Projects";

export const metadata = {
  title: "Construction",
  description:
    "Roads, buildings, markets and maintenance in Ghana and West Africa, since 2008.",
};

export default function ConstructionPage() {
  return (
    <LinePage slug="construction">
      <Projects />
    </LinePage>
  );
}
