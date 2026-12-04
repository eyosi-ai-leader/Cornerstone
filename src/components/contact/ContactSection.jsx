import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function ContactSection() {
  return (
    <section className="section wrap grid items-start gap-10 lg:grid-cols-[.9fr_1.1fr]">
      <div>
        <span className="eyebrow">Get in touch</span>
        <h2 className="section-title">Tell us your goals. We’ll prepare your quote.</h2>
        <p className="mb-6 text-mut">
          Share what you want to learn or translate, and we will reply with a tailored price
          estimate.
        </p>
        <ContactInfo />
      </div>
      <ContactForm />
    </section>
  );
}