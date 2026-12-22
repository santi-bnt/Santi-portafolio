import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { Arrow, ExternalLink, TechTags } from "./ui";

const mediaLabel = { photo: "Prototype photo", render: "CAD render", illustration: "Concept illustration", reconstruction: "System reconstruction", screenshot: "UI screenshot", diagram: "System diagram" } as const;

export function ProjectCard({ project }: { project: Project }) {
  const image = project.images[0];
  return <article className="small-project" data-project-card={project.slug}>
    <Link className={`small-project-media media-${image?.kind || "diagram"}`} href={`/projects/${project.slug}`} aria-label={`View ${project.name} project details`}>
      {image ? <Image src={image.src} alt={image.alt} width={image.width || 1000} height={image.height || 1000} sizes="(max-width: 767px) 90vw, (max-width: 1023px) 43vw, 31vw" priority={project.presentationRank <= 3}/> : <span className="project-media-placeholder" aria-hidden="true">{project.name}</span>}
      <span className="media-open" aria-hidden="true"><Arrow diagonal /></span>
      </Link>
    <div className="small-project-copy">
      <div className="small-project-heading"><h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3><span className="status">{project.status}</span></div>
      <p className="small-project-description">{project.shortDescription}</p>
      <TechTags items={project.technologies} limit={5}/>
      <ul className="small-project-highlights" aria-label="Technical highlights">{project.highlights.slice(0, 3).map(point => <li key={point}>{point}</li>)}</ul>
      <div className="small-project-links"><Link className="text-link" href={`/projects/${project.slug}`}>Project details<Arrow /></Link>{project.videos?.length ? <Link href={`/projects/${project.slug}#demonstrations`}>Video<Arrow diagonal /></Link> : null}{project.demoUrl && <ExternalLink href={project.demoUrl}>Demo</ExternalLink>}{project.websiteUrl && <ExternalLink href={project.websiteUrl}>Website</ExternalLink>}{project.githubUrl && <ExternalLink href={project.githubUrl}>GitHub</ExternalLink>}</div>
    </div>
    <span className="small-project-media-label">{image?.cardLabel || mediaLabel[image?.kind || "diagram"]}</span>
  </article>;
}
