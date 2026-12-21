
import React, { useMemo } from 'react';
import {
  BarChart3,
  Clock,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';

import './YamazumiChart.css';

const YamazumiChart = ({
  operations = [],
  times = {},
  taktTime = 90
}) => {

  // Convert operation timing into numeric values
  const chartData = useMemo(() => {
    return operations.map((operation, index) => {
      const timing = times?.[operation.name] || {};

      const va = Number(timing.va) || 0;
      const nnva = Number(timing.nnva) || 0;
      const waste = Number(timing.waste) || 0;

      const total = va + nnva + waste;

      return {
        id: operation.id || index,
        name: operation.name || `Operation ${index + 1}`,
        va,
        nnva,
        waste,
        total,
        bottleneck: total > Number(taktTime)
      };
    });
  }, [operations, times, taktTime]);

  // Chart summary calculations
  const summary = useMemo(() => {
    const totalVA = chartData.reduce(
      (sum, item) => sum + item.va, 0
    );

    const totalNNVA = chartData.reduce(
      (sum, item) => sum + item.nnva, 0
    );

    const totalWaste = chartData.reduce(
      (sum, item) => sum + item.waste, 0
    );

    const totalTime = totalVA + totalNNVA + totalWaste;

    return {
      totalVA,
      totalNNVA,
      totalWaste,
      totalTime,
      efficiency: totalTime
        ? Math.round((totalVA / totalTime) * 100)
        : 0,
      bottlenecks: chartData.filter(
        item => item.bottleneck
      ).length
    };
  }, [chartData]);

  // Calculate chart scale
  const maxTime = Math.max(
    Number(taktTime) || 0,
    ...chartData.map(item => item.total),
    1
  );

  const chartMax = Math.ceil(maxTime / 10) * 10;

  return (
    <div className="yamazumi-chart">

      {/* Header */}
      <div className="yamazumi-chart-header">
        <div>
          <h2>
            <BarChart3 size={21} />
            Yamazumi Analysis
          </h2>

          <p>
            Garment Production Workload Analysis
          </p>
        </div>

        <div className="yamazumi-takt-badge">
          <Clock size={16} />
          Takt Time: {taktTime} sec
        </div>
      </div>

      {/* Summary */}
      <div className="yamazumi-chart-summary">

        <div className="yamazumi-summary-card">
          <span>Total Operations</span>
          <h3>{chartData.length}</h3>
        </div>

        <div className="yamazumi-summary-card">
          <span>Value Added</span>
          <h3>{summary.totalVA} sec</h3>
        </div>

        <div className="yamazumi-summary-card">
          <span>Production Efficiency</span>
          <h3>{summary.efficiency}%</h3>
        </div>

        <div className="yamazumi-summary-card">
          <span>Bottleneck Operations</span>
          <h3>{summary.bottlenecks}</h3>
        </div>

      </div>

      {/* Legend */}
      <div className="yamazumi-chart-legend">

        <span>
          <i className="legend-va" />
          Value Added (VA)
        </span>

        <span>
          <i className="legend-nnva" />
          Necessary Non Value Added (NNVA)
        </span>

        <span>
          <i className="legend-waste" />
          Waste
        </span>

        <span>
          <i className="legend-takt" />
          Takt Time
        </span>

      </div>

      {/* Chart */}
      {chartData.length === 0 ? (

        <div className="yamazumi-chart-empty">
          <BarChart3 size={40} />

          <h3>No Operation Data Available</h3>

          <p>
            Add production operations to view the Yamazumi chart.
          </p>
        </div>

      ) : (

        <div className="yamazumi-chart-scroll">

          <div className="yamazumi-chart-area">

            {/* Y Axis */}
            <div className="yamazumi-y-axis">

              {[4, 3, 2, 1, 0].map(value => (
                <span key={value}>
                  {Math.round((chartMax / 4) * value)}
                </span>
              ))}

            </div>

            {/* Plot */}
            <div className="yamazumi-plot">

              <div className="yamazumi-grid-lines">
                {[0, 25, 50, 75, 100].map(value => (
                  <div
                    key={value}
                    className="yamazumi-grid-line"
                  />
                ))}
              </div>

              {/* Takt Line */}
              {Number(taktTime) > 0 && (
                <div
                  className="yamazumi-takt-line"
                  style={{
                    bottom: `${Math.min(
                      (Number(taktTime) / chartMax) * 100,
                      100
                    )}%`
                  }}
                >
                  <span>Takt {taktTime}s</span>
                </div>
              )}

              {/* Operation Bars */}
              <div className="yamazumi-bars">

                {chartData.map(item => (

                  <div
                    className="yamazumi-bar-group"
                    key={item.id}
                  >

                    <div className="yamazumi-bar-container">

                      <div
                        className="yamazumi-stacked-bar"
                        style={{
                          height: `${(item.total / chartMax) * 100}%`
                        }}
                        title={`${item.name}: ${item.total} sec`}
                      >

                        <div
                          className="yamazumi-bar-segment va-segment"
                          style={{
                            height: `${
                              item.total
                                ? (item.va / item.total) * 100
                                : 0
                            }%`
                          }}
                          title={`VA: ${item.va}s`}
                        />

                        <div
                          className="yamazumi-bar-segment nnva-segment"
                          style={{
                            height: `${
                              item.total
                                ? (item.nnva / item.total) * 100
                                : 0
                            }%`
                          }}
                          title={`NNVA: ${item.nnva}s`}
                        />

                        <div
                          className="yamazumi-bar-segment waste-segment"
                          style={{
                            height: `${
                              item.total
                                ? (item.waste / item.total) * 100
                                : 0
                            }%`
                          }}
                          title={`Waste: ${item.waste}s`}
                        />

                      </div>

                      <span className={`yamazumi-total-label ${
                        item.bottleneck ? 'bottleneck-label' : ''
                      }`}>
                        {item.total}s
                      </span>

                    </div>

                    <span className="yamazumi-operation-name">
                      {item.name}
                    </span>

                    {item.bottleneck && (
                      <span className="yamazumi-bottleneck-icon">
                        <AlertTriangle size={13} />
                      </span>
                    )}

                  </div>

                ))}

              </div>

            </div>

          </div>

          <div className="yamazumi-x-axis-label">
            Production Operations
          </div>

        </div>

      )}

      {/* Insight */}
      <div className="yamazumi-chart-insight">

        <TrendingUp size={18} />

        <p>
          {summary.bottlenecks > 0
            ? `${summary.bottlenecks} operation(s) exceed Takt Time. Review production workload.`
            : 'All operations are within the defined Takt Time.'}
        </p>

      </div>

    </div>
  );
};

export default YamazumiChart;
