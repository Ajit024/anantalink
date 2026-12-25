/* What goes wrong in each department today, and what changes with HospitalOS. */
const GAPS = [
  { dept: 'Wards',
    problem: 'Observations on paper — deterioration spotted late.',
    solution: 'Checks nudged on time, early warning scored instantly.' },
  { dept: 'ICU',
    problem: 'Alarms ring at an empty nurse station.',
    solution: 'The right nurse’s phone buzzes — and they acknowledge.' },
  { dept: 'Biomed',
    problem: 'Nobody is sure when a machine was last serviced.',
    solution: 'Scan its QR label to see its status, faults and service dates.' },
  { dept: 'Admin',
    problem: 'Six dashboards, six different answers.',
    solution: 'One live picture every department trusts.' },
]

export default function ProblemSolution() {
  return (
    <dl className="hp-gaps">
      {GAPS.map(g => (
        <div key={g.dept}>
          <dt>{g.dept}</dt>
          <dd><span>{g.problem}</span><strong><span className="hp-sr">With HospitalOS: </span>{g.solution}</strong></dd>
        </div>
      ))}
    </dl>
  )
}
