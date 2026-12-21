
import React from 'react';
import {
  BarChart3,
  Clock3,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

import './WorkloadChart.css';

const WorkloadChart = ({
  operations = [],
  times = {},
  takt = { available: 27000, demand: 300 },
}) => {

  // Calculate Production Takt Time
  const taktTime = takt.demand > 0
    ? takt.available / takt.demand
    : 0;

  // Prepare garment production workload data
  const workloadData = operations.map((operation) => {
    const time = times[operation.name] || {
      va: 0,
      nnva: 0,
      waste: 0,
    };

    const va = Number(time.va) || 0;
    const nnva = Number(time.nnva) || 0;
    const waste = Number(time.waste) || 0;

    const total = va + nnva + waste;

    return {
      id: operation.id,
      name: operation.name,
      dept: operation.dept,
      va,
      nnva,
      waste,
      total,
      isOverTakt: taktTime > 0 && total > taktTime,
    };
  });

  // Maximum cycle time for chart scaling
  const maxTime = Math.max(
    taktTime,
    ...workloadData.map((item) => item.total),
    1
  );

  // Production workload summary calculations
  const totalOperations = workloadData.length;

  const overTaktCount = workloadData.filter(
    (item) => item.isOverTakt
  ).length;

  const balancedCount = totalOperations - overTaktCount;

  const averageCycleTime = totalOperations
    ? workloadData.reduce((sum, item) => sum + item.total, 0) /
      totalOperations
    : 0;

  const formatTime = (value) => `${Math.round(value)} sec`;

  return (
    <div className="workload-chart">

      {/* Header */}
      <div className="workload-chart-header">

        <div>
          <div className="workload-chart-title">
            <BarChart3 size={20} />
            <h3>Garment Production Workload Analysis</h3>
          </div>

          <p>
            Operation-wise garment production cycle time compared with production takt time.
          </p>
        </div>

        <div className="workload-takt-badge">
          <Clock3 size={15} />
          Takt: {formatTime(taktTime)}
        </div>

      </div>

      {/* Production Workload Summary */}
      <div className="workload-summary">

        <div className="workload-summary-card">
          <span>Total Production Operations</span>
          <strong>{totalOperations}</strong>
        </div>

        <div className="workload-summary-card">
          <span>Average Cycle Time</span>
          <strong>{formatTime(averageCycleTime)}</strong>
        </div>

        <div className="workload-summary-card balanced">
          <span>Within Takt</span>
          <strong>{balancedCount}</strong>
        </div>

        <div className="workload-summary-card overloaded">
          <span>Over Takt</span>
          <strong>{overTaktCount}</strong>
        </div>

      </div>

      {/* Workload Legend */}
      <div className="workload-legend">
        <span><i className="legend-va" /> Value Added (VA)</span>
        <span><i className="legend-nnva" /> Necessary Non-Value Added</span>
        <span><i className="legend-waste" /> Production Waste</span>
        <span><i className="legend-takt" /> Production Takt Time</span>
      </div>

      {/* Production Workload Chart */}
      <div className="workload-chart-body">

        {workloadData.length === 0 ? (

          <div className="workload-empty">
            <BarChart3 size={35} />
            <h4>No Production Workload Data</h4>
            <p>Add garment production operations and cycle time data to view the workload chart.</p>
          </div>

        ) : (

          workloadData.map((item) => {

            const vaWidth = (item.va / maxTime) * 100;
            const nnvaWidth = (item.nnva / maxTime) * 100;
            const wasteWidth = (item.waste / maxTime) * 100;
            const taktPosition = (taktTime / maxTime) * 100;

            return (
              <div className="workload-operation" key={item.id}>

                {/* Operation Information */}
                <div className="workload-operation-info">

                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.dept}</span>
                  </div>

                  <div className="workload-operation-time">
                    <strong>{formatTime(item.total)}</strong>

                    {item.isOverTakt ? (
                      <span className="over-takt-label">
                        <AlertTriangle size={12} />
                        Over Takt
                      </span>
                    ) : (
                      <span className="within-takt-label">
                        <CheckCircle2 size={12} />
                        Within Takt
                      </span>
                    )}
                  </div>

                </div>

                {/* Cycle Time Workload Bar */}
                <div className="workload-bar-container">

                  <div className="workload-bar">

                    <div
                      className="workload-bar-va"
                      style={{ width: `${vaWidth}%` }}
                      title={`VA: ${formatTime(item.va)}`}
                    />

                    <div
                      className="workload-bar-nnva"
                      style={{ width: `${nnvaWidth}%` }}
                      title={`NNVA: ${formatTime(item.nnva)}`}
                    />

                    <div
                      className="workload-bar-waste"
                      style={{ width: `${wasteWidth}%` }}
                      title={`Waste: ${formatTime(item.waste)}`}
                    />

                  </div>

                  {/* Takt Time Reference Line */}
                  <div
                    className="workload-takt-line"
                    style={{ left: `${taktPosition}%` }}
                  />

                </div>

                {/* Cycle Time Breakdown */}
                <div className="workload-time-breakdown">
                  <span>VA: {formatTime(item.va)}</span>
                  <span>NNVA: {formatTime(item.nnva)}</span>
                  <span>Waste: {formatTime(item.waste)}</span>
                </div>

              </div>
            );
          })

        )}

      </div>

      {/* Footer */}
      <div className="workload-chart-footer">
        <span>
          <i className="legend-takt" />
          Vertical marker represents Production Takt Time ({formatTime(taktTime)})
        </span>

        <span>
          Total Cycle Time = VA + NNVA + Waste
        </span>
      </div>

    </div>
  );
};

export default WorkloadChart;