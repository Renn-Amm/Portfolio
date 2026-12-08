/** Project card: an "app window" with greyscale thumbnail (full colour on hover), text, tags, links. */
import type { Project } from "../../types";
import { ExternalIcon, GitHubIcon, LockIcon, PlayIcon } from "../../components/Icons";
import { Outcome } from "./Outcome";
import { Tags } from "../../components/Tags";
import { Thumbnail } from "../../components/PixelThumb/PixelThumb";
import { Window } from "../../components/Window/Window";
import { fileName } from "../../components/Window/fileName";

interface Props {
  project: Project;
  onOpen: (projectId: string) => void;
}

export function ProjectCard({ project: p, onOpen }: Props) {
  return (
    <Window title={`${fileName(p.title)}.app`} className="card">
      <button className="card__media" onClick={() => onOpen(p.id)} aria-label={`Open ${p.title} details`}>
        <Thumbnail src={p.thumb} art={p.art} title={p.title} tags={p.stack} />
        <span className="card__hint mono">{p.gallery?.length ? "view screenshots →" : "view details →"}</span>
      </button>

      <div className="card__body">
        <p className="kicker mono">{p.kicker}</p>
        <h3 className="card__title">
          <button className="link-btn" onClick={() => onOpen(p.id)}>{p.title}</button>
        </h3>
        <p className="card__summary">{p.summary}</p>
        <Outcome problem={p.problem} result={p.result} />
        <Tags stack={p.stack} />

        <div className="card__links">
          <button className="text-link" onClick={() => onOpen(p.id)}>Details</button>
          {p.repo ? (
            <a className="text-link" href={p.repo} target="_blank" rel="noopener"><GitHubIcon /> Code</a>
          ) : (
            <span className="text-link is-muted" title="Private repo"><LockIcon /> Private</span>
          )}
          {p.demo && (
            <a className="text-link" href={p.demo} target="_blank" rel="noopener"><ExternalIcon /> Live</a>
          )}
          {p.video && (
            <a className="text-link" href={p.video} target="_blank" rel="noopener"><PlayIcon /> Demo</a>
          )}
        </div>
      </div>
    </Window>
  );
}
