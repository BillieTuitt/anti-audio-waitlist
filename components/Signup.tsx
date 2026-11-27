"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SIGNUP } from "@/lib/copy";
import { cleanName, isValidName, NAME_MAX_LENGTH, stripNonNameCharacters } from "@/lib/name";
import { PrimaryButton } from "@/components/PrimaryButton";

type Status = "idle" | "submitting" | "success";
type Errors = { name?: string; email?: string; consent?: string; form?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// A ruled field: mono label above, Owners text on a hairline that draws in yellow while focused.
function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative">
      <label htmlFor={id} className="block font-mono text-[11px] tracking-wide text-ink/55">
        {label}
      </label>
      <div className="relative mt-3 border-b border-ink/25">
        {children}
        {/* Shown (yellow) when the field is invalid. */}
        <span
          aria-hidden
          className={[
            "absolute -bottom-px left-0 h-px w-full origin-left bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            error ? "scale-x-100" : "scale-x-0",
          ].join(" ")}
        />
        <span
          aria-hidden
          className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within:scale-x-100"
        />
      </div>
    </div>
  );
}

export function Signup() {
  const rootRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  // Honeypot. Its name is deliberately meaningless: a field called "company" gets filled in by
  // browser autofill and password managers, which silently threw away real sign ups.
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  // A gentle entrance as the block scrolls into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-signup-rise]", {
        y: 32,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: root, start: "top 70%" },
      });
    }, root);

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (status !== "success") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from("[data-success-rise]", { y: 28, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 });
  }, [status]);

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = SIGNUP.errors.name;
    else if (!isValidName(cleanName(name))) next.name = SIGNUP.errors.nameInvalid;
    if (!EMAIL_RE.test(email.trim())) next.email = SIGNUP.errors.email;
    if (!consent) next.consent = SIGNUP.errors.consent;
    return next;
  }

  // Characters that can't be in a name don't type, and trying says why. The message goes again
  // on the next keystroke that is fine.
  function onNameChange(raw: string) {
    const next = stripNonNameCharacters(raw);
    setName(next);
    setErrors((prev) => {
      if (next !== raw) return { ...prev, name: SIGNUP.errors.nameInvalid };
      return prev.name === SIGNUP.errors.nameInvalid ? { ...prev, name: undefined } : prev;
    });
  }

  // Full stops are allowed ("J. Smith"), so a web address can only be spotted once it's typed.
  function onNameBlur() {
    if (name.trim() && !isValidName(cleanName(name))) {
      setErrors((prev) => ({ ...prev, name: SIGNUP.errors.nameInvalid }));
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const found = validate();
    setErrors(found);
    if (found.name) return void nameRef.current?.focus();
    if (found.email) return void emailRef.current?.focus();
    if (found.consent) return void consentRef.current?.focus();

    setStatus("submitting");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: cleanName(name), email: email.trim(), consent, trap }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setErrors({ form: data.error ?? SIGNUP.errors.generic });
        setStatus("idle");
        return;
      }
      setStatus("success");
    } catch {
      setErrors({ form: SIGNUP.errors.generic });
      setStatus("idle");
    }
  }

  const busy = status === "submitting";
  const firstError = errors.name ?? errors.email ?? errors.consent ?? errors.form;
  const input =
    "block w-full bg-transparent pb-3 font-display text-[clamp(24px,2.4vw,36px)] font-medium leading-tight caret-accent placeholder:text-ink/25 focus:outline-none";

  return (
    <section
      ref={rootRef}
      id="join"
      aria-label="Join the waiting list"
      className="relative overflow-hidden border-t border-dotted border-ink/25 py-24 sm:py-36"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] gap-16 px-4 sm:px-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-20">
        {/* Left: the invitation */}
        <div>
          <h2
            data-signup-rise
            className="font-display text-[clamp(36px,5vw,80px)] font-black uppercase leading-[0.98] tracking-[-0.01em]"
          >
            <span className="block">Join the</span>
            <span className="block">waiting list</span>
          </h2>
          <p
            data-signup-rise
            className="mt-8 max-w-[30ch] font-sans text-[clamp(18px,1.6vw,24px)] leading-snug text-ink/70"
          >
            {SIGNUP.subline}
          </p>
        </div>

        {/* Right: the form */}
        {status === "success" ? (
          <div role="status" className="self-center">
            <p
              data-success-rise
              className="font-display text-[clamp(32px,4vw,64px)] font-black uppercase leading-[1.02] tracking-[-0.01em]"
            >
              {SIGNUP.successTitle}
            </p>
            <p data-success-rise className="mt-5 max-w-[34ch] font-sans text-[17px] leading-snug text-ink/70">
              {SIGNUP.successBody}
            </p>
          </div>
        ) : (
          <form
            data-signup-rise
            onSubmit={onSubmit}
            noValidate
            className="relative self-end"
            aria-describedby={firstError ? "signup-error" : undefined}
          >
            <div className="grid gap-10">
              <Field id="signup-name" label={SIGNUP.nameLabel} error={errors.name}>
                <input
                  id="signup-name"
                  ref={nameRef}
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={NAME_MAX_LENGTH}
                  value={name}
                  onChange={(e) => onNameChange(e.target.value)}
                  onBlur={onNameBlur}
                  placeholder={SIGNUP.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  className={input}
                />
              </Field>
              <Field id="signup-email" label={SIGNUP.emailLabel} error={errors.email}>
                <input
                  id="signup-email"
                  ref={emailRef}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={SIGNUP.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  className={input}
                />
              </Field>
            </div>

            {/* Honeypot: hidden from people, tempting to bots. Autofill and password managers are
                told to leave it alone, and the name gives them nothing to match on. */}
            <input
              type="text"
              name="hp_trap_x7"
              tabIndex={-1}
              autoComplete="off"
              data-lpignore="true"
              data-1p-ignore
              aria-hidden
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <label className="mt-10 flex max-w-[48ch] cursor-pointer items-start gap-3 font-sans text-[14px] leading-snug text-ink/65 sm:text-[15px]">
              <input
                ref={consentRef}
                type="checkbox"
                name="consent"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                aria-invalid={Boolean(errors.consent)}
                className="signup-check mt-[2px]"
              />
              <span>{SIGNUP.consent}</span>
            </label>

            <p
              id="signup-error"
              role="alert"
              className="mt-6 flex min-h-[1.25rem] items-center gap-2 font-mono text-[11px] tracking-wide text-ink"
            >
              {firstError && (
                <>
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-accent" />
                  {firstError}
                </>
              )}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PrimaryButton
                type="submit"
                disabled={busy}
                aria-busy={busy}
                className="text-[16px] disabled:cursor-wait"
              >
                {busy ? SIGNUP.buttonBusy : SIGNUP.button}
              </PrimaryButton>
              {/* Opens in a new tab so a half-filled form is not lost. */}
              <a
                href="/privacy"
                target="_blank"
                rel="noopener"
                className="font-mono text-[11px] tracking-wide text-ink/65 underline decoration-dashed underline-offset-4 transition-colors hover:text-ink focus-visible:text-ink focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                {SIGNUP.privacyLink}
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
