
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import YamazumiCardboard from '../../../components/yamazumi/YamazumiCardboard';
import YamazumiChart from '../../../components/yamazumi/YamazumiChart';
import OperatorWorkload from '../../../components/yamazumi/OperatorWorkload';
import BottleneckAnalysis from '../../../components/yamazumi/BottleneckAnalysis';
import CapacitySummary from '../../../components/yamazumi/CapacitySummary';
import SimulationPanel from '../../../components/yamazumi/SimulationPanel';

import Card from '../../../components/common/Card';
import useMyStore from '../../../hooks/useMyStore';

import { DEPARTMENT_NAMES, OPERATIONS } from '../../../constants/departments';
import { allocationCounts, opLoad, taktOf } from '../../../utils/skills';

import './Yamazumi.css';

export default function Yamazumi() {
  const {
    employees,
    scores,
    times,
    allocation,
    takt
  } = useMyStore();

  const [dept, setDept] = useState('All');

  // Production takt time
  const t = taktOf(takt);

  // Operator allocation count
  const counts = useMemo(
    () => allocationCounts(allocation),
    [allocation]
  );

  // Department-wise operation filtering
  const ops = useMemo(
    () =>
      OPERATIONS.filter(
        (operation) => dept === 'All' || operation.dept === dept
      ),
    [dept]
  );

  // Department-wise employee filtering
  const filteredEmployees = useMemo(
    () =>
      employees.filter(
        (employee) => dept === 'All' || employee.dept === dept
      ),
    [employees, dept]
  );

  // Workload summary
  const summary = useMemo(() => {
    const s = {
      Overloaded: 0,
      Underloaded: 0,
      Balanced: 0,
      'No operator': 0
    };

    ops.forEach((operation) => {
      s[
        opLoad(
          times[operation.name],
          counts[operation.name] || 0,
          t
        ).status
      ]++;
    });

    return s;
  }, [ops, times, counts, t]);

  return (
    <div className="wrap yz">

      {/* PAGE HEADER */}
      <div className="yz-head">
        <div>
          <h1>Garment Production Yamazumi Analysis</h1>

          <p className="muted">
            Analyze garment production operation cycle time per operator
            against production takt time ({t.toFixed(0)} sec).
          </p>
        </div>

        <Link
          to="/yamazumi/input"
          className="btn btn-sky btn-sm"
        >
          Edit Production Times & Allocation
        </Link>
      </div>

      {/* PRODUCTION WORKLOAD SUMMARY */}
      <div className="yz-kpis">
        {[
          ['Production Takt Time', `${t.toFixed(0)} sec`],
          ['Balanced Operations', summary.Balanced],
          ['Overloaded Operations', summary.Overloaded],
          ['Underloaded Operations', summary.Underloaded]
        ].map(([label, value]) => (
          <Card key={label} className="kpi">
            <div className="kpi-v">{value}</div>
            <div className="kpi-l">{label}</div>
          </Card>
        ))}
      </div>

      {/* DEPARTMENT FILTER */}
      <div className="chips">
        {['All', ...DEPARTMENT_NAMES].map((department) => (
          <button
            key={department}
            type="button"
            className={`chip ${dept === department ? 'on' : ''}`}
            onClick={() => setDept(department)}
            aria-pressed={dept === department}
          >
            {department}
          </button>
        ))}
      </div>

      {/* YAMAZUMI OPERATION CARDS */}
      <section className="yz-section">
        <h2>Operation Workload Overview</h2>

        <div className="yz-grid">
          {ops.map((operation) => (
            <YamazumiCardboard
              key={operation.id}
              op={operation}
              times={times[operation.name]}
              operators={counts[operation.name] || 0}
              takt={t}
            />
          ))}

          {ops.length === 0 && (
            <p className="muted">
              No garment production operations found for this department.
            </p>
          )}
        </div>
      </section>

      {/* YAMAZUMI CHART */}
      <section className="yz-section">
        <h2>Production Yamazumi Chart</h2>

        <YamazumiChart
          operations={ops}
          times={times}
          taktTime={t}
        />
      </section>

      {/* OPERATOR WORKLOAD */}
      <section className="yz-section">
        <h2>Operator Workload Analysis</h2>

        <OperatorWorkload
          employees={filteredEmployees}
          operations={ops}
          allocation={allocation}
          times={times}
          scores={scores}
          availableTime={27000}
        />
      </section>

      {/* BOTTLENECK ANALYSIS */}
      <section className="yz-section">
        <h2>Production Bottleneck Analysis</h2>

        <BottleneckAnalysis
          operations={ops}
          times={times}
          taktTime={t}
        />
      </section>

      {/* CAPACITY SUMMARY */}
      <section className="yz-section">
        <h2>Production Capacity Summary</h2>

        <CapacitySummary
          operations={ops}
          times={times}
          taktTime={t}
          availableTime={27000}
          productionTarget={300}
        />
      </section>

      {/* PRODUCTION SIMULATION */}
      <section className="yz-section">
        <h2>Production What-If Simulation</h2>

        <SimulationPanel
          operations={ops}
          times={times}
          initialTarget={300}
          initialTaktTime={t}
          initialAvailableTime={27000}
        />
      </section>

    </div>
  );
}
