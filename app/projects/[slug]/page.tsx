import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { notFound } from "next/navigation";
import { Architecture } from "@/components/architecture";
import { ProjectStory } from "@/components/project-story";
import { ProjectImage } from "@/components/project-image";
import { Arrow, ExternalLink, TechTags } from "@/components/ui";
import { projects, type Project } from "@/data/projects";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  return project ? { title: project.name, description: project.shortDescription, openGraph: { title: `${project.name} | Santiago Benavent`, description: project.shortDescription } } : {};
}

function VideoDemonstrations({ project }: { project: Project }) {
  if (!project.videos?.length) return null;

  return (
    <section aria-labelledby="demonstrations">
      <h2 id="demonstrations">Video Demonstrations</h2>
      <div className="project-video-grid">
        {project.videos.map(video => (
          <article className="project-video-card" key={video.title}>
            {video.localVideo ? (
              <video className="project-video-player" controls playsInline preload="none" poster={video.thumbnail} aria-label={video.title}>
                <source src={video.localVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <ExternalLink href={video.url} className="project-video-link">
                <span className="project-video-thumb">
                  <Image src={video.thumbnail} alt={video.alt} width={video.width} height={video.height} sizes="(max-width: 767px) 90vw, 32vw" unoptimized />
                  <span className="project-video-play"><Play size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                </span>
                <span className="project-video-copy">
                  <strong>{video.title}</strong>
                  <span>{video.description}</span>
                </span>
              </ExternalLink>
            )}
            {video.localVideo && (
              <div className="project-video-copy">
                <strong>{video.title}</strong>
                <span>{video.description}</span>
                <ExternalLink href={video.url} className="project-video-alternative">Google Drive alternative</ExternalLink>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];
  const projectImages = project.images.map(img => <figure className={`detail-image media-${img.kind || "diagram"}`} key={img.src}><ProjectImage image={img} sizes={project.slug === "cuty" ? "(max-width: 767px) 90vw, (max-width: 1100px) 42vw, 30vw" : "(max-width: 767px) 90vw, 60vw"}/><figcaption><span>{img.caption}</span>{img.sourceUrl && <> <a href={img.sourceUrl} target="_blank" rel="noopener noreferrer">Source ↗</a></>}</figcaption></figure>);
  const completedProject = ["cuty", "internship-radar", "dc-motor-control", "tic-cat-toe", "fpga-digital-design"].includes(project.slug);
  const teamProject = ["cuty", "tic-cat-toe", "matt"].includes(project.slug);
  return <main id="main-content" className={`container project-page${project.slug === "cuty" ? " project-page-cuty" : ""}`}><Link href="/#projects" className="back-link">← All projects</Link><header className="project-page-header"><p className="eyebrow">{project.eyebrow}</p><h1>{project.name.endsWith(".") ? project.name.slice(0, -1) : project.name}<span className="accent">.</span></h1><p className="project-lead">{project.shortDescription}</p><div className="detail-meta">{teamProject && <span className="team-project-label">Team Project</span>}<span className="status">{project.status}</span>{project.websiteUrl && <ExternalLink href={project.websiteUrl} className="text-link">Visit Website</ExternalLink>}{project.githubUrl && <ExternalLink href={project.githubUrl} className="text-link">View Source</ExternalLink>}{project.demoUrl && <ExternalLink href={project.demoUrl}>Live Demo</ExternalLink>}</div>{project.slug === "skiliair" && project.images[0] && <figure className="project-header-image"><ProjectImage image={project.images[0]} sizes="(max-width: 767px) 90vw, 70vw"/><figcaption>Enclosure visualization</figcaption></figure>}</header><div className="project-detail-grid"><div className="project-detail-body">
    <section aria-labelledby="overview"><p className="eyebrow">01 / Overview</p><h2 id="overview">Project Overview</h2><p>{project.description}</p><h3>Project Goal</h3><p>{project.goal}</p></section>
    <VideoDemonstrations project={project} />
    {(project.slug === "internship-radar" || project.slug === "cuty") && <ProjectStory project={project} />}
    {project.built.length > 0 && <section aria-labelledby="built"><p className="eyebrow">02 / Technical implementation</p><h2 id="built">Technical Implementation</h2><ul className="detail-list">{project.built.map(item => <li key={item}>{item}</li>)}</ul></section>}
    {project.technicalWork.length > 0 && <section aria-labelledby="technical"><p className="eyebrow">03 / Engineering decisions</p><h2 id="technical">Engineering Decisions</h2><div className="technical-work">{project.technicalWork.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>}
    {!completedProject && <p className="project-status-note"><span className={`evidence-state state-${project.status.toLowerCase().replaceAll(" ", "-")}`}>{project.status}</span></p>}
    {project.images.length > 0 && <section aria-labelledby="materials"><h2 id="materials">Project Gallery</h2>{project.slug === "cuty" ? <div className="cuty-material-grid">{projectImages}</div> : project.slug === "skiliair" ? <div className="skiliair-material-grid">{projectImages}</div> : projectImages}</section>}
    {project.sources.length > 0 && <section aria-labelledby="sources"><h2 id="sources">Repository & Documentation</h2><ul className="source-list">{project.sources.map(source => <li key={source.url}><ExternalLink href={source.url}>{source.label}</ExternalLink></li>)}</ul></section>}
  </div><aside className="detail-sidebar"><div><p className="eyebrow">System map</p><h2>System Architecture</h2><Architecture nodes={project.architecture}/>{project.architecture.some(node => node.planned) && <p className="architecture-note">Dashed blocks indicate planned components.</p>}</div><div><h2>Technologies</h2><TechTags items={project.technologies}/></div></aside></div><Link className="next-project" href={`/projects/${nextProject.slug}`}><div><p className="eyebrow">Next project</p><h2>{nextProject.name}</h2></div><Arrow/></Link></main>;
}
