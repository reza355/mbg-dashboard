import React, { useState, useEffect } from 'react';
import { mockBriefData } from '../data/mockData';

function Dashboard({ briefData }) {
  const [data, setData] = useState(mockBriefData);

  useEffect(() => {
    if (briefData) {
      setData(briefData);
    }
  }, [briefData]);

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '500', margin: '0 0 0.25rem' }}>
              {data.title}
            </h1>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: '0' }}>
              {data.subtitle}
            </p>
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', textAlign: 'right' }}>
            <div>{data.dateRange}</div>
            <div>Last updated: {data.lastUpdated}</div>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="kpi-grid">
          {data.kpis.map((kpi, idx) => (
            <div key={idx} className="kpi-card">
              <div className="kpi-label">{kpi.label}</div>
              <div className="kpi-value">{kpi.value}</div>
              <div className={`kpi-change ${kpi.trend}`}>
                {kpi.change}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Economic Context */}
      <div className="card">
        <h2 className="card-title">Economic context: What's happening with program costs</h2>
        
        <div style={{ background: 'var(--color-warning-light)', border: '1px solid var(--color-border)', borderRadius: '6px', padding: '1rem', marginBottom: '1.5rem', color: 'var(--color-warning)' }}>
          <p style={{ fontWeight: '500', margin: '0 0 0.5rem', fontSize: '12px' }}>⚠️ Price pressure impact</p>
          <p style={{ fontSize: '12px', margin: '0', lineHeight: '1.5' }}>
            Food inflation has jumped to 7.2% YoY. Rice +8.5%, eggs +11.2%, fish +9.8%. Budget frozen at last year's allocation. This explains budget fairness criticism—our per-meal cost hasn't increased, but commodity costs have. We're cutting something or running thin in supplies.
          </p>
        </div>

        <div className="kpi-grid" style={{ marginBottom: '1.5rem' }}>
          {data.commodityPrices.map((item, idx) => (
            <div key={idx} className="kpi-card">
              <div className="kpi-label">{item.name}</div>
              <div className="kpi-value">{item.price}</div>
              <div className={`kpi-change ${item.trend}`}>{item.change}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Operational Problems */}
      <div className="card">
        <h2 className="card-title">Operational problems: Where the program is struggling</h2>
        
        {data.problemRegions.map((region, idx) => (
          <div key={idx} className={`narrative-block ${region.severity}`}>
            <p style={{ fontSize: '12px', fontWeight: '500', margin: '0 0 0.5rem', color: 'var(--color-text-primary)' }}>
              {region.severity === 'danger' ? '🔴' : region.severity === 'warning' ? '⚠️' : '✓'} {region.name}
            </p>
            <p className="narrative-text">{region.description}</p>
            <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '0.5rem', fontWeight: '500' }}>
              Impact: {region.impact}
            </p>
          </div>
        ))}

        <div className="insight-highlight">
          🔍 Key insight: Problem reports cluster in low-manpower regions. Sulawesi & East Java lack inspection capacity. When staffing is tight, quality lapses happen AND go unreported—until media catches it. This explains both the incidents and the sentiment patterns.
        </div>
      </div>

      {/* Manpower Analysis */}
      <div className="card">
        <h2 className="card-title">Operational capacity: Manpower by SPPG region</h2>
        
        <table className="data-table">
          <thead>
            <tr>
              <th>SPPG region</th>
              <th>Inspection staff</th>
              <th>Target schools</th>
              <th>Ratio</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.manpowerData.map((row, idx) => (
              <tr key={idx}>
                <td>{row.region}</td>
                <td>{row.staff}</td>
                <td>{row.schools}</td>
                <td>{row.ratio}</td>
                <td>
                  <span style={{
                    color: row.status === 'adequate' ? 'var(--color-success)' : row.status === 'strained' ? 'var(--color-warning)' : 'var(--color-danger)',
                    fontWeight: '500',
                    fontSize: '12px'
                  }}>
                    {row.status === 'adequate' ? '✓ Adequate' : row.status === 'strained' ? '⚠️ Strained' : '🔴 Critical'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="insight-highlight">
          🔍 Capacity gap: East Java team (6 staff for 420 schools = 1:70 ratio) cannot maintain quality oversight. Sulawesi team (1:60 ratio) stretched thin. West Java (1:28) has breathing room. Staffing explains both incident clustering and media coverage patterns.
        </div>
      </div>

      {/* Narratives with Context */}
      <div className="card">
        <h2 className="card-title">Narratives: Now with operational context</h2>
        
        {data.narratives.map((narrative, idx) => (
          <div key={idx}>
            <div className={`narrative-block ${narrative.sentiment}`}>
              <span className={`narrative-tag ${narrative.sentiment}`}>
                {narrative.tag}
              </span>
              <p className="narrative-title">{narrative.title}</p>
              <p className="narrative-text">{narrative.description}</p>
              
              <div className="insight-highlight">
                {narrative.insight}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recommended Actions */}
      <div className="card">
        <h2 className="card-title">Recommended actions (next 7 days)</h2>
        
        {data.actions.map((action, idx) => (
          <div key={idx} className={`action-item ${action.priority}`}>
            <p className="action-label">{action.label}</p>
            <p className="action-text">{action.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
