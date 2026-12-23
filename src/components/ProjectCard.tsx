import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <a
      className="project"
      data-treatment={project.treatment}
      href={project.url}
      target="_blank"
      rel="noreferrer"
    >
      <div className="plate">
        <img
          src={project.cover.src}
          srcSet={project.cover.srcSet}
          alt={project.coverAlt}
          sizes="(min-width: 900px) 260px, 50vw"
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          width={project.cover.width}
          height={project.cover.height}
        />
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="stack">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
