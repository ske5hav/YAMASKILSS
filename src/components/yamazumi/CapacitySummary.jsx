
import React, { useMemo } from 'react';
import {
  Factory,
  Target,
  TrendingUp,
  PackageCheck,
  Clock,
  AlertTriangle
} from 'lucide-react';

import './CapacitySummary.css';

const CapacitySummary = ({
  operations = [],
  times = {},
  taktTime = 90,
  availableTime = 27000,
  productionTarget = 300
}) => {

  // Calculate operation cycle times
  const operationData = useMemo(() => {

    return operations.map((operation) => {

      const timing = times?.[operation.name] || {};

      const va = Number(timing.va) || 0;
      const nnva = Number(timing.nnva) || 0;
      const waste = Number(timing.waste) || 0;

      const cycleTime = va + nnva + waste;

      return {
        ...operation,
        cycleTime
      };

    });

  }, [operations, times]);

  // Calculate production capacity
  const summary = useMemo(() => {

    const validOperations = operationData.filter(
      (operation) => operation.cycleTime > 0
    );

    const bottleneckOperation = validOperations.length > 0
      ? validOperations.reduce((slowest, current) =>
          current.cycleTime > slowest.cycleTime
            ? current
            : slowest
        )
      : null;

    const bottleneckCycleTime =
      bottleneckOperation?.cycleTime || 0;

    const availableSeconds = Math.max(
      Number(availableTime) || 0,
      0
    );

    const capacity = bottleneckCycleTime > 0
      ? Math.floor(availableSeconds / bottleneckCycleTime)
      : 0;

    const target = Math.max(
      Number(productionTarget) || 0,
      0
    );

    const utilization = capacity > 0
      ? Math.round((target / capacity) * 100)
      : 0;

    const remainingCapacity = Math.max(
      capacity - target,
      0
    );

    const targetGap = Math.max(
      target - capacity,
      0
    );

    return {
      capacity,
      target,
      utilization,
      remainingCapacity,
      targetGap,
      bottleneckOperation,
      bottleneckCycleTime,
      availableSeconds
    };

  }, [
    operationData,
    availableTime,
    productionTarget
  ]);

  const capacityStatus =
    summary.capacity === 0
      ? 'No Data'
      : summary.capacity >= summary.target
        ? 'Target Achievable'
        : 'Capacity Shortage';

  return (
    <div className="capacity-summary">

      {/* Header */}
      <div className="capacity-header">

        <div>
          <h2>
            <Factory size={21} />
            Production Capacity Analysis
          </h2>

          <p>
            Estimated production output and capacity utilization
          </p>
        </div>

        <span className={`capacity-status ${
          summary.capacity === 0
            ? 'nodata'
            : summary.capacity >= summary.target
              ? 'success'
              : 'danger'
        }`}>
          {capacityStatus}
        </span>

      </div>

      {/* Main Cards */}
      <div className="capacity-cards">

        <div className="capacity-card">

          <div className="capacity-card-icon">
            <Target size={19} />
          </div>

          <span>Production Target</span>

          <strong>
            {summary.target.toLocaleString('en-IN')}
          </strong>

          <small>Units per shift</small>

        </div>

        <div className="capacity-card">

          <div className="capacity-card-icon">
            <Factory size={19} />
          </div>

          <span>Estimated Capacity</span>

          <strong>
            {summary.capacity.toLocaleString('en-IN')}
          </strong>

          <small>Units per shift</small>

        </div>

        <div className="capacity-card">

          <div className="capacity-card-icon">
            <TrendingUp size={19} />
          </div>

          <span>Capacity Utilization</span>

          <strong>{summary.utilization}%</strong>

          <small>Target / estimated capacity</small>

        </div>

        <div className="capacity-card">

          <div className="capacity-card-icon">
            <PackageCheck size={19} />
          </div>

          <span>Remaining Capacity</span>

          <strong>
            {summary.remainingCapacity.toLocaleString('en-IN')}
          </strong>

          <small>Additional units possible</small>

        </div>

      </div>

      {/* Utilization */}
      <div className="capacity-utilization">

        <div className="capacity-utilization-heading">

          <div>
            <h3>Production Capacity Utilization</h3>
            <p>
              Target compared with estimated production capacity
            </p>
          </div>

          <strong>{summary.utilization}%</strong>

        </div>

        <div className="capacity-progress-track">

          <div
            className={`capacity-progress-fill ${
              summary.utilization > 100
                ? 'over'
                : 'normal'
            }`}
            style={{
              width: `${Math.min(summary.utilization, 100)}%`
            }}
          />

        </div>

        <div className="capacity-progress-labels">
          <span>0%</span>
          <span>100% Capacity</span>
        </div>

      </div>

      {/* Production Details */}
      <div className="capacity-details">

        <div className="capacity-detail-card">

          <div className="capacity-detail-heading">
            <Clock size={17} />
            <strong>Shift Information</strong>
          </div>

          <div className="capacity-detail-row">
            <span>Available Shift Time</span>
            <strong>{summary.availableSeconds.toLocaleString('en-IN')} sec</strong>
          </div>

          <div className="capacity-detail-row">
            <span>Takt Time</span>
            <strong>{taktTime} sec</strong>
          </div>

          <div className="capacity-detail-row">
            <span>Bottleneck Cycle Time</span>
            <strong>{summary.bottleneckCycleTime} sec</strong>
          </div>

        </div>

        <div className="capacity-detail-card">

          <div className="capacity-detail-heading">
            <AlertTriangle size={17} />
            <strong>Production Constraint</strong>
          </div>

          <div className="capacity-bottleneck-name">
            {summary.bottleneckOperation?.name || 'No operation data'}
          </div>

          <p>
            {summary.bottleneckOperation
              ? 'This is the slowest recorded operation and is used as a simplified line-capacity estimate.'
              : 'Add operation time data to calculate estimated production capacity.'}
          </p>

          {summary.targetGap > 0 && (
            <div className="capacity-shortage-message">
              Estimated capacity is short by {summary.targetGap} units
              against the production target.
            </div>
          )}

        </div>

      </div>

      {/* Note */}
      <div className="capacity-note">
        <AlertTriangle size={16} />

        <p>
          This is a simplified theoretical estimate based on the
          slowest operation. Actual line capacity also depends on
          manpower, operator allocation, efficiency, downtime,
          machine availability and production losses.
        </p>

      </div>

    </div>
  );
};

export default CapacitySummary;
