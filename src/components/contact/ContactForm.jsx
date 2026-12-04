"use client";
import { useActionState, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { sendContact } from "@/actions/contact";
import { contactInterests } from "@/data/contact";

const initial = { status: "idle", errors: {}, values: {} };

function Field({ name, label, error, children }) {
  return (
    <div>
      <label htmlFor={`cf-${name}`} className="label">{label}</label>
      {children}
      {error && (
        <p id={`cf-${name}-error`} className="mt-1.5 text-sm font-semibold text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

function Form({ source, interestLabel, interests, messageLabel, submitLabel, onReset }) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const { errors = {}, values = {} } = state;

  if (state.status === "success") {
    return (
      <div role="status" className="card grid gap-3 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-gold" />
        <h3 className="text-2xl font-extrabold">Thank you{state.name ? `, ${state.name}` : ""}!</h3>
        <p className="text-mut">Your message has been sent. We will get back to you soon.</p>
        <button type="button" onClick={onReset} className="btn btn-outline mx-auto">
          Send another message
        </button>
      </div>
    );
  }

  const a11y = (k) => ({
    id: `cf-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `cf-${k}-error` : undefined,
  });

  return (
    <form action={action} className="card grid gap-4 p-6 md:p-8">
      <input type="hidden" name="source" value={source} />
      {/* spam trap: hidden from people */}
      <div className="hidden" aria-hidden="true">
        <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <Field name="name" label="Full name" error={errors.name}>
        <input {...a11y("name")} defaultValue={values.name} autoComplete="name" className="field aria-invalid:border-brand" />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="email" label="Email" error={errors.email}>
          <input {...a11y("email")} type="email" defaultValue={values.email} autoComplete="email" className="field aria-invalid:border-brand" />
        </Field>
        <Field name="phone" label="Phone (optional)">
          <input {...a11y("phone")} type="tel" defaultValue={values.phone} autoComplete="tel" className="field" />
        </Field>
      </div>

      <Field name="interest" label={interestLabel}>
        <select {...a11y("interest")} defaultValue={values.interest || interests[0]} className="field">
          {interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </Field>

      <Field name="message" label={messageLabel} error={errors.message}>
        <textarea {...a11y("message")} rows={4} defaultValue={values.message} className="field aria-invalid:border-brand" />
      </Field>

      {errors.form && (
        <p role="alert" className="rounded-[14px] bg-tint p-3.5 font-bold text-accent">
          {errors.form}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn btn-red btn-lg disabled:opacity-70">
        {pending ? (
          <>
            <Loader2 className="h-[18px] w-[18px] animate-spin" /> Sending...
          </>
        ) : (
          <>
            {submitLabel} <Send className="h-[18px] w-[18px]" />
          </>
        )}
      </button>
    </form>
  );
}

export default function ContactForm({
  source = "Contact form",
  interestLabel = "I’m interested in",
  interests = contactInterests,
  messageLabel = "Your learning goals",
  submitLabel = "Request my quote",
}) {
  const [round, setRound] = useState(0); // changing the key gives a fresh, empty form
  return (
    <Form
      key={round}
      source={source}
      interestLabel={interestLabel}
      interests={interests}
      messageLabel={messageLabel}
      submitLabel={submitLabel}
      onReset={() => setRound(round + 1)}
    />
  );
}