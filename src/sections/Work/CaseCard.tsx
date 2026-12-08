/** Case card: text-first work (image or pixel art, title, context, bullet points, tags, optional code/live links). */
import type { CaseStudy } from "../../types";
import { ExternalIcon, GitHubIcon, LockIcon, PlayIcon } from "../../components/Icons";
import { Outcome } from "./Outcome";
import { Tags } from "../../components/Tags";
import { Thumbnail } from "../../components/PixelThumb/PixelThumb";
import { Window } from "../../components/Window/Window";
import { fileName } from "../../components/Window/fileName";

export function CaseCard({ item }: { item: CaseStudy }) {
  const hasLinks = item.repo !== undefined || item.demo || item.video;

  return (
    <Window title={`${fileName(item.title)}.md`} className="card case">
      <div className="card__media">
        <Thumbnail src={item.thumb} art={item.art} title={item.title} tags={item.stack} />
      </div>

      <div className="card__body">
      <p className="kicker mono">{item.context ?? "Work project"}</p>
      <h3 className="card__title">{item.title}</h3>
      <Outcome problem={item.problem} result={item.result} />
      {(item.problem || item.result) && <p className="outcome__label mono">what I built</p>}
      <ul className="bullets">
        {item.points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <Tags stack={item.stack} />

      {hasLinks && (
        <div className="card__links">
          {item.repo ? (
            <a className="text-link" href={item.repo} target="_blank" rel="noopener"><GitHubIcon /> Code</a>
          ) : item.repo === null ? (
            <span className="text-link is-muted" title="Private repo"><LockIcon /> Private repo</span>
          ) : null}
          {item.demo && (
            <a className="text-link" href={item.demo} target="_blank" rel="noopener"><ExternalIcon /> Live</a>
          )}
          {item.video && (
            <a className="text-link" href={item.video} target="_blank" rel="noopener"><PlayIcon /> Watch demo</a>
          )}
        </div>
      )}
      </div>
    </Window>
  );
}
