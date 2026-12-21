
import { ILUO } from '../../constants/iluo';
import { initials } from '../../utils/format';
import './EmployeeCard.css';

export default function EmployeeCard({ employee, counts }) {
  return (
    <article className="emp-card">

      {/* EMPLOYEE AVATAR */}
      <span className="emp-avatar">
        {initials(employee.name)}
      </span>

      {/* EMPLOYEE DETAILS */}
      <div className="emp-info">
        <h4>{employee.name}</h4>

        <p>
          {employee.id} · {employee.dept}
        </p>

        <p>
          {employee.designation} · {employee.exp} yrs · Shift {employee.shift}
        </p>
      </div>

      {/* ILUO SKILL LEVELS */}
      <div className="emp-levels">
        {['O', 'U', 'L', 'I'].map((level) => (
          <span
            key={level}
            title={ILUO[level].label}
            style={{
              background: ILUO[level].bg,
              color: ILUO[level].color
            }}
          >
            {level} {counts[level]}
          </span>
        ))}
      </div>

    </article>
  );
}
