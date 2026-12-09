import type { MockField, ScanFormMock } from '../../content/caseStudyTypes'
import './ScanForm.css'

/**
 * A picture of the app's scan form, drawn in HTML instead of a screenshot so the text stays
 * sharp and readable. It is not a real form: nothing here can be typed into.
 */
export function ScanForm({ form }: { form: ScanFormMock }) {
  return (
    <div className="scan-form">
      <p className="mono scan-form__title">{form.title}</p>
      <div className="scan-form__grid">
        {form.fields.map((field) => (
          <MockFieldView key={field.label} field={field} />
        ))}
      </div>
    </div>
  )
}

function MockFieldView({ field }: { field: MockField }) {
  return (
    <>
      <span className="scan-form__label">{field.label}</span>
      <div className={`scan-form__field scan-form__field--${field.state}`}>
        <span className="scan-form__value">{field.value}</span>
        {field.state === 'valid' && (
          <svg className="scan-form__icon" viewBox="0 0 24 24" width="18" height="18" role="img" aria-label="Valid">
            <path d="M5 12l5 5L20 7" />
          </svg>
        )}
        {field.state === 'error' && (
          <svg className="scan-form__icon" viewBox="0 0 24 24" width="18" height="18" role="img" aria-label="Error">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7.5v5.5" />
            <path d="M12 16.5v.01" />
          </svg>
        )}
      </div>
      {field.message && <p className="scan-form__message">{field.message}</p>}
    </>
  )
}
