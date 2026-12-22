import { processSteps } from '../data/site'
import './Approach.css'

export function Approach() {
  return (
    <section className="section approach on-dark" id="approach" aria-labelledby="approach-title">
      <div className="container">
        <div className="approach__head">
          <h2 className="section-title approach__title" id="approach-title">
            A clear way from problem to working software.
          </h2>
          <p className="approach__intro">
            No handoffs into a black box. You see progress, test early builds, and know what
            happens next.
          </p>
        </div>

        <div className="process-rail">
          <span className="process-rail__progress" aria-hidden="true" />
          <ol className="process-rail__list">
            {processSteps.map((step) => {
              const isBuildStep = step.number === '03'

              return (
                <li
                  className={`process-step${isBuildStep ? ' process-step--build' : ''}`}
                  key={step.number}
                >
                  <span className="process-step__ghost" aria-hidden="true">
                    {step.number}
                  </span>
                  <span className="process-step__marker" aria-hidden="true">
                    {step.number}
                  </span>
                  <h3 className="process-step__title">{step.title}</h3>
                  <p className="process-step__description">{step.description}</p>
                  <div className="process-step__output">
                    <span className="mono-label">You leave with</span>
                    <p>{step.output}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
