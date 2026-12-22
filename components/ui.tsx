import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ExternalLink as ExternalLinkIcon } from "lucide-react";

export function Arrow({ diagonal = false, className = "" }: { diagonal?: boolean; className?: string }) {
  const Icon = diagonal ? ArrowUpRight : ArrowRight;
  return <Icon className={className} size={18} strokeWidth={1.6} aria-hidden="true" />;
}

export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<ExternalLinkIcon size={16} strokeWidth={1.6} aria-hidden="true" /></a>;
}

export function TechTags({ items, limit }: { items: string[]; limit?: number }) {
  return <ul className="tags" aria-label="Technologies">{items.slice(0, limit).map(item => <li key={item}>{item}</li>)}</ul>;
}

export function SectionHeading({ number, label, title, description }: { number: string; label: string; title: string; description?: string }) {
  return <div className="section-heading"><div><p className="eyebrow"><span>{number}</span> / {label}</p><h2>{title}</h2></div>{description && <p className="section-description">{description}</p>}</div>;
}
