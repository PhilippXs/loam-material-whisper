import { TextureBlock } from "./TextureBlock";
import type { Project } from "./projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="curtain-card group border-t border-hairline pt-5">
      <div className="relative overflow-hidden">
        <TextureBlock texture={project.texture} label={`${project.name} — material study`} />
        <div
          className="curtain absolute inset-0 flex items-end justify-between p-4"
          style={{ background: "#dfd4bc" }}
        >
          <span className="label-mono text-ink-soft">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="label-mono text-ink-soft">Hover to reveal</span>
        </div>
      </div>
      <div className="mt-4">
        <p className="label-mono text-brass-deep">{project.location}</p>
        <h3 className="display-xl mt-2 text-[22px] text-ink">{project.name}</h3>
        <p className="label-mono mt-2 text-ink-soft">
          {project.type} — {project.year}
        </p>
      </div>
    </article>
  );
}