"use client";
import { useState } from "react";
import ContactIntro from "@/app/components/intros/ContactInto";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
  faPhone,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { profile } from "@/data/profile";
import { useLang, pick } from "@/i18n/LanguageProvider";

export default function ContactPage() {
  const [showContent, setShowContent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { lang, t } = useLang();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`${t("contact.subject")} ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      {!showContent && <ContactIntro onComplete={() => setShowContent(true)} />}

      {showContent && (
        <div className="section-container py-14 sm:py-20 md:py-24">
          <h1 className="font-heading text-4xl font-bold text-white">
            {t("contact.title")}
          </h1>
          <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
            {t("contact.pageSub")}
          </p>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div className="space-y-4">
              <div className="card flex items-center gap-4 p-5">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="h-5 w-5 shrink-0 text-[var(--accent-text)]"
                />
                <a
                  href={`mailto:${profile.email}`}
                  className="min-w-0 break-words text-sm text-white"
                >
                  {profile.email}
                </a>
              </div>
              <div className="card flex items-center gap-4 p-5">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="h-5 w-5 shrink-0 text-[var(--accent-text)]"
                />
                <a href={`tel:${profile.phone}`} className="min-w-0 break-words text-sm text-white">
                  {profile.phone}
                </a>
              </div>
              <div className="card flex items-center gap-4 p-5">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="h-5 w-5 shrink-0 text-[var(--accent-text)]"
                />
                <span className="min-w-0 break-words text-sm text-white">
                  {pick(profile, "location", lang)}
                </span>
              </div>
              <div className="card flex items-center gap-6 p-5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-[var(--text-secondary)] hover:text-white"
                >
                  <FontAwesomeIcon icon={faGithub} className="h-5 w-5" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-[var(--text-secondary)] hover:text-white"
                >
                  <FontAwesomeIcon icon={faLinkedin} className="h-5 w-5" />
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="card space-y-4 p-6">
              <div>
                <label className="text-sm text-[var(--text-secondary)]">
                  {t("contact.name")}
                </label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[var(--cyan)]"
                />
              </div>
              <div>
                <label className="text-sm text-[var(--text-secondary)]">
                  {t("contact.emailLabel")}
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[var(--cyan)]"
                />
              </div>
              <div>
                <label className="text-sm text-[var(--text-secondary)]">
                  {t("contact.message")}
                </label>
                <textarea
                  required
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[var(--cyan)]"
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center">
                {t("contact.send")}
                <FontAwesomeIcon icon={faPaperPlane} className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
