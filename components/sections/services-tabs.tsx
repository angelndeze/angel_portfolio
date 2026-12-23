"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { HIRING_CONTENT, TEACHING_STEPS } from "@/lib/data/services";

export function ServicesTabs() {
  const [tab, setTab] = useState<"instruction" | "hire">("instruction");

  return (
    <div>
      <div
        role="tablist"
        aria-label="Service options"
        className="inline-flex rounded-full bg-foreground/[0.04] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "instruction"}
          onClick={() => setTab("instruction")}
          className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
            tab === "instruction"
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Flight Instruction
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "hire"}
          onClick={() => setTab("hire")}
          className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
            tab === "hire"
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Hire Angel
        </button>
      </div>

      {tab === "instruction" ? (
        <div className="mt-10 animate-in fade-in duration-300">
          <div className="space-y-6">
            {TEACHING_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-5 rounded-sm bg-sky-band/55 p-6 transition-colors hover:bg-sky-band"
              >
                <span className="font-serif text-3xl leading-none text-foreground/30">
                  {item.step}
                </span>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
                    {item.phase}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <span>Ask about flight lessons</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 animate-in fade-in duration-300">
          <div className="rounded-sm bg-sky-band/55 p-8 sm:p-10">
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
              {HIRING_CONTENT.eyebrow}
            </p>
            <h3 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-foreground">
              {HIRING_CONTENT.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {HIRING_CONTENT.description}
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={HIRING_CONTENT.calendlyHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                <span>Schedule a call</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="grid gap-3 sm:grid-cols-2">
                {HIRING_CONTENT.resumes.map((resume) => (
                  <a
                    key={resume.label}
                    href={resume.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-sm bg-background/80 px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-background"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span>{resume.label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
