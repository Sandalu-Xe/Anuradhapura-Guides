type Props = { text: string; shortText?: string; className?: string };

/** Keep complete desktop copy, with optional detail on compact screens. */
export function ResponsiveDescription({ text, shortText, className = "" }: Props) {
  const firstSentence = text.match(/^.*?[.!?](?:\s|$)/)?.[0]?.trim();
  const preview = shortText ?? (firstSentence && firstSentence.length <= 140
    ? firstSentence
    : `${text.slice(0, 110).replace(/\s+\S*$/, "")}…`);

  return (
    <div className={`responsive-description ${className}`}>
      <p className="description-desktop">{text}</p>
      <div className="description-mobile">
        <p>{preview}</p>
        {preview !== text && (
          <details>
            <summary><span className="description-more">Read more</span><span className="description-less">Read less</span></summary>
            <p>{text}</p>
          </details>
        )}
      </div>
    </div>
  );
}
