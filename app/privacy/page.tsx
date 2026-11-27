import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy notice | Anti Audio",
  description: "How Anti Audio uses the details you give us when you join the waiting list.",
};

const CONTACT_EMAIL = "hello@antiaudio.com";
const LINK = "text-ink underline decoration-dashed underline-offset-4";

const emailLink = (
  <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
    {CONTACT_EMAIL}
  </a>
);

// What this notice says must stay true. Update it (and the date at the end) before changing what the
// sign up form collects, adding a service provider or analytics, or turning on email tracking.
// The retention periods are promises: delete sign ups that reach them.
const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "Who we are",
    body: (
      <>
        <p>
          ANTI AUDIO LTD runs this waiting list and is the controller of your personal data, which means we decide how it
          is used.
        </p>
        <p>
          ANTI AUDIO LTD is a company registered in England and Wales, company number 17183383. Our registered office is
          26c Dartmouth Road, London, NW2 4EX, United Kingdom.
        </p>
        <p>For anything about your data, email us at {emailLink}.</p>
      </>
    ),
  },
  {
    title: "What we collect",
    body: (
      <>
        <ul>
          <li>Your name and email address, which you give us in the form.</li>
          <li>
            A record of your consent: the wording you agreed to, when you agreed to it and which of our sites you used.
          </li>
          <li>
            Technical data such as your IP address, browser and device type, which our hosting provider receives when you
            visit the site.
          </li>
          <li>Anything you send us if you email us.</li>
        </ul>
        <p>
          You do not have to give us your details, but we cannot add you to the waiting list without your name, email
          address and consent. We do not use your data to make automated decisions about you.
        </p>
      </>
    ),
  },
  {
    title: "Why we use it, and our legal basis",
    body: (
      <ul>
        <li>
          To add you to the waiting list, send you a confirmation and email you about the waiting list, early access and
          exclusive offers. Our legal basis is your consent.
        </li>
        <li>
          To run the site, keep it secure and prevent misuse. Our legal basis is our legitimate interest in providing a
          safe, working website.
        </li>
        <li>
          To answer your messages. Our legal basis is our legitimate interest in replying to people who contact us.
        </li>
        <li>
          To deal with requests about your rights and complaints, and to make sure we do not email people who have asked
          us to stop. Our legal basis is our legal obligations under data protection and marketing law.
        </li>
      </ul>
    ),
  },
  {
    title: "Who we share it with",
    body: (
      <>
        <p>We do not sell your data. These service providers handle it so we can run the waiting list:</p>
        <ul>
          <li>Vercel, which hosts the website.</li>
          <li>Supabase, which provides the database that stores the waiting list.</li>
          <li>Resend, which sends our emails.</li>
          <li>Google, which provides our email inbox.</li>
          <li>Cloudflare, which delivers the music you can play on the site.</li>
          <li>Adobe Fonts, which delivers one of the fonts on the site.</li>
        </ul>
        <p>
          We may also share data where the law requires it, with professional advisers such as lawyers where we need
          their advice, or with a buyer or successor if our business is sold or reorganised.
        </p>
      </>
    ),
  },
  {
    title: "Sending data outside the UK",
    body: (
      <p>
        Some of these providers store or process data outside the UK, including in the United States. When they do, we
        rely on safeguards that UK data protection law recognises: the UK extension to the EU-US Data Privacy Framework,
        or standard contractual clauses together with the UK international data transfer addendum or agreement. Email us
        if you would like more information or a copy of the relevant safeguards.
      </p>
    ),
  },
  {
    title: "How long we keep it",
    body: (
      <ul>
        <li>
          Your waiting list details: until you unsubscribe or ask us to delete them. If we have not emailed you for 24
          months, we delete them.
        </li>
        <li>
          If you unsubscribe: we remove you from the waiting list and keep only your email address on a do not contact
          list, so that we do not email you again.
        </li>
        <li>Emails you send us, requests and complaints: for up to two years after we have dealt with them.</li>
        <li>Technical logs: for the limited periods set by the providers that create them.</li>
      </ul>
    ),
  },
  {
    title: "Your rights",
    body: (
      <>
        <p>Under UK data protection law you can ask us to:</p>
        <ul>
          <li>give you a copy of the data we hold about you,</li>
          <li>correct it,</li>
          <li>delete it,</li>
          <li>restrict how we use it, and</li>
          <li>transfer the data you gave us to you or another organisation.</li>
        </ul>
        <p>You can also object to any use that relies on our legitimate interests.</p>
        <p>
          You can withdraw your consent and unsubscribe at any time. Use the unsubscribe link in our emails or email{" "}
          {emailLink}. Withdrawing consent does not affect anything we did before.
        </p>
        <p>These rights are free to use. We will respond within one month, unless the law allows us longer.</p>
      </>
    ),
  },
  {
    title: "How to complain",
    body: (
      <>
        <p>
          If you are unhappy with how we have handled your data, email {emailLink} with the subject Data protection
          complaint. We will acknowledge it within 30 days, look into it without undue delay and tell you the outcome.
        </p>
        <p>
          You can also complain to the Information Commissioner&apos;s Office, the UK regulator for data protection, at{" "}
          <a href="https://ico.org.uk/make-a-complaint/" className={LINK}>
            ico.org.uk/make-a-complaint
          </a>{" "}
          or on 0303 123 1113.
        </p>
      </>
    ),
  },
  {
    title: "Cookies and other services",
    body: (
      <>
        <p>This site does not set cookies of its own, and we do not use analytics or advertising trackers.</p>
        <p>
          To show the site, your browser loads a font from Adobe Fonts and music from Cloudflare, so those services
          receive your IP address and browser details. Images in our emails load from our website, so opening an email
          can send the same kind of data to our hosting provider.
        </p>
        <p>Our link to Instagram takes you to a service with its own privacy policy.</p>
      </>
    ),
  },
  {
    title: "Changes",
    body: (
      <p>
        We may update this notice. If we make an important change to how we use your data, we will tell you by email. It
        was last updated on 27 November 2026.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <main className="mx-auto w-full max-w-[860px] px-4 pb-8 pt-10 sm:px-8 sm:pt-16">
        <Link
          href="/"
          aria-label="Back to Anti Audio"
          className="inline-block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <span role="img" aria-label="Anti Audio" className="logo-wordmark" style={{ width: 120 }} />
        </Link>

        <h1 className="mt-16 font-display text-[clamp(40px,6vw,88px)] font-medium uppercase leading-[0.98] tracking-[-0.01em]">
          Privacy notice
        </h1>
        <p className="mt-8 max-w-[52ch] font-sans text-[clamp(18px,1.6vw,22px)] leading-snug text-ink/70">
          This explains what we do with the details you give us when you join the Anti Audio waiting list.
        </p>

        <div className="mt-16 divide-y divide-dotted divide-ink/25 border-y border-dotted border-ink/25">
          {SECTIONS.map((section) => (
            <section
              key={section.title}
              className="grid gap-4 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10"
            >
              <h2 className="font-display text-[clamp(22px,2vw,30px)] font-medium leading-tight">{section.title}</h2>
              <div className="space-y-4 font-sans text-[16px] leading-relaxed text-ink/75 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
