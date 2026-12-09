"use client";

import { useId } from "react";
import { FormField } from "@/components/FormField";

const CONTACT_EMAIL = "info@fosis.org.uk";

/**
 * Contact form on large single-rule fields, no card. There is no mail backend yet, so Send opens the visitor's email app with the
 * message filled in and addressed to the general enquiries inbox.
 */
export function ContactCard({ className = "" }: { className?: string }) {
  const id = useId();

  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Website enquiry from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={send} className={`flex flex-col gap-6 text-fg ${className}`}>
      <div className="grid gap-6 md:grid-cols-2 md:gap-x-[var(--grid-gap)]">
        <FormField variant="line" id={`${id}-name`} name="name" label="Name" autoComplete="name" required />
        <FormField variant="line" id={`${id}-email`} name="email" label="Email" type="email" autoComplete="email" required />
      </div>
      <FormField variant="line" id={`${id}-message`} name="message" label="How can we help?" multiline required />
      <div className="mt-4 flex">
        <button type="submit" className="btn btn-navy">
          Send
        </button>
      </div>
    </form>
  );
}
