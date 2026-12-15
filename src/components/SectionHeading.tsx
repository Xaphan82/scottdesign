import './SectionHeading.css'

type SectionHeadingProps = {
  /** The orange mono label, e.g. "// what I bring". */
  label: string
  title: string
  /** Id for the h2, so its <section> can point to it with aria-labelledby. */
  id: string
  /** Case studies use a slightly tighter version (less space below, smaller on phones). */
  variant?: 'home' | 'case-study'
}

/** The start of every section: an orange mono label, then a large h2. */
export function SectionHeading({ label, title, id, variant = 'home' }: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading--${variant}`}>
      <p className="mono section-heading__label">{label}</p>
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
    </div>
  )
}
