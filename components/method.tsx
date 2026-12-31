import { SectionHeading } from './section-heading';
import { stages } from '@/content/teaching';

const lit = { teacher: 'lit', both: 'lit', children: '' } as const;
const litChildren = { teacher: '', both: 'lit', children: 'lit' } as const;

function Leading() {
  return <span className="visually-hidden"> (leading)</span>;
}

/** Set out like a lesson plan. Daylight falls on whoever leads the stage. */
export function Method() {
  return (
    <div className="method">
      <SectionHeading
        id="teaching-title"
        title="How a lesson runs"
        note="Every lesson moves through six stages. The light falls on whoever is leading."
      />
      <table className="page">
        <thead>
          <tr>
            <th scope="col">Stage</th>
            <th scope="col">Mahmoud</th>
            <th scope="col">The children</th>
          </tr>
        </thead>
        <tbody>
          {stages.map((stage, index) => (
            <tr key={stage.name}>
              <th scope="row">
                <span aria-hidden="true">{index + 1}</span>
                {stage.name}
              </th>
              <td className={lit[stage.lead]} data-label="Mahmoud">
                <p>
                  {stage.teacher}
                  {stage.lead === 'teacher' ? <Leading /> : null}
                </p>
              </td>
              <td className={litChildren[stage.lead]} data-label="The children">
                <p>
                  {stage.children}
                  {stage.lead === 'children' ? <Leading /> : null}
                </p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
