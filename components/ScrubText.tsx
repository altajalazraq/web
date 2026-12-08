/** Large statement whose words darken as it scrolls into view (see Animations). */
export default function ScrubText({ text, as: Tag = "p", className = "" }: { text: string; as?: "p" | "h2"; className?: string }) {
  const words = text.split(" ");
  return (
    <Tag data-scrub aria-label={text} className={className}>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true">
          <span data-scrub-word>{word}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
