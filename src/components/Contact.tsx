"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { site, gmailComposeUrl } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";
import { ExternalLink } from "./ExternalLink";
import { OsloClock } from "./OsloClock";
import { ProjectCarousel } from "./ProjectCarousel";
import "./Contact.css";

export function Contact() {
  const { t } = useLanguage();
  return (
    <section className="contact" id="kontakt" aria-labelledby="kontakt-tittel">
      <div className="wrap">
        <span className="open"><i aria-hidden="true" />{t("Åpen for jobb")}</span>
        <h2 id="kontakt-tittel">{t("La oss lage noe")} <span>{t("sammen.")}</span></h2>
        <div className="actions contact-actions">
          <div className="contact-mailbox">
            <a className="btn btn-email" href={gmailComposeUrl(site.email, t("Hei Khalid!"))} target="_blank" rel="noopener noreferrer">
              <span>{t("Send e-post")}</span>
              <small>{site.email}</small>
              <span aria-hidden="true">↗</span>
            </a>
            <CopyEmail email={site.email} className="copy-email-inset" />
          </div>
          <ExternalLink className="btn btn-outline" href={site.linkedin}>LinkedIn ↗</ExternalLink>
          <ExternalLink className="btn btn-outline" href={site.github}>GitHub ↗</ExternalLink>
        </div>
        <ProjectCarousel />
        <footer>
          <span>© 2026 · {site.city} <OsloClock /></span>
          <div>
            <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={site.github}>GitHub</ExternalLink>
            <a href="#top">{t("Til toppen ↑")}</a>
          </div>
        </footer>
      </div>
    </section>
  );
}
