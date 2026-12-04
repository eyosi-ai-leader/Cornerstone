"use server";
import { sendMail } from "@/lib/email";

const clean = (v, max) => String(v ?? "").trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContact(_prev, formData) {
  // hidden trap field: real people never see it, spam bots fill it
  if (clean(formData.get("website"), 100)) return { status: "success", name: "" };

  const values = {
    name: clean(formData.get("name"), 100),
    email: clean(formData.get("email"), 150),
    phone: clean(formData.get("phone"), 40),
    interest: clean(formData.get("interest"), 80),
    message: clean(formData.get("message"), 3000),
    source: clean(formData.get("source"), 60) || "Contact form",
  };

  const errors = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.message.length < 5) errors.message = "Please tell us a little more.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  try {
    await sendMail(values);
  } catch (err) {
    console.error("Contact form email failed:", err.message);
    return {
      status: "error",
      errors: { form: "Sorry, we could not send your message. Please try again in a moment." },
      values,
    };
  }
  return { status: "success", name: values.name };
}