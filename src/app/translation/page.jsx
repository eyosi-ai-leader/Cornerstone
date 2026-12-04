import PageHeader from "@/components/ui/PageHeader";
import TrackRecord from "@/components/translation/TrackRecord";
import TranslationWork from "@/components/translation/TranslationWork";
import TranslationRequest from "@/components/translation/TranslationRequest";
import HowItWorks from "@/components/services/HowItWorks";
import { translationSteps } from "@/data/translation";

export const metadata = {
  title: "Translation | Cornerstone Language & Translation Centre",
  description:
    "Accurate, culturally sensitive translation by language teachers. 11 Moody Global Campus courses translated.",
};

export default function TranslationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Translation"
        title="Translators who are also teachers"
        text="Accurate, natural and culturally sensitive translation."
      />
      <TrackRecord />
      <TranslationWork />
      <HowItWorks
        eyebrow="How it works"
        title="Request a translation"
        steps={translationSteps}
      />
      <TranslationRequest />
    </>
  );
}