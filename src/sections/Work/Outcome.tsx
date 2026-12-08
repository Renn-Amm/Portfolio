/** Problem → Result lines shown on work cards and in the project pop-up. */
interface Props {
  problem?: string;
  result?: string;
}

export function Outcome({ problem, result }: Props) {
  if (!problem && !result) return null;
  return (
    <dl className="outcome">
      {problem && (
        <div>
          <dt className="mono">problem</dt>
          <dd>{problem}</dd>
        </div>
      )}
      {result && (
        <div className="outcome__result">
          <dt className="mono">result</dt>
          <dd>{result}</dd>
        </div>
      )}
    </dl>
  );
}
