import { projectsContent } from "@/content/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Pravaha Studio — a continuous journey of curiosity, engineering, artificial intelligence, learning, service, and natural farming.",
};

type Project = {
  title: string;
  category: string;
  status: string;
  description: string;
  highlights: string[];
  technologies: string[];
  links: {
    github: string;
    huggingFace: string;
    caseStudy: string;
  };
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-3xl border border-[#ded7ca] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#486b5c]">
            {project.status}
          </p>

          <h3 className="mt-4 text-3xl font-semibold text-[#1f2933]">
            {project.title}
          </h3>

          <p className="mt-3 text-sm font-medium text-[#315b72]">
            {project.category}
          </p>
        </div>
      </div>

      <p className="mt-6 leading-8 text-[#52616b]">{project.description}</p>

      <div className="mt-8">
        <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#1f2933]">
          Highlights
        </h4>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {project.highlights.map((highlight) => (
            <p
              key={highlight}
              className="rounded-2xl bg-[#f8f5ef] px-4 py-3 text-sm text-[#52616b]"
            >
              {highlight}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#1f2933]">
          Technologies
        </h4>

        <div className="mt-4 flex flex-wrap gap-3">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#ded7ca] px-4 py-2 text-xs font-medium text-[#315b72]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#315b72] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#24485b]"
          >
            GitHub
          </a>
        )}

        {project.links.huggingFace && (
          <a
            href={project.links.huggingFace}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#315b72] px-5 py-2 text-sm font-semibold text-[#315b72] transition hover:bg-[#eef3f5]"
          >
            Hugging Face
          </a>
        )}

        {project.links.caseStudy && (
          <a
            href={project.links.caseStudy}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#ded7ca] px-5 py-2 text-sm font-semibold text-[#52616b] transition hover:bg-[#315b72] hover:text-white"
          >
            Project App
          </a>
        )}
      </div>
    </article>
  );
}

function ProjectSection({
  title,
  projects,
}: {
  title: string;
  projects: Project[];
}) {
  return (
    <section className="mx-auto mt-24 max-w-6xl">
      <h2 className="text-center text-3xl font-semibold">{title}</h2>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

export default function LabPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ef] px-6 py-32 text-[#1f2933]">
      <section className="mx-auto max-w-5xl text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-[#486b5c]">
          {projectsContent.hero.eyebrow}
        </p>

        <h1 className="mt-6 text-5xl font-semibold tracking-tight">
          {projectsContent.hero.title}
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-[#52616b]">
          {projectsContent.hero.description}
        </p>
      </section>

      <ProjectSection
        title="Featured Engineering Projects"
        projects={projectsContent.featuredProjects}
      />

      <ProjectSection
        title="Software Projects"
        projects={projectsContent.softwareProjects}
      />

      <section className="mx-auto mt-24 max-w-5xl rounded-3xl border border-[#ded7ca] bg-white px-8 py-12 text-center shadow-sm">
        <p className="text-sm uppercase tracking-[0.35em] text-[#486b5c]">
          The River Ahead
        </p>

        <h2 className="mt-5 text-3xl font-semibold">
          Upcoming Explorations
        </h2>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {projectsContent.upcomingProjects.map((project) => (
            <span
              key={project}
              className="rounded-full bg-[#f8f5ef] px-5 py-3 text-sm font-medium text-[#315b72]"
            >
              {project}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}