"use client";

import { FormEvent, useState } from "react";
import type { ContactIntake } from "../../../types/SiteSettings";

type Props = {
  contact: ContactIntake;
};

export default function HomeEnquiryForm({ contact }: Props) {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const organisation = String(data.get("organisation") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const body = [
      name && `Name: ${name}`,
      organisation && `Organisation: ${organisation}`,
      email && `Email: ${email}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const to = contact.email || "charinga@gmail.com";
    const href = `mailto:${to}?subject=${encodeURIComponent("Jabulani Digital — enquiry")}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-cd-border bg-white p-5 shadow-sm md:p-6"
    >
      <p className="text-sm font-semibold text-cd-txt">Start a conversation</p>
      <p className="mt-1 text-xs leading-relaxed text-cd-shade">
        Tell us what is happening. We will help you figure out what the solution should be.
      </p>
      <label className="mt-4 block text-xs font-medium text-cd-txt">
        Name
        <input
          name="name"
          required
          className="mt-1 w-full rounded-md border border-cd-border px-3 py-2 text-sm"
        />
      </label>
      <label className="mt-3 block text-xs font-medium text-cd-txt">
        Organisation
        <input
          name="organisation"
          className="mt-1 w-full rounded-md border border-cd-border px-3 py-2 text-sm"
        />
      </label>
      <label className="mt-3 block text-xs font-medium text-cd-txt">
        Email
        <input
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-md border border-cd-border px-3 py-2 text-sm"
        />
      </label>
      <label className="mt-3 block text-xs font-medium text-cd-txt">
        What is happening?
        <textarea
          name="message"
          required
          rows={4}
          className="mt-1 w-full rounded-md border border-cd-border px-3 py-2 text-sm"
        />
      </label>
      <button type="submit" className="pill-btn mt-4 w-full">
        Send
      </button>
      <p className="mt-3 text-xs leading-relaxed text-cd-shade">
        We use this only to reply to your enquiry. We do not add you to a mailing list.
      </p>
      {sent ? (
        <p className="mt-3 text-xs text-cd-shade">
          Your email app should open with this note. If it does not, write to {contact.email}.
        </p>
      ) : null}
    </form>
  );
}
