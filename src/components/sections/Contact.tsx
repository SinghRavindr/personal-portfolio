"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import { profile } from "@/data/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/effects/ScrollReveal";
import SpotlightCard from "@/components/effects/SpotlightCard";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const contactItems = [
    {
      label: "Email",
      value: profile.email,
      icon: Mail,
      href: `mailto:${profile.email}`,
    },
    {
      label: "GitHub",
      value: "github.com/SinghRavindr",
      icon: FaGithub,
      href: profile.github,
    },
    {
      label: "Location",
      value: profile.location,
      icon: MapPin,
      href: "",
    },
  ];

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(
  event: FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  if (status === "loading") return;

  setStatus("loading");
  setFeedback("");

  try {
    const response = await fetch(
      "https://formspree.io/f/xdezgnee",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          _gotcha: form.website,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(
        response.status === 429
          ? "Too many requests. Please try again later."
          : "Unable to send your message."
      );
    }

    setStatus("success");
    setFeedback("Your message has been sent successfully.");
    setForm(initialForm);
  } catch (error) {
    setStatus("error");
    setFeedback(
      error instanceof Error
        ? error.message
        : "Unable to send your message."
    );
  }
}

  return (
    <section
      id="contact"
      className="section-padding scroll-mt-24"
    >
      <div className="container-custom">
        <ScrollReveal>
          <SectionHeading
            number="06"
            label="Get in Touch"
            title="Let's Build"
            accent="Something."
            description="Open to internship opportunities, collaborations and meaningful projects."
          />
        </ScrollReveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="space-y-4">
            {profile.available && (
              <ScrollReveal delay={0.05}>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/5 px-4 py-2">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>

                  <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                    Available for opportunities
                  </span>
                </div>
              </ScrollReveal>
            )}

            {contactItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <ScrollReveal
                  key={item.label}
                  delay={0.1 + index * 0.08}
                >
                  <SpotlightCard
                    className="rounded-2xl"
                    tilt={false}
                  >
                    <div className="contact-info-card">
                      <div className="contact-icon">
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                          {item.label}
                        </p>

                        {item.href ? (
                          <a
                            href={item.href}
                            target={
                              item.label === "GitHub"
                                ? "_blank"
                                : undefined
                            }
                            rel="noopener noreferrer"
                            className="break-all text-sm text-zinc-200 transition-colors hover:text-violet-400"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm text-zinc-200">
                            {item.value}
                          </p>
                        )}
                      </div>

                      {item.label === "Email" ? (
                        <button
                          type="button"
                          onClick={copyEmail}
                          className="contact-action"
                          title="Copy email"
                          aria-label={
                            copied
                              ? "Email copied"
                              : "Copy email"
                          }
                        >
                          {copied ? (
                            <Check
                              size={17}
                              className="text-emerald-400"
                            />
                          ) : (
                            <Copy size={17} />
                          )}
                        </button>
                      ) : item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contact-action"
                          aria-label={`Open ${item.label}`}
                        >
                          <ArrowUpRight size={18} />
                        </a>
                      ) : null}
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}

            <ScrollReveal delay={0.35}>
              <div className="mt-7 border-l border-violet-400/25 pl-5">
                <p className="display-font text-xl italic leading-relaxed text-zinc-300">
                  Good ideas deserve good execution.
                </p>

                <p className="mt-2 text-xs leading-6 text-zinc-500">
                  Interested in building something together?
                  Reach out directly or use the contact form.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2}>
            <SpotlightCard
              className="rounded-[28px]"
              tilt={false}
            >
              <div className="contact-form-panel">
                <div className="mb-8">
                  <h3 className="display-font text-3xl">
                    Send a{" "}
                    <span className="italic text-violet-400">
                      message.
                    </span>
                  </h3>

                  <p className="mt-3 text-sm text-zinc-500">
                    All fields are required.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="contact-label"
                      >
                        Your Name
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={(event) =>
                          updateField(
                            "name",
                            event.target.value
                          )
                        }
                        minLength={2}
                        maxLength={100}
                        required
                        className="contact-input"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="contact-label"
                      >
                        Email Address
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={(event) =>
                          updateField(
                            "email",
                            event.target.value
                          )
                        }
                        maxLength={254}
                        required
                        className="contact-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="contact-label"
                    >
                      Subject
                    </label>

                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Internship / Collaboration"
                      value={form.subject}
                      onChange={(event) =>
                        updateField(
                          "subject",
                          event.target.value
                        )
                      }
                      minLength={3}
                      maxLength={150}
                      required
                      className="contact-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="contact-label"
                    >
                      Message
                    </label>

                    <textarea
                      id="contact-message"
                      placeholder="Tell me what you have in mind..."
                      value={form.message}
                      onChange={(event) =>
                        updateField(
                          "message",
                          event.target.value
                        )
                      }
                      minLength={10}
                      maxLength={3000}
                      rows={6}
                      required
                      className="contact-input min-h-36 resize-y"
                    />

                    <p className="mt-2 text-right font-mono text-[10px] text-zinc-600">
                      {form.message.length}/3000
                    </p>
                  </div>

                  <div
                    className="hidden"
                    aria-hidden="true"
                  >
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(event) =>
                        updateField(
                          "website",
                          event.target.value
                        )
                      }
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="contact-submit"
                  >
                    {status === "loading" ? (
                      <>
                        <LoaderCircle
                          size={18}
                          className="animate-spin"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={17} />
                      </>
                    )}
                  </button>

                  {feedback && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
                        status === "success"
                          ? "border-emerald-400/20 bg-emerald-400/5 text-emerald-400"
                          : "border-red-400/20 bg-red-400/5 text-red-400"
                      }`}
                    >
                      {status === "success" ? (
                        <CheckCircle2
                          size={18}
                          className="mt-1 shrink-0"
                        />
                      ) : (
                        <AlertCircle
                          size={18}
                          className="mt-1 shrink-0"
                        />
                      )}

                      {feedback}
                    </div>
                  )}
                </form>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}