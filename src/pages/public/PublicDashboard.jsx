

import { Link } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';

import heroImg from '../../assets/images/image.png';
import Department from '../../components/department/Department';
import Card from '../../components/common/Card';
import useMyStore from '../../hooks/useMyStore';

import { DEPARTMENTS, OPERATIONS } from '../../constants/departments';
import { ILUO, LEVELS } from '../../constants/iluo';
import { deptStats } from '../../utils/skills';

import './PublicDashboard.css';

const FEATURES = [
  ['01', 'ILUO Skills Matrix', 'Identify operator skills across Basic, Learning, Independent and Can-Train levels.'],
  ['02', 'Training Management', 'Discover skill gaps and identify employees ready to train others.'],
  ['03', 'Operator Allocation', 'Assign qualified operators to the right machines and operations.'],
  ['04', 'Yamazumi Balancing', 'Compare operation cycle times against takt time for better line balance.']
];

// REAL TIME ANALOG WATCH
const LiveClock = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const seconds = currentTime.getSeconds();
  const minutes = currentTime.getMinutes();
  const hours = currentTime.getHours() % 12;

  const secondRotation = seconds * 6;
  const minuteRotation = minutes * 6 + seconds * 0.1;
  const hourRotation = hours * 30 + minutes * 0.5;

  const time = currentTime.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  const date = currentTime.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="hero-clock-card">

      <div className="clock-top">
        <span className="clock-live-dot"></span>
        <span>LIVE SYSTEM TIME</span>
        <span className="clock-indicator">ACTIVE</span>
      </div>

      <div className="clock-main">

        {/* ANALOG WATCH */}
        <div className="analog-watch">

          <div className="watch-face">

            <div className="watch-numbers">
              <span className="watch-number n12">12</span>
              <span className="watch-number n3">3</span>
              <span className="watch-number n6">6</span>
              <span className="watch-number n9">9</span>
            </div>

            <div className="watch-brand">
              <span>YaMaSkill</span>
              <small>WORKFORCE</small>
            </div>

            {/* HOUR HAND */}
            <div
              className="watch-hand hour-hand"
              style={{
                transform: `translateX(-50%) rotate(${hourRotation}deg)`
              }}
            ></div>

            {/* MINUTE HAND */}
            <div
              className="watch-hand minute-hand"
              style={{
                transform: `translateX(-50%) rotate(${minuteRotation}deg)`
              }}
            ></div>

            {/* SECOND HAND */}
            <div
              className="watch-hand second-hand"
              style={{
                transform: `translateX(-50%) rotate(${secondRotation}deg)`
              }}
            ></div>

            <div className="watch-center"></div>

          </div>

        </div>

        {/* DIGITAL TIME AND DATE */}
        <div className="clock-details">
          <strong>{time}</strong>
          <span>{date}</span>
          <small>INDIA STANDARD TIME</small>
        </div>

      </div>

      <div className="clock-bottom">
        <span>YaMaSkill Workforce Intelligence</span>

        <span className="clock-online">
          <i></i> ONLINE
        </span>
      </div>

    </div>
  );
};

