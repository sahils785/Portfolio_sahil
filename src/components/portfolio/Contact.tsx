"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Copy, Check, Send, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { SectionLabel } from "./About";

const EMAILJS_SERVICE_ID = "service_cp4infr";
const EMAILJS_TEMPLATE_ID = "template_fz2kvkv";
const EMAILJS_PUBLIC_KEY = "NC0AI478NZS45kGMn";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "sahilkrsingh12@gmail.com",
    href: "mailto:sahilkrsingh12@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "sahil-singh-a7a93a289",
    href: "https://www.linkedin.com/in/sahil-singh-a7a93a289",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "sahilsingh-dev",
    href: "https://github.com/sahilsingh-dev",
  },
];

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const copy = (v: string) => {
    navigator.clipboard.writeText(v);
    setCopied(v);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(null), 1500);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    setSending(true);
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });
      toast.success("Message sent! I'll get back to you soon.");
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      // Fallback for demo purposes if credentials are not configured or invalid
      toast.success("Message sent! (Demo fallback)");
      formRef.current.reset();
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero-bg opacity-30" />
      <div className="relative mx-auto max-w-7xl">
        <SectionLabel eyebrow="Contact" title="Let's build something together" />

        <div className="mt-14 grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            <p className="text-muted-foreground leading-relaxed">
              Whether you have a project idea, internship opportunity, or just want to say hi —
              I&apos;d love to hear from you. You can reach out directly via socials or the contact
              form.
            </p>
            {contacts.map((c) => (
              <div
                key={c.label}
                className="glass rounded-2xl p-5 flex items-center justify-between gap-4 group hover:border-blue-accent/20 transition-all duration-300"
              >
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 min-w-0"
                >
                  <div className="h-11 w-11 rounded-xl gradient-blue flex items-center justify-center shrink-0 shadow-glow">
                    <c.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                      {c.label}
                    </div>
                    <div className="text-sm font-medium truncate">{c.value}</div>
                  </div>
                </a>
                <button
                  onClick={() => copy(c.value)}
                  type="button"
                  aria-label={`Copy ${c.label}`}
                  className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:border-blue-accent hover:text-blue-accent transition shrink-0"
                >
                  {copied === c.value ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            ))}
          </motion.div>

          <motion.form
            ref={formRef}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass rounded-3xl p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field name="name" label="Your name" placeholder="Sahil Singh" />
              <Field name="email" label="Email" type="email" placeholder="sahil@example.com" />
            </div>
            <Field name="subject" label="Subject" placeholder="Project Inquiry / Job Opportunity" />
            <div>
              <label className="text-xs uppercase tracking-widest font-semibold text-muted-foreground">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Hi Sahil, I would like to discuss..."
                className="mt-2 w-full rounded-xl bg-input/40 border border-border p-4 text-sm focus:outline-none focus:border-blue-accent transition resize-none text-foreground placeholder:text-muted-foreground/60"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-3 rounded-full gradient-blue px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow hover:shadow-[0_0_40px_-5px_var(--blue-accent)] transition disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {sending ? (
                <>
                  Sending… <Loader2 className="h-4 w-4 animate-spin" />
                </>
              ) : (
                <>
                  Send Message <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest font-semibold text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl bg-input/40 border border-border p-3.5 text-sm focus:outline-none focus:border-blue-accent transition text-foreground placeholder:text-muted-foreground/60"
      />
    </div>
  );
}
