"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ArrowUpRight, Check, Mail, MessageCircle } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { SITE_CONFIG } from "@/lib/data/site";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const WHATSAPP_NUMBER = "250791348888";

interface InquiryValues {
  name: string;
  email: string;
  level: string;
  message: string;
}

const EXPERIENCE_OPTIONS = {
  en: [
    { value: "beginner", label: "Beginner (0 hours)" },
    { value: "student", label: "Student Pilot" },
    { value: "private", label: "Private Pilot (PPL)" },
    { value: "instrument", label: "Instrument Rating (IR)" },
  ],
  fr: [
    { value: "beginner", label: "Débutant (0 heure)" },
    { value: "student", label: "Élève-pilote" },
    { value: "private", label: "Pilote Privé (PPL)" },
    { value: "instrument", label: "Qualification aux instruments (IR)" },
  ],
} as const;

export function FlightInquiryForm() {
  const { locale } = useLocale();
  const isFr = locale === "fr";
  const [submitted, setSubmitted] = useState(false);

  const options = EXPERIENCE_OPTIONS[locale];

  const form = useForm<InquiryValues>({
    defaultValues: {
      name: "",
      email: "",
      level: "beginner",
      message: "",
    },
  });

  const formatMessage = (values: InquiryValues) => {
    const levelLabel =
      options.find((o) => o.value === values.level)?.label ?? values.level;
    return [
      `Flight Training Inquiry — ${values.name}`,
      `Email: ${values.email}`,
      `Experience: ${levelLabel}`,
      `Goals & Availability: ${values.message}`,
    ].join("\n");
  };

  const onWhatsAppSubmit = (values: InquiryValues) => {
    const text = encodeURIComponent(formatMessage(values));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
    setSubmitted(true);
  };

  const onEmailSubmit = form.handleSubmit((values) => {
    const subject = encodeURIComponent(
      `Flight Training Inquiry — ${values.name}`
    );
    const body = encodeURIComponent(formatMessage(values));
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  });

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-16 pt-12 sm:px-10 sm:pb-24 sm:pt-16">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
            {isFr ? "Instruction de Vol" : "Flight Instruction"}
          </p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl">
            {isFr ? "Commencez à voler" : "Start flying with Angel"}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            {isFr
              ? "Partagez votre niveau actuel et vos objectifs. Envoyez votre demande directement par WhatsApp ou par e-mail."
              : "Share your current experience and training goals. Send your inquiry directly via WhatsApp or email."}
          </p>
        </div>

        <div className="rounded-sm bg-sky-band/60 p-8 sm:p-10 lg:col-span-7">
          {submitted ? (
            <div className="py-10 text-center">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background">
                <Check className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-serif text-3xl text-foreground">
                {isFr ? "Demande prête" : "Inquiry ready"}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                {isFr
                  ? "Votre message a été préparé. Angel vous répondra très prochainement."
                  : "Your message has been prepared. Angel will get back to you shortly."}
              </p>
              <Button
                type="button"
                variant="link"
                onClick={() => {
                  form.reset();
                  setSubmitted(false);
                }}
                className="mt-4 text-xs tracking-[0.12em] uppercase text-foreground"
              >
                {isFr ? "Envoyer une autre demande" : "Send another inquiry"}
              </Button>
            </div>
          ) : (
            <form onSubmit={form.handleSubmit(onWhatsAppSubmit)}>
              <FieldGroup className="gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <Controller
                    name="name"
                    control={form.control}
                    rules={{
                      required: isFr ? "Le nom est requis" : "Name is required",
                    }}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel
                          htmlFor="flight-name"
                          className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground"
                        >
                          {isFr ? "Nom complet" : "Full name"}
                        </FieldLabel>
                        <Input
                          {...field}
                          id="flight-name"
                          aria-invalid={fieldState.invalid}
                          placeholder={isFr ? "Votre nom" : "Your name"}
                          className="h-9 border-hairline bg-background"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name="email"
                    control={form.control}
                    rules={{
                      required: isFr
                        ? "L'e-mail est requis"
                        : "Email is required",
                    }}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel
                          htmlFor="flight-email"
                          className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground"
                        >
                          {isFr ? "Adresse e-mail" : "Email address"}
                        </FieldLabel>
                        <Input
                          {...field}
                          id="flight-email"
                          type="email"
                          aria-invalid={fieldState.invalid}
                          placeholder="you@example.com"
                          className="h-9 border-hairline bg-background"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>

                <Controller
                  name="level"
                  control={form.control}
                  render={({ field }) => (
                    <Field>
                      <FieldLabel
                        htmlFor="flight-level"
                        className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground"
                      >
                        {isFr ? "Niveau actuel" : "Current experience"}
                      </FieldLabel>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger
                          id="flight-level"
                          className="h-11 w-full border-hairline bg-background focus-visible:border-foreground/40 focus-visible:ring-0"
                        >
                          <SelectValue>
                            {options.find((o) => o.value === field.value)?.label}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent className="bg-background">
                          {options.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  )}
                />

                <Controller
                  name="message"
                  control={form.control}
                  rules={{
                    required: isFr
                      ? "Veuillez décrire vos objectifs"
                      : "Please share your goals",
                  }}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="flight-message"
                        className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground"
                      >
                        {isFr
                          ? "Objectifs & disponibilités"
                          : "Goals & availability"}
                      </FieldLabel>
                      <Textarea
                        {...field}
                        id="flight-message"
                        rows={6}
                        aria-invalid={fieldState.invalid}
                        placeholder={
                          isFr
                            ? "Parlez-nous de vos objectifs de vol et de vos disponibilités..."
                            : "Tell Angel about your flight goals and preferred schedule..."
                        }
                        className="h-[160px] max-h-[160px] resize-none overflow-y-auto border-hairline bg-background [field-sizing:fixed] focus-visible:border-foreground/40 focus-visible:ring-0"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  <Button
                    type="submit"
                    className="h-11 rounded-full bg-foreground px-6 text-sm font-medium text-background hover:bg-foreground/90"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    <span>
                      {isFr ? "Envoyer via WhatsApp" : "Send via WhatsApp"}
                    </span>
                    <ArrowUpRight className="ml-1.5 h-4 w-4" />
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={onEmailSubmit}
                    className="h-11 rounded-full border-hairline bg-background px-6 text-sm font-medium text-foreground hover:bg-background/80"
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    <span>
                      {isFr ? "Envoyer par e-mail" : "Send via Email"}
                    </span>
                  </Button>
                </div>
              </FieldGroup>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
