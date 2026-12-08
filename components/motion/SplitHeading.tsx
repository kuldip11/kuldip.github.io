export const SplitHeading = ({ text, className }: { text: string; className: string }) => (
  <h1 className={className} aria-label={text}>
    <span aria-hidden="true">
      {text.split(' ').map((word, index) => (
        <span key={index}>
          {index > 0 ? ' ' : null}
          <span className="inline-block overflow-clip align-bottom [overflow-clip-margin:4px]">
            <span className="inline-block" data-hero-word="">
              {word}
            </span>
          </span>
        </span>
      ))}
    </span>
  </h1>
);
