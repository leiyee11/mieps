"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight,
  Compass,
  GraduationCap,
  Mail,
  MessageSquare,
  Microscope,
} from "lucide-react";
import { Button, Input, Label, Textarea } from "@/components/ui";

type InquiryKey = "research" | "education" | "conference" | "general";

type FormFields = {
  name: string;
  email: string;
  inquiry: InquiryKey;
  message: string;
};

const inquiryOptions: {
  key: InquiryKey;
  label: string;
  recipient: string;
  icon: typeof Microscope;
}[] = [
  {
    key: "research",
    label: "Research",
    recipient: "mthant@mieps-edu.org",
    icon: Microscope,
  },
  {
    key: "education",
    label: "Education & Courses",
    recipient: "studadmin@mieps-edu.org",
    icon: GraduationCap,
  },
  {
    key: "conference",
    label: "Conferences",
    recipient: "admin@mieps-edu.org",
    icon: Compass,
  },
  {
    key: "general",
    label: "General Inquiry",
    recipient: "admin@mieps-edu.org",
    icon: MessageSquare,
  },
];

const initialFields: FormFields = {
  name: "",
  email: "",
  inquiry: "general",
  message: "",
};

export function ContactForm() {
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState<Partial<Record<keyof FormFields, string>>>({});
  const [status, setStatus] = useState("");

  const activeOption =
    inquiryOptions.find((opt) => opt.key === fields.inquiry) ?? inquiryOptions[3];

  function update<K extends keyof FormFields>(field: K, value: FormFields[K]) {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormFields, string>> = {};
    if (!fields.name.trim()) nextErrors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (fields.message.trim().length < 10) {
      nextErrors.message = "Write at least 10 characters.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("Please review the highlighted fields.");
      return;
    }

    const subject = encodeURIComponent(
      `[MIEPS — ${activeOption.label}] Inquiry from ${fields.name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${fields.name.trim()}\nEmail: ${fields.email.trim()}\nTopic: ${activeOption.label}\n\n${fields.message.trim()}`,
    );
    window.location.href = `mailto:${activeOption.recipient}?subject=${subject}&body=${body}`;
    setStatus(
      `Message ready. Opening your email client addressed to ${activeOption.recipient}.`,
    );
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="contact-form-header">
        <div>
          <h3>Compose an inquiry</h3>
          <p>Choose a topic and we will route your email to the right office.</p>
        </div>
        <div className="contact-routing-pill">
          <Mail size={13} aria-hidden="true" />
          <span>{activeOption.recipient}</span>
        </div>
      </div>

      <div className="field">
        <Label>Inquiry category</Label>
        <div
          className="inquiry-pill-grid"
          role="radiogroup"
          aria-label="Inquiry category"
        >
          {inquiryOptions.map((opt) => {
            const Icon = opt.icon;
            const selected = fields.inquiry === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={selected}
                className={`inquiry-pill ${selected ? "is-selected" : ""}`}
                onClick={() => update("inquiry", opt.key)}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="form-row">
        <Field label="Name" error={errors.name}>
          <Input
            id="contact-name"
            autoComplete="name"
            placeholder="Your full name"
            value={fields.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@institution.org"
            value={fields.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
        </Field>
      </div>

      <Field label="Message" error={errors.message}>
        <Textarea
          id="contact-message"
          placeholder="Tell us about your question, research topic, or collaboration idea..."
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
      </Field>

      {status && (
        <p
          className={`form-status ${Object.keys(errors).length ? "form-status-error" : ""}`}
          role="status"
        >
          {status}
        </p>
      )}

      <div className="contact-form-footer">
        <p className="form-footnote">
          Opens your email client addressed to{" "}
          <strong>{activeOption.recipient}</strong>.
        </p>
        <Button variant="gold" size="default" className="form-submit group" type="submit">
          <span>Send message</span>
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactElement<{ id?: string }>;
}) {
  const id = children.props.id;
  return (
    <div className="field">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <span className="field-error" id={`${id}-error`}>
          {error}
        </span>
      )}
    </div>
  );
}