export default function PublicDashboard() {
  const { employees, scores, isAuthenticated } = useMyStore();

  const depts = useMemo(
    () =>
      DEPARTMENTS.map((d) => ({
        d,
        stats: deptStats(employees, scores, d.name)
      })),
    [employees, scores]
  );

  return (
    <main className="public-page">

      {/* HERO SECTION */}
      <section className="pub-hero">
        <div className="hero-decoration hero-decoration-one"></div>
        <div className="hero-decoration hero-decoration-two"></div>

        <div className="pub-hero-in">

          <div className="pub-copy">

            <span className="pub-pill hero-reveal">
              <span className="status-dot"></span>
              MANUFACTURING SKILLS MANAGEMENT
            </span>

            <h1 className="hero-title hero-reveal delay-1">
              Build a Skilled Workforce.
              <span> Balance Every Operation.</span>
            </h1>

            <p className="hero-description hero-reveal delay-2">
              YaMaSkill transforms manufacturing workforce data into
              actionable ILUO skill matrices, training insights and
              Yamazumi line balancing.
            </p>

            <div className="pub-cta hero-reveal delay-3">

              {isAuthenticated ? (
                <Link to="/dashboard" className="btn btn-sky btn-lg">
                  Open Dashboard <span>→</span>
                </Link>
              ) : (
                <>
                  <Link to="/signup" className="btn btn-sky btn-lg">
                    Get Started <span>→</span>
                  </Link>

                  <Link to="/login" className="btn btn-outline-light btn-lg">
                    Login
                  </Link>
                </>
              )}

            </div>

            <div className="hero-trust hero-reveal delay-4">
              <span>01 — Skills Visibility</span>
              <span>02 — Workforce Development</span>
            </div>

            {/* LIVE ANALOG WATCH */}
            <div className="hero-reveal delay-4">
              <LiveClock />
            </div>

          </div>

          <div className="pub-visual hero-reveal delay-2">

            <div className="visual-label">
              <span className="visual-dot"></span>
              WORKFORCE INTELLIGENCE
            </div>

            <div className="visual-image-frame">
              <img
                className="pub-img"
                src={heroImg}
                alt="Manufacturing skills matrix dashboard preview"
              />
            </div>

            <div className="visual-caption">
              <span>SKILLS MATRIX</span>
              <span>WORKFORCE PERFORMANCE</span>
            </div>

          </div>

        </div>
      </section>


      {/* FEATURES SECTION */}
      <section className="section">
        <div className="wrap">

          <div className="section-heading reveal-section">
            <span className="section-eyebrow">OUR CAPABILITIES</span>

            <h2 className="sec-title">
              One Platform. <span>Better Operations.</span>
            </h2>

            <p className="sec-sub">
              Everything you need to understand, develop and balance
              your manufacturing workforce.
            </p>
          </div>

          <div className="grid-4">

            {FEATURES.map(([number, title, description], index) => (
              <div
                className="feature-animate"
                key={title}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <Card hover>

                  <div className="feature-number">{number}</div>

                  <h3>{title}</h3>

                  <p className="muted">{description}</p>

                  <span className="feature-line"></span>

                </Card>
              </div>
            ))}

          </div>

        </div>
      </section>


      {/* HOW YAMASKILL WORKS */}
      <section className="section workflow-section">
        <div className="wrap">

          <div className="section-heading reveal-section">
            <span className="section-eyebrow">
              HOW THE SYSTEM WORKS
            </span>

            <h2 className="sec-title">
              <span>From Skills to Production Performance.</span>
            </h2>

            <p className="sec-sub">
              See how YaMaSkill connects employee skills, training,
              operator allocation and line balancing.
            </p>
          </div>

          <div className="workflow-container">

            {[
              {
                number: "01",
                title: "Employee & Skills",
                desc: "Add employees, departments and their operation skills.",
                output: "Employee Skill Data",
                icon: "👥"
              },
              {
                number: "02",
                title: "ILUO Skills Matrix",
                desc: "Evaluate every employee using four skill levels.",
                output: "Skill Level & Skill Gaps",
                icon: "📊"
              },
              {
                number: "03",
                title: "Training Management",
                desc: "Identify skill gaps and plan employee development.",
                output: "Training Progress",
                icon: "🎯"
              },
              {
                number: "04",
                title: "Operator Allocation",
                desc: "Assign trained and qualified employees to operations.",
                output: "Operator Assignment",
                icon: "⚙️"
              },
              {
                number: "05",
                title: "Yamazumi Balancing",
                desc: "Compare operation workload with available takt time.",
                output: "Line Balance Insights",
                icon: "📈"
              }
            ].map((step, index) => (

              <div
                className="workflow-step"
                key={step.number}
                style={{ animationDelay: `${index * 250}ms` }}
              >

                <div className="workflow-card">

                  <div className="workflow-top">
                    <span className="workflow-number">
                      {step.number}
                    </span>

                    <span className="workflow-icon">
                      {step.icon}
                    </span>
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.desc}</p>

                  <div className="workflow-output">
                    <span>OUTPUT</span>
                    <strong>{step.output}</strong>
                  </div>

                </div>

                {index !== 4 && (
                  <div className="workflow-connector">
                    <div className="connector-line"></div>
                    <span className="connector-arrow">↓</span>
                  </div>
                )}

              </div>

            ))}

          </div>

          <div className="workflow-result">
            <span className="result-pulse"></span>

            <div>
              <strong>Connected Workforce Intelligence</strong>
              <p>
                Skills data helps guide training, allocation and
                workforce performance decisions.
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* DEPARTMENT OVERVIEW */}
      <section className="section alt">
        <div className="wrap">

          <div className="section-heading reveal-section">
            <span className="section-eyebrow">WORKFORCE OVERVIEW</span>

            <h2 className="sec-title">
              Department Skill Overview
            </h2>

            <p className="muted sec-sub">
              {employees.length} Employees
              <span> / </span>
              {DEPARTMENTS.length} Departments
              <span> / </span>
              {OPERATIONS.length} Operations
            </p>
          </div>

          <div className="grid-3">
            {depts.map(({ d, stats }, index) => (
              <div
                className="department-animate"
                key={d.name}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Department
                  name={d.name}
                  stats={stats}
                />
              </div>
            ))}
          </div>

          <div className="legend reveal-section">

            <span className="legend-title">ILUO LEVELS</span>

            {LEVELS.map((l) => (
              <span key={l} className="legend-item">
                <b
                  style={{
                    background: ILUO[l].bg,
                    color: ILUO[l].color
                  }}
                >
                  {l}
                </b>
                {ILUO[l].label}
              </span>
            ))}

          </div>

        </div>
      </section>


      {/* CTA SECTION */}
      <section className="section">
        <div className="wrap">

          <div className="cta-band">

            <div className="cta-content">
              <span className="section-eyebrow">
                TAKE CONTROL OF YOUR WORKFORCE
              </span>

              <h2>
                Better Skills. Better Balance.
                <span> Better Production.</span>
              </h2>

              <p>
                Start building a smarter and more capable manufacturing team.
              </p>

              <Link
                to={isAuthenticated ? '/dashboard' : '/signup'}
                className="btn btn-sky btn-lg"
              >
                {isAuthenticated ? 'Go to Dashboard →' : 'Create Your Account →'}
              </Link>
            </div>

            <div className="cta-decoration">YM</div>

          </div>

        </div>
      </section>

    </main>
  );
}
