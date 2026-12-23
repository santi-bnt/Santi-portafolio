import { profile } from "@/data/profile";
import { ExternalLink } from "./ui";

export function Hero() {
  return <section className="hero container" aria-labelledby="hero-title"><div className="hero-main"><p className="eyebrow"><span className="small-square"/> Robotics · Embedded · Software</p><h1 id="hero-title">{profile.name}<span className="accent">.</span></h1><p className="hero-title">{profile.title}</p><p className="hero-meta-line">{profile.university}<span aria-hidden="true"> · </span> Expected graduation: {profile.graduation}</p><p className="hero-statement">Connecting software to the physical world.</p><div className="hero-actions"><ExternalLink href={profile.github} className="button">GitHub</ExternalLink><ExternalLink href={profile.linkedin} className="button">LinkedIn</ExternalLink><a href="#contact" className="button primary">Contact</a>{profile.resumeUrl && <a href={profile.resumeUrl} className="button">Resume</a>}</div></div></section>;
}
