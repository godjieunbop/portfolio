type SectionHeadingProps = {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  id,
  number,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="section-heading__eyebrow">
        <span>{number}</span>
        {eyebrow}
      </p>
      <div className="section-heading__body">
        <h2 id={id}>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </div>
  );
}
