import PageHeader from "@/components/ui/PageHeader";
import PhaseExplorer from "@/components/methods/PhaseExplorer";
import MlbStages from "@/components/methods/MlbStages";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata = {
  title: "Methods | Cornerstone Language & Translation Centre",
  description:
    "The Growing Participator Approach (GPA) and Modern Language Building (MLB): how we teach Urdu.",
};

export default function MethodsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our methods"
        title="GPA & MLB: how you actually learn"
        text="The Growing Participator Approach moves you from survival phrases to understanding native speakers. Modern Language Building supports it with books for every stage."
      />
      <PhaseExplorer />
      <MlbStages />
      <CtaBanner title="Ready to begin Phase 1?" />
    </>
  );
}