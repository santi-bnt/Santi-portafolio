"use client";

import { useState } from "react";
import { projects, type Category } from "@/data/projects";
import { ProjectCard } from "./project-card";
import { SectionHeading } from "./ui";

const filters: (Category | "All")[] = ["All", "Robotics", "Embedded", "Hardware", "Software"];
const orderedProjects = [...projects].sort((a, b) => a.presentationRank - b.presentationRank);

export function ProjectsSection() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const visible = orderedProjects.filter(project => filter === "All" || project.categories.includes(filter));
  return <section id="projects" className="section container projects-section" aria-labelledby="projects-heading"><SectionHeading number="01" label="Selected work" title="Projects" description="Robotics, embedded systems, and software built across the stack."/><h2 id="projects-heading" className="sr-only">Projects</h2><div className="project-filter" role="group" aria-label="Filter projects by engineering area">{filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}{item === "All" && <span>{projects.length}</span>}</button>)}</div><p className="sr-only" aria-live="polite">Showing {visible.length} projects for {filter}.</p><div id="project-results" className="projects-grid">{visible.map(project => <ProjectCard project={project} key={project.slug}/>)}</div></section>;
}
