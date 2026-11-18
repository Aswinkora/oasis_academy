import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CLASS_OPTIONS, CONTACT_METHODS, enquirySchema } from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { cn } from "@/lib/utils";

type FormState = {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  classLevel: string;
  contactMethod: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const empty: FormState = {
  studentName: "",
  parentName: "",
  phone: "",
  email: "",
  classLevel: "",
  contactMethod: "",
  message: "",
};

function FieldError({ id, message }: { id: string; message?: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-sm font-medium text-destructive">
      {message}
    </p>
  );
}

export function EnquiryForm({ defaultClass }: { defaultClass?: number | undefined }) {
  const send = useServerFn(submitEnquiry);
  const [values, setValues] = useState<FormState>({
    ...empty,
    classLevel: defaultClass ? String(defaultClass) : "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const set = (key: keyof FormState, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError("");
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof FormState;
        if (!next[k]) next[k] = issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) document.getElementById(`enq-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await send({ data: values });
      setStatus("done");
      setValues(empty);
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "done") {
    return (
      <div
        role="status"
        className="animate-rise flex flex-col items-center rounded-3xl border bg-card p-10 text-center shadow-lift"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-soft">
          <CheckCircle2 className="h-9 w-9 text-success" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-2xl font-semibold text-primary">Thank you for your enquiry!</h3>
        <p className="mt-3 max-w-md text-muted-foreground">
          We've received your details. Our team will contact you soon using your preferred contact method.
        </p>
        <Button variant="outline-navy" size="pill" className="mt-6" onClick={() => setStatus("idle")}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  const inputCls = (k: keyof FormState) =>
    cn("h-12 rounded-xl bg-background", errors[k] && "border-destructive focus-visible:ring-destructive");

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="rounded-3xl border bg-card p-6 shadow-lift sm:p-8"
      aria-describedby="enq-intro"
    >
      <p id="enq-intro" className="text-sm text-muted-foreground">
        Fields marked <span className="text-destructive">*</span> are required.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="enq-studentName">
            Student name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="enq-studentName"
            autoComplete="off"
            value={values.studentName}
            onChange={(e) => set("studentName", e.target.value)}
            aria-invalid={!!errors.studentName}
            aria-describedby="err-studentName"
            maxLength={100}
            className={inputCls("studentName")}
          />
          <FieldError id="err-studentName" message={errors.studentName} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="enq-parentName">
            Parent / guardian name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="enq-parentName"
            autoComplete="name"
            value={values.parentName}
            onChange={(e) => set("parentName", e.target.value)}
            aria-invalid={!!errors.parentName}
            aria-describedby="err-parentName"
            maxLength={100}
            className={inputCls("parentName")}
          />
          <FieldError id="err-parentName" message={errors.parentName} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="enq-phone">
            Phone number <span className="text-destructive">*</span>
          </Label>
          <Input
            id="enq-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby="err-phone"
            maxLength={20}
            className={inputCls("phone")}
          />
          <FieldError id="err-phone" message={errors.phone} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="enq-classLevel">
            Class <span className="text-destructive">*</span>
          </Label>
          <Select value={values.classLevel} onValueChange={(v) => set("classLevel", v)}>
            <SelectTrigger
              id="enq-classLevel"
              aria-invalid={!!errors.classLevel}
              aria-describedby="err-classLevel"
              className={inputCls("classLevel")}
            >
              <SelectValue placeholder="Select a class" />
            </SelectTrigger>
            <SelectContent>
              {CLASS_OPTIONS.map((c) => (
                <SelectItem key={c} value={String(c)}>
                  Class {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError id="err-classLevel" message={errors.classLevel} />
        </div>

        <fieldset className="space-y-3 sm:col-span-2" aria-describedby="err-contactMethod">
          <legend className="text-sm font-medium leading-none">
            Preferred contact method <span className="text-destructive">*</span>
          </legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {CONTACT_METHODS.map((m, i) => (
              <label
                key={m.value}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-xl border bg-background px-4 py-3 text-sm font-medium transition-colors hover:border-primary/40",
                  values.contactMethod === m.value && "border-primary bg-secondary text-primary",
                  errors.contactMethod && "border-destructive",
                )}
              >
                <input
                  id={i === 0 ? "enq-contactMethod" : undefined}
                  type="radio"
                  name="contactMethod"
                  value={m.value}
                  checked={values.contactMethod === m.value}
                  onChange={(e) => set("contactMethod", e.target.value)}
                  className="h-4 w-4 accent-primary"
                />
                {m.label}
              </label>
            ))}
          </div>
          <FieldError id="err-contactMethod" message={errors.contactMethod} />
        </fieldset>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="enq-email">
            Email {values.contactMethod === "email" ? <span className="text-destructive">*</span> : <span className="text-muted-foreground">(optional)</span>}
          </Label>
          <Input
            id="enq-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby="err-email"
            maxLength={255}
            className={inputCls("email")}
          />
          <FieldError id="err-email" message={errors.email} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="enq-message">
            Message <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Textarea
            id="enq-message"
            rows={4}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby="err-message"
            maxLength={1000}
            placeholder="Tell us about subjects your child needs help with, preferred timings, or any questions."
            className={cn("rounded-xl bg-background", errors.message && "border-destructive")}
          />
          <FieldError id="err-message" message={errors.message} />
        </div>
      </div>

      {serverError ? (
        <p role="alert" className="mt-5 rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {serverError}
        </p>
      ) : null}

      <Button type="submit" variant="gold" size="xl" className="mt-7 w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <Loader2 className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send /> Submit Enquiry
          </>
        )}
      </Button>
    </form>
  );
}
