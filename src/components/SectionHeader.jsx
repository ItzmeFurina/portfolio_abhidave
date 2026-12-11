export default function SectionHeader({
  description,
  eyebrow,
  headingAs = 'h2',
  number,
  title,
  variant = 'section',
}) {
  const Heading = headingAs

  return (
    <header className={`section-heading section-header section-header--${variant} reveal`}>
      <div>
        <span className="eyebrow">
          <span>{number}</span>
          <span className="eyebrow-separator" aria-hidden="true">—</span>
          {eyebrow}
        </span>
        <Heading>{title}</Heading>
      </div>
      {description && <p>{description}</p>}
    </header>
  )
}
