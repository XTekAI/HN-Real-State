"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { validateContactForm, type ContactFormData, type ContactFormErrors } from "@/lib/validateContactForm";

const initialData: ContactFormData = {
  name: "",
  phone: "",
  email: "",
  interest: "unsure",
  message: "",
};

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const { dictionary } = useLanguage();
  const [data, setData] = useState<ContactFormData>(initialData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const handleChange =
    (field: keyof ContactFormData) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setData((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(data);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      setStatus("success");
      setData(initialData);
    } catch {
      setStatus("error");
    }
  };

  const errorText = (field: keyof ContactFormData) => {
    const code = errors[field];
    if (!code) return null;
    return code === "invalid" ? dictionary.contact.errors.email : dictionary.contact.errors.required;
  };

  return (
    <section id="contacto" className="bg-white px-6 py-16">
      <div className="mx-auto max-w-xl">
        <h2 className="text-center font-heading text-3xl text-navy">{dictionary.contact.title}</h2>
        <p className="mt-2 text-center text-sm text-navy/70">{dictionary.contact.subtitle}</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
          <div>
            <label className="text-sm font-semibold text-navy">{dictionary.contact.fields.name}</label>
            <input
              type="text"
              value={data.name}
              onChange={handleChange("name")}
              className="mt-1 w-full rounded border border-navy/20 px-3 py-2"
            />
            {errorText("name") && <p className="mt-1 text-xs text-red-600">{errorText("name")}</p>}
          </div>

          <div>
            <label className="text-sm font-semibold text-navy">{dictionary.contact.fields.phone}</label>
            <input
              type="tel"
              value={data.phone}
              onChange={handleChange("phone")}
              className="mt-1 w-full rounded border border-navy/20 px-3 py-2"
            />
            {errorText("phone") && <p className="mt-1 text-xs text-red-600">{errorText("phone")}</p>}
          </div>

          <div>
            <label className="text-sm font-semibold text-navy">{dictionary.contact.fields.email}</label>
            <input
              type="email"
              value={data.email}
              onChange={handleChange("email")}
              className="mt-1 w-full rounded border border-navy/20 px-3 py-2"
            />
            {errorText("email") && <p className="mt-1 text-xs text-red-600">{errorText("email")}</p>}
          </div>

          <div>
            <label className="text-sm font-semibold text-navy">{dictionary.contact.fields.interest}</label>
            <select
              value={data.interest}
              onChange={handleChange("interest")}
              className="mt-1 w-full rounded border border-navy/20 px-3 py-2"
            >
              <option value="terreno">{dictionary.contact.interestOptions.terreno}</option>
              <option value="casa">{dictionary.contact.interestOptions.casa}</option>
              <option value="unsure">{dictionary.contact.interestOptions.unsure}</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-navy">{dictionary.contact.fields.message}</label>
            <textarea
              value={data.message}
              onChange={handleChange("message")}
              rows={4}
              className="mt-1 w-full rounded border border-navy/20 px-3 py-2"
            />
            {errorText("message") && <p className="mt-1 text-xs text-red-600">{errorText("message")}</p>}
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full rounded bg-gold px-6 py-3 font-semibold text-navy transition hover:opacity-90 disabled:opacity-60"
          >
            {status === "submitting" ? dictionary.contact.submitting : dictionary.contact.submit}
          </button>

          {status === "success" && (
            <p className="text-center text-sm text-green-700">{dictionary.contact.success}</p>
          )}
          {status === "error" && <p className="text-center text-sm text-red-600">{dictionary.contact.error}</p>}
        </form>
      </div>
    </section>
  );
}
