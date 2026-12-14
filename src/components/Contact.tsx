import { site } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";
import { ExternalLink } from "./ExternalLink";
import { OsloClock } from "./OsloClock";
import "./Contact.css";

export function Contact() {
  return (
    <section className="contact" id="kontakt" aria-labelledby="kontakt-tittel">
      <div className="wrap">
        <span className="open">
          <i aria-hidden="true" />
          Åpen for jobb
        </span>
        <h2 id="kontakt-tittel">
          La oss lage noe <span>sammen.</span>
        </h2>
        <div className="actions">
          <CopyEmail email={site.email} />
          <ExternalLink className="btn btn-outline" href={site.linkedin}>
            LinkedIn ↗
          </ExternalLink>
          <ExternalLink className="btn btn-outline" href={site.github}>
            GitHub ↗
          </ExternalLink>
        </div>
        <p className="big-name" aria-hidden="true">
          {site.name}
          <i>.</i>
        </p>
        <footer>
          <span>
            © 2026 {site.name} · {site.city} <OsloClock />
          </span>
          <div>
            <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={site.github}>GitHub</ExternalLink>
            <a href="#top">Til toppen ↑</a>
          </div>
        </footer>
      </div>
    </section>
  );
}
