"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";

import {
  contactSubmissionSchema,
  locationLabels,
  locationOptions,
  roleLabels,
  roleOptions,
} from "@/lib/forms/schemas";
import { client } from "@/utils/orpc";

const contactBasics = contactSubmissionSchema.pick({
  fullName: true,
  email: true,
});
type Errors = Partial<
  Record<keyof typeof contactSubmissionSchema.shape, string[]>
>;

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const fieldId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [expanded, setExpanded] = useState(!compact);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );
  const submitting = useRef(false);
  const firstAdditionalField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (compact && expanded) firstAdditionalField.current?.focus();
  }, [compact, expanded]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    setStatus("idle");
    function showErrors(fieldErrors: Errors) {
      setErrors(fieldErrors);
      const first = Object.keys(fieldErrors)[0];
      const input = first ? form.elements.namedItem(first) : null;
      if (input instanceof HTMLElement) input.focus();
    }

    if (!expanded) {
      const result = contactBasics.safeParse({ fullName, email });
      if (!result.success) {
        showErrors(result.error.flatten().fieldErrors);
        return;
      }
      setErrors({});
      setExpanded(true);
      return;
    }

    const result = contactSubmissionSchema.safeParse({
      fullName,
      email,
      phone: String(formData.get("phone") ?? "").trim(),
      mineName: String(formData.get("mineName") ?? "").trim(),
      location: formData.get("location"),
      role: formData.get("role") || undefined,
      message: String(formData.get("message") ?? "").trim(),
    });
    if (!result.success) {
      showErrors(result.error.flatten().fieldErrors);
      return;
    }

    setErrors({});
    submitting.current = true;
    setStatus("sending");
    try {
      const response = await client.submitContact(result.data);
      if (response.ok) {
        formRef.current?.reset();
        setExpanded(!compact);
        setStatus("sent");
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    } finally {
      submitting.current = false;
    }
  }

  function field(name: keyof Errors) {
    const error = errors[name]?.[0];
    return {
      id: `${fieldId}-${name}`,
      name,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${fieldId}-${name}-error` : undefined,
    };
  }

  function errorMessage(name: keyof Errors) {
    const error = errors[name]?.[0];
    return error ? (
      <p className="field__error" id={`${fieldId}-${name}-error`}>
        {error}
      </p>
    ) : null;
  }

  return (
    <form
      className="contact-enquiry"
      data-endpoint="/api/rpc/submitContact"
      method="post"
      noValidate
      onSubmit={submit}
      ref={formRef}
    >
      <fieldset
        className="contact-enquiry-fields"
        disabled={status === "sending"}
      >
        <div>
          <label htmlFor={field("fullName").id}>Full name</label>
          <input
            {...field("fullName")}
            autoComplete="name"
            maxLength={120}
            required
          />
          {errorMessage("fullName")}
        </div>
        <div>
          <label htmlFor={field("email").id}>Work email</label>
          <input
            {...field("email")}
            autoComplete="email"
            required
            type="email"
          />
          {errorMessage("email")}
        </div>
        {expanded && (
          <>
            <div>
              <label htmlFor={field("phone").id}>Phone number</label>
              <input
                {...field("phone")}
                autoComplete="tel"
                maxLength={40}
                ref={firstAdditionalField}
                required
                type="tel"
              />
              {errorMessage("phone")}
            </div>
            <div>
              <label htmlFor={field("mineName").id}>Company or mine</label>
              <input
                {...field("mineName")}
                autoComplete="organization"
                maxLength={160}
                required
              />
              {errorMessage("mineName")}
            </div>
            <div>
              <label htmlFor={field("location").id}>Location</label>
              <select {...field("location")} defaultValue="" required>
                <option value="" disabled>
                  Select your region
                </option>
                {locationOptions.map((value) => (
                  <option key={value} value={value}>
                    {locationLabels[value]}
                  </option>
                ))}
              </select>
              {errorMessage("location")}
            </div>
            <div>
              <label htmlFor={field("role").id}>Role (optional)</label>
              <select {...field("role")} defaultValue="">
                <option value="">Select your role</option>
                {roleOptions.map((value) => (
                  <option key={value} value={value}>
                    {roleLabels[value]}
                  </option>
                ))}
              </select>
              {errorMessage("role")}
            </div>
            <div className="contact-enquiry-message">
              <label htmlFor={field("message").id}>Message (optional)</label>
              <textarea {...field("message")} maxLength={2000} rows={3} />
              {errorMessage("message")}
            </div>
          </>
        )}
      </fieldset>
      <button
        className="btn site-button"
        disabled={status === "sending"}
        type="submit"
      >
        {status === "sending"
          ? "Sending enquiry…"
          : expanded
            ? "Send enquiry"
            : "Continue enquiry"}
      </button>
      <noscript>
        <p>Enable JavaScript to send this enquiry.</p>
      </noscript>
      <p
        className="form__status contact-enquiry-status"
        data-form-status
        role="status"
      >
        {status === "sending" && "Sending your enquiry."}
        {status === "sent" && "We received your enquiry. Thank you."}
        {status === "failed" &&
          "Your enquiry could not be sent. Please try again."}
        {status === "idle" &&
          Object.keys(errors).length > 0 &&
          "Check the highlighted fields."}
      </p>
      {!compact && (
        <Link className="site-text-link" href="/assessment">
          Assess your fuel savings
        </Link>
      )}
    </form>
  );
}
