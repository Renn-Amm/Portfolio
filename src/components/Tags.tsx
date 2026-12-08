import { skillLabel } from "../content";

/** Tech tags under a card, e.g. "React  TypeScript  Python". */
export function Tags({ stack }: { stack: string[] }) {
  return (
    <ul className="tags mono">
      {stack.map((id) => <li key={id}>{skillLabel[id] ?? id}</li>)}
    </ul>
  );
}
