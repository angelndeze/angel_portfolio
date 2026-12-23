"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Calendar, Mail, MessageCircle, Zap } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { SITE_CONFIG } from "@/lib/data/site";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const WHATSAPP_NUMBER = "250791348888";
const GOOGLE_CALENDAR_URL = "https://calendar.app.google/phqBkcRqPZeveyNh8";

function buildPrefilledMessage(name: string, isFr: boolean): string {
  if (isFr) {
    return `Bonjour Angel,
Je m'appelle ${name} et je recherche une instructrice en aviation.
Je souhaite suivre des cours en ligne.
Idéalement, j'aimerais commencer dès que possible.
Cela vous conviendrait-il ? Pouvez-vous me contacter afin d'en discuter ?
Bonne journée,
À très bientôt, ${name}`;
  }

  return `Hello Angel,
My name is ${name} and I am looking for an Aviation tutor.
I would like to take lessons by webcam.
Ideally, I would like to start lessons as soon as possible.
Would that work for you? Could you contact me so that we can discuss it further?
Have a great day,
See you soon, ${name}`;
}

export function ContactPageView() {
  const { locale } = useLocale();
  const isFr = locale === "fr";

  const [message, setMessage] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const [nameDialogOpen, setNameDialogOpen] = useState(false);
  const [visitorName, setVisitorName] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setNameDialogOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleConfirmName = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = visitorName.trim();
    if (trimmed) {
      setMessage(buildPrefilledMessage(trimmed, isFr));
    }
    setNameDialogOpen(false);
  };

  const buildPayload = () =>
    [
      message,
      "",
      address ? `Address: ${address}` : null,
      phone ? `Phone: ${phone}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = encodeURIComponent(buildPayload());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  const handleEmailSend = () => {
    const subject = encodeURIComponent(
      isFr ? "Demande de cours d'aviation" : "Aviation Tutoring Inquiry"
    );
    const body = encodeURIComponent(buildPayload());
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-10 sm:py-16">
      <Dialog open={nameDialogOpen} onOpenChange={setNameDialogOpen}>
        <DialogContent className="max-w-sm rounded-2xl border-hairline bg-background p-6 sm:p-7">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl tracking-tight text-foreground">
              {isFr ? "Comment vous appelez-vous ?" : "What's your name?"}
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              {isFr
                ? "Nous pouvons pré-remplir votre message pour vous faire gagner du temps."
                : "We can pre-fill your message to save you time, or you can skip and write your own."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleConfirmName} className="mt-2 space-y-4">
            <Input
              autoFocus
              type="text"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              placeholder={isFr ? "Votre prénom" : "Your name"}
              className="h-11 rounded-lg border-hairline bg-foreground/[0.03] focus-visible:border-foreground/40 focus-visible:ring-0"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <Button
                type="button"
                variant="outline"
                onClick={() => setNameDialogOpen(false)}
                className="h-10 rounded-full border-hairline bg-background text-xs font-medium text-foreground"
              >
                {isFr ? "Ignorer" : "Skip"}
              </Button>
              <Button
                type="submit"
                disabled={!visitorName.trim()}
                className="h-10 rounded-full bg-foreground text-xs font-medium text-background hover:bg-foreground/90"
              >
                {isFr ? "Pré-remplir" : "Pre-fill"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        {/* Left: Professional Portrait + Schedule Call */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-sky-band">
            <Image
              src="/images/angel-portrait.png"
              alt="Angel Ndeze Maombi"
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Zap className="h-3.5 w-3.5 text-foreground" />
            <span>
              {isFr
                ? "Disponible et répond dans l'heure"
                : "Available and responds within an hour"}
            </span>
          </div>

          <div className="mt-5">
            <a
              href={GOOGLE_CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hairline bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-sky-band/50"
            >
              <Calendar className="h-4 w-4" />
              <span>
                {isFr ? "Planifier un appel" : "Schedule a call"}
              </span>
            </a>
          </div>
        </div>

        {/* Right: Schedule & Message Form */}
        <div className="lg:col-span-7">
          <h1 className="font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl">
            {isFr ? "Planifier" : "Schedule"}
          </h1>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            {isFr
              ? "Votre premier cours avec Angel"
              : "Your first class with Angel"}
          </p>

          <form onSubmit={handleWhatsAppSubmit} className="mt-10">
            <FieldGroup className="gap-8">
              <Field>
                <FieldLabel
                  htmlFor="contact-message"
                  className="text-sm font-semibold text-foreground"
                >
                  {isFr ? "Votre message" : "Your message"}
                </FieldLabel>
                <Textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={7}
                  placeholder={
                    isFr
                      ? "Écrivez votre message à Angel..."
                      : "Write your message to Angel..."
                  }
                  className="h-[190px] max-h-[190px] resize-none overflow-y-auto rounded-xl border-hairline bg-foreground/[0.03] p-4 text-sm leading-relaxed text-foreground [field-sizing:fixed] focus-visible:border-foreground/40 focus-visible:ring-0"
                />
              </Field>

              <div>
                <h2 className="text-sm font-semibold text-foreground">
                  {isFr ? "Coordonnées" : "Contact information"}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {isFr
                    ? "Elles sont uniquement partagées avec Angel."
                    : "They are only shared with Angel."}
                </p>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <Field>
                    <FieldLabel
                      htmlFor="contact-address"
                      className="text-xs font-medium text-foreground"
                    >
                      {isFr ? "Adresse" : "Address"}
                    </FieldLabel>
                    <Input
                      id="contact-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={isFr ? "Votre adresse" : "Your address"}
                      className="h-11 rounded-lg border-hairline bg-foreground/[0.03] focus-visible:border-foreground/40 focus-visible:ring-0"
                    />
                  </Field>

                  <Field>
                    <FieldLabel
                      htmlFor="contact-phone"
                      className="text-xs font-medium text-foreground"
                    >
                      {isFr ? "Téléphone" : "Phone number"}
                    </FieldLabel>
                    <Input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={isFr ? "Mobile" : "Mobile"}
                      className="h-11 rounded-lg border-hairline bg-foreground/[0.03] focus-visible:border-foreground/40 focus-visible:ring-0"
                    />
                  </Field>
                </div>
              </div>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <Button
                  type="submit"
                  className="h-12 rounded-full bg-foreground px-6 text-sm font-medium text-background hover:bg-foreground/90"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  <span>
                    {isFr ? "Envoyer via WhatsApp" : "Send via WhatsApp"}
                  </span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleEmailSend}
                  className="h-12 rounded-full border-hairline bg-background px-6 text-sm font-medium text-foreground hover:bg-sky-band/40"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  <span>
                    {isFr ? "Envoyer par e-mail" : "Send via Email"}
                  </span>
                </Button>
              </div>
            </FieldGroup>
          </form>
        </div>
      </div>
    </section>
  );
}
