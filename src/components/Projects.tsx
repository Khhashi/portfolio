import { projects, type Project } from "@/content/projects";
import { asset } from "@/lib/site";
import { ExternalLink } from "./ExternalLink";
import "./Projects.css";

function Card({ project, reverse }: { project: Project; reverse: boolean }) {
  const { preview } = project;
  const still = preview.poster ?? preview.image;
  return (
    <article className={`project${reverse ? " reverse" : ""}`} aria-labelledby={`p-${project.slug}`}>
      <div className="project-text">
        <div className="meta">
          {/* eslint-disable-next-line @next/next/no-img-element -- liten SVG-logo */}
          <img src={asset(project.logo)} alt="" width={52} height={52} />
          <div>
            <h3 id={`p-${project.slug}`}>{project.name}</h3>
            <small>{project.kind}</small>
          </div>
        </div>
        <p>{project.description}</p>
        <ul>
          {project.features.map((feature) => (
            <li key={feature.text}>
              {feature.text}
              {feature.links?.map((link, i) => (
                <span key={link.href}>
                  {i === 0 ? " " : " og "}
                  <ExternalLink href={link.href}>{link.label}</ExternalLink>
                </span>
              ))}
            </li>
          ))}
        </ul>
        <div className="tags" aria-label="Teknologier">
          {project.tech.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
        <div className="actions">
          <ExternalLink className="btn" href={project.demo.href}>
            {project.demo.label} ↗
          </ExternalLink>
          <ExternalLink className="btn btn-outline" href={project.code.href}>
            {project.code.label}
          </ExternalLink>
        </div>
      </div>
      <div className="project-preview">
        {still && (
          <ExternalLink className="preview" href={project.demo.href} aria-label={`Åpne ${project.name}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- statisk eksport */}
            <img src={asset(still)} alt={`Skjermbilde av ${project.name}`} loading="lazy" />
          </ExternalLink>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section className="projects" id="prosjekter" aria-labelledby="prosjekter-tittel">
      <div className="wrap">
        <div className="section-head">
          <h2 id="prosjekter-tittel">Utvalgte prosjekter</h2>
          <p>Tre ferdige nettsider og mine bidrag til åpen kildekode hos Digdir. Trykk på en forhåndsvisning for å åpne demoen.</p>
        </div>
        {projects.map((project, i) => (
          <Card key={project.slug} project={project} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
