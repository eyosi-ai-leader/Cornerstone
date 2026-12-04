import { getImages } from "@/lib/images";
import PageHeader from "@/components/ui/PageHeader";
import AboutStory from "@/components/about/AboutStory";
import Journey from "@/components/about/Journey";
import Beliefs from "@/components/about/Beliefs";
import TeamGrid from "@/components/about/TeamGrid";
import Stats from "@/components/sections/Stats";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata = {
  title: "About | Cornerstone Language & Translation Centre",
  description:
    "Founded in 2013 by Mohsin Hanif. Highly qualified Urdu instructors in Lahore, Karachi and Islamabad.",
};

export default function AboutPage() {
  const [aboutImage] = getImages("about");
  const teamImages = getImages("team");

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A cornerstone for language and culture"
        text="Founded in 2013 by Mohsin Hanif, bringing highly qualified instructors together across Pakistan."
      />
      <AboutStory image={aboutImage} />
      <Stats />
      <Journey />
      <Beliefs />
      <TeamGrid images={teamImages} />
      <CtaBanner title="Ready to start learning Urdu?" />
    </>
  );
}