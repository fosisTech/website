"use client";

import { useId } from "react";
import { FormField } from "@/components/FormField";

/** The top of the footer: one large line, then a single-row signup, on the footer's own ground. */
export function NewsletterBand() {
  const id = useId();

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="grid gap-10 pt-[var(--section-pad)] pb-16 lg:grid-cols-12 lg:items-stretch lg:gap-x-[var(--grid-gap)] lg:pb-28"
    >
      <div className="lg:col-span-7">
        <h2 id={`${id}-title`} className="type-heading-lg -ml-[0.1em] max-w-[9ch]">
          Be in the loop.
        </h2>
        <p className="type-body-md mt-6 max-w-[36ch]">
          FOSIS news, event announcements and resources for Muslim students across the UK and Ireland.
        </p>
      </div>
      <form className="flex flex-col gap-6 lg:col-span-5" onSubmit={(event) => event.preventDefault()}>
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-center compact:flex-col compact:items-start">
          <div className="w-full md:flex-1">
            <FormField variant="line" id={`${id}-email`} name="email" label="Email" type="email" autoComplete="email" required />
          </div>
          <button type="submit" className="btn btn-ink">
            Join
          </button>
        </div>
        <label className="type-body-md flex items-center gap-4">
          <input type="checkbox" name="consent" required className="size-7 shrink-0" />
          Yes, I agree to receive emails from FOSIS
        </label>
      </form>
    </section>
  );
}
