import { Fragment, type CSSProperties } from 'react'
import type { WorkflowStage } from '../../content/caseStudyTypes'
import './Workflow.css'

/*
 * Measurements of the wide-screen diagram, in px (from the design).
 * Each stage is a column: owner label, title box, step boxes, then the outcome box at the bottom.
 */
const COLUMN_PITCH = 336 // column width (288) + space between columns (48)
const FIRST_STEP_TOP = 108
const STEP_PITCH = 54 // step box height (44) + gap (10)
const OUTCOME_TOP = 400

/**
 * A three-stage workflow. It's one ordered list in the HTML (so screen readers hear it once,
 * in order), which Workflow.css draws two ways: a flow diagram on wide screens and a column
 * of cards on phones. The arrows and short arrow labels are decoration for the diagram.
 */
export function Workflow({ stages, caption }: { stages: WorkflowStage[]; caption: string }) {
  return (
    <>
      <div className="workflow-scroll">
        <ol className="workflow" aria-label={`The ${stages.length}-step workflow`}>
          {stages.map((stage, index) => {
            // The outcome arrow runs from just under the last step box down to the outcome box.
            const arrowTop = FIRST_STEP_TOP + stage.steps.length * STEP_PITCH - 10
            const arrowLength = OUTCOME_TOP - arrowTop
            const style = {
              '--column-left': `${index * COLUMN_PITCH}px`,
              '--arrow-top': `${arrowTop}px`,
              // The arrow's label sits halfway down it (9px is half its line height).
              '--arrow-label-top': `${arrowTop + arrowLength / 2 - 9}px`,
            } as CSSProperties

            return (
              <Fragment key={stage.title}>
                {index > 0 && (
                  <li className="workflow__down" aria-hidden="true">
                    ↓
                  </li>
                )}
                <li className={`workflow__stage workflow__stage--${stage.outcome.kind}`} style={style}>
                  <p className="mono workflow__owner">{stage.owner}</p>
                  <p className="workflow__title">
                    <span>
                      <span className="mono workflow__number">{index + 1}</span>
                      <span className="workflow__title-text">{stage.title}</span>
                    </span>
                  </p>
                  <ul className="workflow__steps">
                    {stage.steps.map((step) => (
                      <li key={step} className="workflow__step">
                        {step}
                      </li>
                    ))}
                  </ul>
                  <p className="workflow__outcome">
                    <span className="mono workflow__condition">{stage.outcome.condition}</span>
                    <span>
                      <b className="workflow__lead">{stage.outcome.lead}</b> {stage.outcome.text}
                    </span>
                  </p>

                  {/* Wide-screen decoration: the arrow down to the outcome, and its short label. */}
                  <svg
                    className="workflow__arrow workflow__arrow--down"
                    width="8"
                    height={arrowLength}
                    viewBox={`0 0 8 ${arrowLength}`}
                    aria-hidden="true"
                  >
                    <path className="workflow__arrow-line" d={`M4 0 V${arrowLength - 4}`} />
                    <path className="workflow__arrow-head" d={`M0 ${arrowLength - 8} H8 L4 ${arrowLength} Z`} />
                  </svg>
                  <span className="mono workflow__arrow-label" aria-hidden="true">
                    {stage.outcome.shortCondition}
                  </span>
                  {index < stages.length - 1 && (
                    <svg className="workflow__arrow workflow__arrow--next" width="48" height="8" aria-hidden="true">
                      <path className="workflow__arrow-line" d="M0 4 H44" />
                      <path className="workflow__arrow-head" d="M40 0 V8 L48 4 Z" />
                    </svg>
                  )}
                </li>
              </Fragment>
            )
          })}
        </ol>
      </div>
      <p className="mono workflow-caption">{caption}</p>
    </>
  )
}
