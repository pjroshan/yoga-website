"use client";

import { formspreeIds, submitToFormspree } from "@/lib/formspree";
import { Button } from "@/components/ui/Button";
import { FieldError, Input, Label } from "@/components/ui/Input";
import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email.");
      return;
    }
    setError("");
    setStatus("loading");
    const result = await submitToFormspree(formspreeIds.newsletter, {
      email,
      _subject: "Newsletter subscription",
    });
    if (result.ok) {
      setStatus("success");
      setMessage("Thanks for subscribing.");
      setEmail("");
    } else {
      setStatus("error");
      setMessage(result.error);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <div>
        <Label htmlFor="newsletter-email">Email</Label>
        <Input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "newsletter-error" : undefined}
        />
        <FieldError message={error} />
        {error ? (
          <span id="newsletter-error" className="sr-only">
            {error}
          </span>
        ) : null}
      </div>
      <Button type="submit" size="sm" disabled={status === "loading"} className="w-full">
        {status === "loading" ? "Subscribing…" : "Subscribe"}
      </Button>
      {status === "success" || status === "error" ? (
        <p
          role="status"
          className={status === "success" ? "text-sm text-success" : "text-sm text-danger"}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
