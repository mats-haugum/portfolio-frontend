import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectLinks from "@/components/ProjectLinks";
import ProjectFigure from "@/components/ProjectFigure";
import {
  profile,
  projectStatusLine,
  type CaseStudy,
  type Project,
} from "@/lib/data";

export default function ProjectCaseStudy({
  project,
}: {
  project: Project & { caseStudy: CaseStudy };
}) {
  const { caseStudy } = project;

  const projectJsonLd = {
    "@context": "https://schema.org",
    // A project still in planning isn't an application yet, so don't claim one.
    "@type": project.status === "live" ? "WebApplication" : "CreativeWork",
    name: project.title,
    description: project.description,
    ...(project.status === "live"
      ? { applicationCategory: "BusinessApplication" }
      : {}),
    ...(project.demo ? { url: project.demo } : {}),
    author: {
      "@type": "Person",
      name: profile.name,
    },
  };

  return (
    <section className="mx-auto max-w-6xl px-6 pb-32 pt-40 sm:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <SectionHeading
        as="h1"
        path={`/projects/${project.slug}`}
        title={project.title}
        status={projectStatusLine[project.status]}
      />

      <Reveal>
        <p className="font-mono text-sm text-muted">{project.context}</p>

        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
          {caseStudy.overview}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-transparent bg-accent/13 px-[0.8rem] py-[0.3rem] font-mono text-[13px] text-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.1}>
        <ProjectLinks
          project={project}
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          <Link
            href="/projects"
            className="font-mono text-sm text-muted transition-colors hover:text-accent"
          >
            <span aria-hidden="true">←</span> back to /projects
          </Link>
        </ProjectLinks>

        {project.demoNote ? (
          <p className="mt-3 font-mono text-sm text-muted">
            {project.demoNote}
          </p>
        ) : null}
      </Reveal>

      {caseStudy.sections.map((section, i) => {
        // Diagrams share the text's reading column and are centred in it, so
        // text and picture line up on one axis. Screenshots and video keep the
        // full width they need to stay legible.
        const allDiagrams =
          section.media.length > 0 &&
          section.media.every((item) => item.type === "image" && item.diagram);

        return (
          <Reveal
            key={section.heading}
            delay={Math.min(i, 2) * 0.1}
            className="mt-20"
          >
            <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
              {section.heading}
            </h2>

            {section.body.map((paragraph, j) => (
              <p
                key={j}
                className="mt-4 max-w-3xl text-lg leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}

            {section.media.length > 0 ? (
              <div
                className={`mt-6${allDiagrams ? " max-w-3xl" : ""}${
                  section.media.length > 1 ? " grid gap-6 md:grid-cols-2" : ""
                }`}
              >
                {section.media.map((item, j) => (
                  <ProjectFigure
                    key={item.src}
                    item={item}
                    preload={i === 0 && j === 0}
                    sizes={
                      section.media.length > 1
                        ? allDiagrams
                          ? "(min-width: 768px) 384px, 100vw"
                          : "(min-width: 768px) 50vw, 100vw"
                        : "(min-width: 1024px) 1120px, 100vw"
                    }
                  />
                ))}
              </div>
            ) : null}
          </Reveal>
        );
      })}
    </section>
  );
}
