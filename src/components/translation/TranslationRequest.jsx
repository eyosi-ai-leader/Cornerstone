import ContactForm from "@/components/contact/ContactForm";
import { siteConfig } from "@/data/site";
import { documentTypes } from "@/data/translation";

export default function TranslationRequest() {
  return (
    <section id="request" className="section wrap grid items-start gap-10 md:grid-cols-[1fr_1.1fr]">
      <div>
        <span className="eyebrow">Request a quote</span>
        <h2 className="section-title">Tell us about your text</h2>
        <p className="mb-5 text-mut">
          Share what you need translated and we will send you a tailored price estimate.
        </p>
        <p className="text-mut">
          <b className="text-hd">Phone:</b> {siteConfig.contact.phone}
          <br />
          <b className="text-hd">Email:</b> {siteConfig.contact.email}
        </p>
      </div>
      <ContactForm
        source="Translation request"
        interestLabel="Document type"
        interests={documentTypes}
        messageLabel="Tell us about the text"
        submitLabel="Request a translation quote"
      />
    </section>
  );
}