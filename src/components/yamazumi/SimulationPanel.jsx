
import React, { useMemo, useState } from 'react';
import {
  SlidersHorizontal,
  Target,
  Clock,
  Factory,
  TrendingUp,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

import './SimulationPanel.css';

const SimulationPanel = ({
  operations = [],
  times = {},
  initialTarget = 300,
  initialTaktTime = 90,
  initialAvailableTime = 27000
}) => {

  // Simulation inputs
  const [productionTarget, setProductionTarget] = useState(initialTarget);
  const [taktTime, setTaktTime] = useState(initialTaktTime);
  const [availableTime, setAvailableTime] = useState(initialAvailableTime);

  // Find bottleneck operation
  const bottleneck = useMemo(() => {

    const validOperations = operations.map((operation) => {

      const timing = times?.[operation.name] || {};

      const va = Number(timing.va) || 0;
      const nnva = Number(timing.nnva) || 0;
      const waste = Number(timing.waste) || 0;

      return {
        name: operation.name,
        cycleTime: va + nnva + waste
      };

    }).filter((operation) => operation.cycleTime > 0);

    if (validOperations.length === 0) {
      return null;
    }

    return validOperations.reduce((slowest, current) =>
      current.cycleTime > slowest.cycleTime
        ? current
        : slowest
    );

  }, [operations, times]);

  // Simulation calculations
  const result = useMemo(() => {

    const cycleTime = bottleneck?.cycleTime || 0;

    const capacity = cycleTime > 0
      ? Math.floor(availableTime / cycleTime)
      : 0;

    const target = Number(productionTarget) || 0;

    const utilization = capacity > 0
      ? Math.round((target / capacity) * 100)
      : 0;

    const remaining = Math.max(capacity - target, 0);

    const shortage = Math.max(target - capacity, 0);

    const requiredTime = target * cycleTime;

    const timeRequired = Math.max(
      requiredTime - availableTime,
      0
    );

    const targetAchievable =
      capacity > 0 && capacity >= target;

    return {
      capacity,
      utilization,
      remaining,
      shortage,
      cycleTime,
      requiredTime,
      timeRequired,
      targetAchievable
    };

  }, [
    bottleneck,
    productionTarget,
    availableTime
  ]);

  // Reset simulation
  const handleReset = () => {
    setProductionTarget(initialTarget);
    setTaktTime(initialTaktTime);
    setAvailableTime(initialAvailableTime);
  };

  return (
    <div className="simulation-panel">

      {/* Header */}
      <div className="simulation-header">

        <div>
          <h2>
            <SlidersHorizontal size={21} />
            Production Simulation
          </h2>

          <p>
            Change production parameters and analyze estimated output.
          </p>
        </div>

        <button
          type="button"
          className="simulation-reset"
          onClick={handleReset}
        >
          <RotateCcw size={15} />
          Reset
        </button>

      </div>

      {/* Input Controls */}
      <div className="simulation-inputs">

        <div className="simulation-input-card">

          <label htmlFor="simulation-target">
            <Target size={16} />
            Production Target (Units)
          </label>

          <input
            id="simulation-target"
            type="number"
            min="0"
            value={productionTarget}
            onChange={(event) =>
              setProductionTarget(
                Math.max(0, Number(event.target.value) || 0)
              )
            }
          />

          <small>Required production quantity</small>

        </div>

        <div className="simulation-input-card">

          <label htmlFor="simulation-takt">
            <Clock size={16} />
            Takt Time (Seconds)
          </label>

          <input
            id="simulation-takt"
            type="number"
            min="1"
            value={taktTime}
            onChange={(event) =>
              setTaktTime(
                Math.max(1, Number(event.target.value) || 1)
              )
            }
          />

          <small>Customer demand pace</small>

        </div>

        <div className="simulation-input-card">

          <label htmlFor="simulation-shift">
            <Factory size={16} />
            Available Shift Time (Seconds)
          </label>

          <input
            id="simulation-shift"
            type="number"
            min="0"
            value={availableTime}
            onChange={(event) =>
              setAvailableTime(
                Math.max(0, Number(event.target.value) || 0)
              )
            }
          />

          <small>Total available production time</small>

        </div>

      </div>

      {/* Results */}
      <div className="simulation-results">

        <div className="simulation-result-card">
          <span>Estimated Capacity</span>
          <strong>{result.capacity}</strong>
          <small>Units per shift</small>
        </div>

        <div className="simulation-result-card">
          <span>Capacity Utilization</span>
          <strong>{result.utilization}%</strong>
          <small>Target / capacity</small>
        </div>

        <div className="simulation-result-card">
          <span>Remaining Capacity</span>
          <strong>{result.remaining}</strong>
          <small>Additional possible units</small>
        </div>

        <div className="simulation-result-card">
          <span>Capacity Shortage</span>
          <strong>{result.shortage}</strong>
          <small>Units below target</small>
        </div>

      </div>

      {/* Progress */}
      <div className="simulation-progress">

        <div className="simulation-progress-heading">
          <div>
            <h3>Simulated Production Utilization</h3>
            <p>Target compared with estimated capacity</p>
          </div>

          <strong>{result.utilization}%</strong>
        </div>

        <div className="simulation-progress-track">

          <div
            className={`simulation-progress-fill ${
              result.utilization > 100 ? 'danger' : 'normal'
            }`}
            style={{
              width: `${Math.min(result.utilization, 100)}%`
            }}
          />

        </div>

      </div>

      {/* Simulation Insight */}
      <div className={`simulation-insight ${
        result.targetAchievable ? 'success' : 'danger'
      }`}>

        {result.targetAchievable
          ? <TrendingUp size={19} />
          : <AlertTriangle size={19} />
        }

        <div>

          <strong>
            {result.targetAchievable
              ? 'Target is achievable'
              : 'Target may not be achievable'}
          </strong>

          <p>
            {result.targetAchievable
              ? `Estimated capacity is ${result.capacity} units against a target of ${productionTarget} units.`
              : `Estimated capacity is ${result.capacity} units. The target exceeds capacity by ${result.shortage} units.`}
          </p>

        </div>

      </div>

      {/* Bottleneck Information */}
      <div className="simulation-bottleneck">

        <h3>Simulation Constraints</h3>

        <div className="simulation-detail-row">
          <span>Bottleneck Operation</span>
          <strong>{bottleneck?.name || 'No data available'}</strong>
        </div>

        <div className="simulation-detail-row">
          <span>Bottleneck Cycle Time</span>
          <strong>{result.cycleTime} sec</strong>
        </div>

        <div className="simulation-detail-row">
          <span>Time Required for Target</span>
          <strong>{result.requiredTime.toLocaleString('en-IN')} sec</strong>
        </div>

        <div className="simulation-detail-row">
          <span>Additional Time Needed</span>
          <strong>{result.timeRequired.toLocaleString('en-IN')} sec</strong>
        </div>

        <div className="simulation-detail-row">
          <span>Simulation Takt Time</span>
          <strong>{taktTime} sec</strong>
        </div>

      </div>

      {/* Note */}
      <div className="simulation-note">
        Simulation values are temporary and do not update saved
        production plans. Capacity is estimated from the slowest
        recorded operation; actual output also depends on manpower,
        parallel work, downtime and efficiency.
      </div>

    </div>
  );
};

export default SimulationPanel;
