"use client";

import { Button } from "@/components/ui/Button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/Input";
import { formspreeIds, submitToFormspree } from "@/lib/formspree";
import { FormEvent, useState } from "react";

const sessionTypes = [
  "Consultation",
  "Yoga",
  "Meditation",
  "Sound Healing",
] as const;

type Errors = Partial<
  Record<"name" | "email" | "phone" | "sessionType" | "date" | "time" | "notes", string>
>;

export function BookingForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    sessionType: "Consultation",
    date: "",
    time: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function validate() {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Name is required.";
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "A valid email is required.";
    }
    if (!values.phone.trim()) next.phone = "Phone is required.";
    if (!values.sessionType) next.sessionType = "Please choose a session type.";
    if (!values.date) next.date = "Preferred date is required.";
    if (!values.time) next.time = "Preferred time is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    const result = await submitToFormspree(formspreeIds.booking, {
      ...values,
      _subject: `Booking request — ${values.sessionType}`,
    });
    if (result.ok) {
      setStatus("success");
      setMessage("Your booking request was received. We will confirm shortly.");
      setValues({
        name: "",
        email: "",
        phone: "",
        sessionType: "Consultation",
        date: "",
        time: "",
        notes: "",
      });
    } else {
      setStatus("error");
      setMessage(result.error);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="book-name">Name</Label>
          <Input
            id="book-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          />
          <FieldError message={errors.name} />
        </div>
        <div>
          <Label htmlFor="book-email">Email</Label>
          <Input
            id="book-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          />
          <FieldError message={errors.email} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="book-phone">Phone</Label>
          <Input
            id="book-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
          />
          <FieldError message={errors.phone} />
        </div>
        <div>
          <Label htmlFor="book-type">Session Type</Label>
          <Select
            id="book-type"
            name="sessionType"
            value={values.sessionType}
            onChange={(e) => setValues((v) => ({ ...v, sessionType: e.target.value }))}
          >
            {sessionTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
          <FieldError message={errors.sessionType} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="book-date">Preferred Date</Label>
          <Input
            id="book-date"
            name="date"
            type="date"
            value={values.date}
            onChange={(e) => setValues((v) => ({ ...v, date: e.target.value }))}
          />
          <FieldError message={errors.date} />
        </div>
        <div>
          <Label htmlFor="book-time">Preferred Time</Label>
          <Input
            id="book-time"
            name="time"
            type="time"
            value={values.time}
            onChange={(e) => setValues((v) => ({ ...v, time: e.target.value }))}
          />
          <FieldError message={errors.time} />
        </div>
      </div>
      <div>
        <Label htmlFor="book-notes">Notes (optional)</Label>
        <Textarea
          id="book-notes"
          name="notes"
          value={values.notes}
          onChange={(e) => setValues((v) => ({ ...v, notes: e.target.value }))}
          placeholder="Share goals, health considerations, or preferences."
        />
      </div>
      <Button type="submit" size="lg" disabled={status === "loading"} className="w-full sm:w-auto">
        {status === "loading" ? "Submitting…" : "Submit Booking Request"}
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
