
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import Card from '../../components/common/Card';
import Department from '../../components/department/Department';
import Workload from '../../components/workload/Workload';
import EmployeeCard from '../../components/employee/EmployeeCard';

import useMyStore from '../../hooks/useMyStore';

import {
  allocationCounts,
  deptStats,
  empCounts,
  levelOf,
  opStats,
  scoreKey
} from '../../utils/skills';

import {
  fmtDate,
  fmtTime,
  greeting
} from '../../utils/format';

import './Dashboard.css';


// =====================================
// LIVE CLOCK
// =====================================

function Clock() {
  const [time, setTime] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      setTime(Date.now());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="dash-clock">
      <span className="clock-dot"></span>
      <span>{fmtTime(time)}</span>
    </div>
  );
}


// =====================================
// KPI CARD
// =====================================

function StatCard({ icon, value, label, note, type }) {
  return (
    <Card hover className={`stat-card ${type || ''}`}>
      <div className="stat-top">
        <span className="stat-icon">{icon}</span>
        <span className="stat-indicator"></span>
      </div>

      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>

      {note && <div className="stat-note">{note}</div>}
    </Card>
  );
}


// =====================================
// OPERATOR SKILL DISTRIBUTION
// =====================================

function SkillDistribution({ levels, total }) {
  const items = [
    { key: 'I', label: 'Instructor Required', color: '#D71920' },
    { key: 'L', label: 'Learning Level', color: '#E58B35' },
    { key: 'U', label: 'Independent Operator', color: '#3478D4' },
    { key: 'O', label: 'Trainer / Expert', color: '#16A36A' }
  ];

  return (
    <Card
      title="Operator Skill Distribution"
      subtitle="Garment manufacturing operation skill assessment"
      className="skill-distribution-card"
    >
      <div className="skill-total">
        <div>
          <strong>{total}</strong>
          <span>Total skill assessments</span>
        </div>

        <span className="skill-total-icon">📊</span>
      </div>

      <div className="skill-progress">
        {items.map((item) => {
          const count = levels[item.key] || 0;

          const percent = total
            ? Math.round((count / total) * 100)
            : 0;

          return (
            <div className="skill-level" key={item.key}>
              <div className="skill-level-info">
                <span>
                  <i style={{ background: item.color }}></i>
                  {item.label}
                </span>

                <strong>
                  {count} ({percent}%)
                </strong>
              </div>

              <div className="skill-track">
                <div
                  className="skill-fill"
                  style={{
                    width: `${percent}%`,
                    background: item.color
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}


// =====================================
// QUICK ACTION
// =====================================

function QuickAction({ icon, title, description, to }) {
  return (
    <Link to={to} className="quick-action">
      <span className="quick-action-icon">{icon}</span>

      <span className="quick-action-content">
        <strong>{title}</strong>
        <small>{description}</small>
      </span>

      <span className="quick-arrow">→</span>
    </Link>
  );
}


// =====================================
// MAIN DASHBOARD
// =====================================

export default function Dashboard() {

  // All dashboard data comes from the central ERP Store

  const {
    user,
    employees = [],
    departments = [],
    operations = [],
    scores = {},
    allocation = {}
  } = useMyStore();


  // =====================================
  // DASHBOARD CALCULATIONS
  // =====================================

  const data = useMemo(() => {

    let I = 0;
    let L = 0;
    let U = 0;
    let O = 0;

    Object.values(scores).forEach((score) => {
      const level = levelOf(score);

      if (level === 'I') I++;
      else if (level === 'L') L++;
      else if (level === 'U') U++;
      else if (level === 'O') O++;
    });

    const total = I + L + U + O;

    const counts = allocationCounts(allocation);


    // PRODUCTION OPERATION WORKLOAD

    const work = operations.map((op) => {

      const allocated = counts[op.name] || 0;

      const qa = employees.filter((employee) =>
        allocation[employee.id] === op.name &&
        ['U', 'O'].includes(
          levelOf(scores[scoreKey(employee.id, op.name)])
        )
      ).length;

      return {
        op,
        allocated,
        qa,
        gap: op.required - allocated
      };

    })
      .sort((a, b) => b.gap - a.gap)
      .slice(0, 6);


    // TOP SKILLED PRODUCTION OPERATORS

    const trainers = employees
      .map((employee) => ({
        e: employee,
        c: empCounts(scores, employee.id)
      }))
      .sort((a, b) =>
        b.c.O - a.c.O || b.e.exp - a.e.exp
      )
      .slice(0, 6);


    // PRODUCTION OPERATION SKILL GAPS

    const gaps = operations.filter((operation) =>
      opStats(employees, scores, operation.name).qualified <
      operation.required
    ).length;


    // OPERATOR SKILL COVERAGE

    const coverage = total
      ? Math.round(((U + O) / total) * 100)
      : 0;


    return {
      total,
      I,
      L,
      U,
      O,
      coverage,
      training: I + L,
      trainerCount: O,
      work,
      trainers,
      gaps
    };

  }, [employees, departments, operations, scores, allocation]);


  // =====================================
  // GARMENT MANUFACTURING KPI STATISTICS
  // =====================================

  const stats = [
    {
      icon: '👥',
      value: employees.length,
      label: 'Total Operators',
      note: 'Registered production workforce',
      type: 'stat-red'
    },
    {
      icon: '🏭',
      value: departments.length,
      label: 'Production Departments',
      note: 'Garment manufacturing departments',
      type: 'stat-grey'
    },
    {
      icon: '⚙️',
      value: operations.length,
      label: 'Production Operations',
      note: 'Garment production processes',
      type: 'stat-grey'
    },
    {
      icon: '✅',
      value: `${data.coverage}%`,
      label: 'Operator Skill Coverage',
      note: 'Independent + Expert level',
      type: 'stat-green'
    },
    {
      icon: '🎓',
      value: data.training,
      label: 'Training Requirements',
      note: 'Instructor Required + Learning level',
      type: 'stat-orange'
    },
    {
      icon: '⚠️',
      value: data.gaps,
      label: 'Operator Shortage',
      note: 'Operations below required manpower',
      type: 'stat-red'
    }
  ];


  const firstName = user?.name?.split(' ')[0] || 'User';


  // =====================================
  // DASHBOARD UI
  // =====================================

  return (
    <main className="wrap dash">

      {/* WELCOME HEADER */}

      <section className="welcome">

        <div className="welcome-content">

          <span className="dash-eyebrow">
            GARMENT MANUFACTURING MANAGEMENT SYSTEM
          </span>

          <h1>
            {greeting()}, <span>{firstName}!</span>
          </h1>

          <p className="welcome-date">
            {fmtDate(Date.now(), {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </p>

          <p className="welcome-user">
            {user?.email}
          </p>

        </div>

        <div className="welcome-right">

          <Clock />

          <div className="welcome-actions">

            <Link
              to="/skills-matrix"
              className="btn btn-light btn-sm"
            >
              Operator Skills →
            </Link>

            <Link
              to="/yamazumi"
              className="btn btn-outline-light btn-sm"
            >
              Line Balancing →
            </Link>

          </div>

        </div>

      </section>


      {/* PRODUCTION WORKFORCE OVERVIEW */}

      <section className="dashboard-section">

        <div className="dash-section-heading">

          <div>
            <span className="dash-eyebrow">WORKFORCE OVERVIEW</span>
            <h2>Production Workforce Overview</h2>
            <p>
              Monitor operators, production departments and skill availability.
            </p>
          </div>

          <span className="live-status">
            <i></i> Workforce Summary
          </span>

        </div>

        <div className="stat-grid">

          {stats.map((stat, index) => (
            <div
              className="stat-animate"
              key={stat.label}
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              <StatCard {...stat} />
            </div>
          ))}

        </div>

      </section>


      {/* SKILLS & QUICK ACTIONS */}

      <section className="dashboard-section">

        <div className="dashboard-insights">

          <SkillDistribution
            levels={{
              I: data.I,
              L: data.L,
              U: data.U,
              O: data.O
            }}
            total={data.total}
          />

          <Card
            title="Production Quick Access"
            subtitle="Access important garment manufacturing modules"
            className="quick-access-card"
          >

            <div className="quick-action-list">

              <QuickAction
                icon="📊"
                title="Operator Skills Matrix"
                description="Check operator skills for each operation"
                to="/skills-matrix"
              />

              <QuickAction
                icon="📈"
                title="Yamazumi Analysis"
                description="Analyze operation time and line balancing"
                to="/yamazumi"
              />

            </div>

          </Card>

        </div>

      </section>


      {/* DEPARTMENT OVERVIEW */}

      <section className="dashboard-section">

        <div className="dash-section-heading">

          <div>
            <span className="dash-eyebrow">PRODUCTION STRUCTURE</span>
            <h2>Production Department Overview</h2>
            <p>
              Review skill performance across garment manufacturing departments.
            </p>
          </div>

        </div>

        <div className="grid-3 department-grid">

          {departments.map((department, index) => (

            <div
              className="department-animate"
              key={department.name}
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >

              <Department
                name={department.name}
                supervisor={department.supervisor}
                stats={deptStats(
                  employees,
                  scores,
                  department.name
                )}
              />

            </div>

          ))}

          {departments.length === 0 && (
            <p className="empty-state">
              No production departments available. Add departments to get started.
            </p>
          )}

        </div>

      </section>


      {/* OPERATION WORKLOAD & TRAINERS */}

      <section className="dashboard-section">

        <div className="dash-section-heading">

          <div>
            <span className="dash-eyebrow">PRODUCTION PERFORMANCE</span>
            <h2>Operation & Operator Performance</h2>
            <p>
              Monitor operator availability, skill shortages and experienced operators.
            </p>
          </div>

        </div>

        <div className="two dashboard-two">

          <Card
            title="Operation Manpower Status"
            subtitle="Operations with the highest operator shortage"
          >

            {data.work.length > 0 ? (

              <div className="workload-list">

                {data.work.map((item) => (
                  <Workload
                    key={item.op.id}
                    op={item.op}
                    allocated={item.allocated}
                    qualifiedAllocated={item.qa}
                  />
                ))}

              </div>

            ) : (

              <p className="empty-state">
                No production operation data available.
              </p>

            )}

          </Card>


          <Card
            title="Top Skilled Operators"
            subtitle="Operators with the highest number of expert-level skills"
          >

            {data.trainers.length > 0 ? (

              <div className="stack trainer-list">

                {data.trainers.map(({ e, c }) => (
                  <EmployeeCard
                    key={e.id}
                    employee={e}
                    counts={c}
                  />
                ))}

              </div>

            ) : (

              <p className="empty-state">
                No operator records available.
              </p>

            )}

          </Card>

        </div>

      </section>


      {/* BOTTOM SUMMARY */}

      <section className="dashboard-bottom">

        <div>

          <span className="dash-eyebrow">
            GARMENT MANUFACTURING WORKFORCE SYSTEM
          </span>

          <h2>
            Skilled Operators. <span>Better Production.</span>
          </h2>

          <p>
            Improve garment manufacturing performance through operator skill
            assessment, systematic training and intelligent manpower allocation.
          </p>

        </div>

        <Link
          to="/skills-matrix"
          className="btn btn-sky btn-lg"
        >
          Explore Operator Skills →
        </Link>

      </section>

    </main>
  );
}
