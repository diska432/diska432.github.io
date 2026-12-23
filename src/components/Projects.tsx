import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section className="block" id="projects" data-sheet="03" data-sheet-name="03 Projects">
      <header className="block-head">
        <p className="index">03</p>
        <div>
          <p className="kicker">Selected work</p>
          <h2 data-reveal="">Projects</h2>
        </div>
      </header>
      <div className="project-wrap">
        <div className="projects">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
          <a className="project project-more" href="https://github.com/diska432" target="_blank" rel="noreferrer">
            <p className="kicker">...</p>
            <h3>More</h3>
            <p>The rest of the work is on GitHub.</p>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
