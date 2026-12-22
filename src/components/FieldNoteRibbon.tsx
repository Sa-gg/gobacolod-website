import { fieldNotes } from '../data/site'
import './FieldNoteRibbon.css'

const groupCount = 4

/**
 * Decorative field-note index between Services and Industries. Repeats the
 * phrase list so the scroll-linked horizontal drift never exposes a gap on
 * wide displays. Hidden from assistive technology; the same ideas live in the
 * page copy.
 */
export function FieldNoteRibbon() {
  return (
    <div className="field-note-ribbon" aria-hidden="true">
      <div className="field-note-ribbon__track">
        {Array.from({ length: groupCount }, (_, groupIndex) => (
          <div className="field-note-ribbon__group" key={groupIndex}>
            {fieldNotes.map((phrase) => (
              <span className="field-note-ribbon__item" key={phrase}>
                <span className="field-note-ribbon__mark" />
                {phrase}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
