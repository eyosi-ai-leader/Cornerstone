import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import PhaseExplorer from "@/components/methods/PhaseExplorer";
import MlbStages from "@/components/methods/MlbStages";
import CtaBanner from "@/components/sections/CtaBanner";
import ReviewCards from "@/components/methods/ReviewCards";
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

      <section className="section wrap text-center">
        <span className="eyebrow">Roadmap</span>
        <h2 className="section-title">The six phases at a glance</h2>
        <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
          <div className="flex items-center justify-center rounded-2xl border border-line bg-card p-3">
            <Image
              src="/images/methods/roadmap-1.jpg"
              alt="Roadmap of the six GPA phases (yellow arrow)"
              width={600}
              height={350}
              className="h-auto max-h-[200px] w-auto max-w-full rounded-lg object-contain"
            />
          </div>
          <div className="flex items-center justify-center rounded-2xl border border-line bg-card p-3">
            <Image
              src="/images/methods/roadmap-2.jpg"
              alt="Roadmap of the six GPA phases (orange arrow)"
              width={600}
              height={350}
              className="h-auto max-h-[200px] w-auto max-w-full rounded-lg object-contain"
            />
          </div>
        </div>
      </section>

      <PhaseExplorer />
      <MlbStages />
      <ReviewCards />
      <CtaBanner title="Ready to begin Phase 1?" />
    </>
  );
}