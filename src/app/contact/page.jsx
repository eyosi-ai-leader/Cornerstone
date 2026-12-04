import PageHeader from "@/components/ui/PageHeader";
import ContactSection from "@/components/contact/ContactSection";

export const metadata = {
  title: "Contact | Cornerstone Language & Translation Centre",
  description:
    "Get a free quote for Urdu lessons or translation. Lahore, Karachi and Islamabad, online and face to face.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s start your Urdu journey"
        text="Send us a message and we will get back to you."
      />
      <ContactSection />
    </>
  );
}