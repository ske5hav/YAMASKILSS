
import React, { useMemo } from 'react';
import {
  AlertTriangle,
  Clock,
  TrendingUp,
  CheckCircle,
  Activity
} from 'lucide-react';

import './BottleneckAnalysis.css';

const BottleneckAnalysis = ({
  operations = [],
  times = {},
  taktTime = 90
}) => {

  // Calculate operation time
  const analysis = useMemo(() => {

    return operations.map((operation) => {

      const timing = times?.[operation.name] || {};

      const va = Number(timing.va) || 0;
      const nnva = Number(timing.nnva) || 0;
      const waste = Number(timing.waste) || 0;

      const total = va + nnva + waste;

      const difference = total - Number(taktTime || 0);

      const percentage = Number(taktTime) > 0
        ? Math.round((total / Number(taktTime)) * 100)
        : 0;

      let status = 'Within Takt';
      let risk = 'Low';

      if (total > Number(taktTime)) {
        status = 'Bottleneck';

        if (percentage >= 150) {
          risk = 'Critical';
        } else {
          risk = 'High';
        }
      } else if (percentage >= 85) {
        risk = 'Medium';
      }

      return {
        ...operation,
        va,
        nnva,
        waste,
        total,
        difference,
        percentage,
        status,
        risk
      };

    }).sort((a, b) => b.total - a.total);

  }, [operations, times, taktTime]);

  // Summary
  const summary = useMemo(() => {

    const bottlenecks = analysis.filter(
      (item) => item.status === 'Bottleneck'
    );

    const critical = analysis.filter(
      (item) => item.risk === 'Critical'
    );

    const withinTakt = analysis.filter(
      (item) => item.status === 'Within Takt'
    );

    return {
      total: analysis.length,
      bottlenecks: bottlenecks.length,
      critical: critical.length,
      withinTakt: withinTakt.length
    };

  }, [analysis]);

  const getRiskIcon = (risk) => {

    if (risk === 'Critical' || risk === 'High') {
      return <AlertTriangle size={15} />;
    }

    if (risk === 'Medium') {
      return <Activity size={15} />;
    }

    return <CheckCircle size={15} />;
  };

  return (
    <div className="bottleneck-analysis">

      {/* Header */}
      <div className="bottleneck-header">

        <div>
          <h2>
            <AlertTriangle size={21} />
            Production Bottleneck Analysis
          </h2>

          <p>
            Identify operations that exceed the production takt time.
          </p>
        </div>

        <div className="bottleneck-takt">
          <Clock size={16} />
          Takt Time: {taktTime} sec
        </div>

      </div>

      {/* Summary */}
      <div className="bottleneck-summary">

        <div className="bottleneck-summary-card">
          <span>Total Operations</span>
          <strong>{summary.total}</strong>
        </div>

        <div className="bottleneck-summary-card danger">
          <span>Bottleneck Operations</span>
          <strong>{summary.bottlenecks}</strong>
        </div>

        <div className="bottleneck-summary-card critical">
          <span>Critical Operations</span>
          <strong>{summary.critical}</strong>
        </div>

        <div className="bottleneck-summary-card success">
          <span>Within Takt</span>
          <strong>{summary.withinTakt}</strong>
        </div>

      </div>

      {/* Operation Analysis */}
      <div className="bottleneck-table-wrap">

        <table className="bottleneck-table">

          <thead>
            <tr>
              <th>Rank</th>
              <th>Operation</th>
              <th>VA</th>
              <th>NNVA</th>
              <th>Waste</th>
              <th>Cycle Time</th>
              <th>Vs Takt</th>
              <th>Risk Level</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {analysis.map((item, index) => (

              <tr key={item.id || item.name}>

                <td>
                  <span className="bottleneck-rank">
                    #{index + 1}
                  </span>
                </td>

                <td>
                  <strong>{item.name}</strong>
                </td>

                <td>{item.va} sec</td>

                <td>{item.nnva} sec</td>

                <td>{item.waste} sec</td>

                <td>
                  <strong className="bottleneck-cycle-time">
                    {item.total} sec
                  </strong>
                </td>

                <td>
                  <span className={
                    item.difference > 0
                      ? 'bottleneck-difference danger'
                      : 'bottleneck-difference success'
                  }>
                    {item.difference > 0 ? '+' : ''}
                    {item.difference} sec
                  </span>
                </td>

                <td>
                  <span className={`bottleneck-risk ${item.risk.toLowerCase()}`}>
                    {getRiskIcon(item.risk)}
                    {item.risk}
                  </span>
                </td>

                <td>
                  <span className={`bottleneck-status ${
                    item.status === 'Bottleneck'
                      ? 'danger'
                      : 'success'
                  }`}>
                    {item.status === 'Bottleneck'
                      ? 'Bottleneck'
                      : 'Within Takt'}
                  </span>
                </td>

              </tr>

            ))}

            {analysis.length === 0 && (
              <tr>
                <td colSpan="9" className="bottleneck-empty">
                  No operation data available.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

      {/* Bottleneck Insight */}
      <div className="bottleneck-insight">

        <TrendingUp size={18} />

        <div>
          <strong>Production Insight</strong>

          <p>
            {summary.bottlenecks > 0
              ? `${summary.bottlenecks} operation(s) exceed the takt time. Review their work content and capacity before increasing production output.`
              : 'All recorded operations are currently within the defined takt time.'}
          </p>
        </div>

      </div>

    </div>
  );
};

export default BottleneckAnalysis;
