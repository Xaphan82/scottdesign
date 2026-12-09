import './SectionHeading.css'

type SectionHeadingProps = {
  /** The orange mono label, e.g. "// how I work". */
  label: string
  title: string
  /** Id for the h2, so its <section> can point to it with aria-labelledby. */
  id: string
}

/** The start of every section: an orange mono label, then a large h2. */
export function SectionHeading({ label, title, id }: SectionHeadingProps) {
  return (
    <>
      <p className="mono section-heading__label">{label}</p>
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
    </>
  )
}
