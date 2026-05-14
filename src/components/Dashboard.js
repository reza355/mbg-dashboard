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
            <div>Terakhir diperbarui: {data.lastUpdated}</div>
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
        <h2 className="card-title">Konteks ekonomi: Yang terjadi dengan biaya program</h2>

        <div style={{ background: 'var(--color-warning-light)', border: '1px solid var(--color-border)', borderRadius: '6px', padding: '1rem', marginBottom: '1.5rem', color: 'var(--color-warning)' }}>
          <p style={{ fontWeight: '500', margin: '0 0 0.5rem', fontSize: '12px' }}>⚠️ Dampak tekanan harga</p>
          <p style={{ fontSize: '12px', margin: '0', lineHeight: '1.5' }}>
            Inflasi pangan melonjak ke 7,2% YoY. Beras +8,5%, telur +11,2%, ikan +9,8%. Anggaran dibekukan pada alokasi tahun lalu. Ini menjelaskan kritik keadilan anggaran—biaya per porsi kami tidak meningkat, tetapi biaya komoditas meningkat. Kami memotong sesuatu atau kekurangan pasokan.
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
        <h2 className="card-title">Masalah operasional: Di mana program mengalami kesulitan</h2>
        
        {data.problemRegions.map((region, idx) => (
          <div key={idx} className={`narrative-block ${region.severity}`}>
            <p style={{ fontSize: '12px', fontWeight: '500', margin: '0 0 0.5rem', color: 'var(--color-text-primary)' }}>
              {region.severity === 'danger' ? '🔴' : region.severity === 'warning' ? '⚠️' : '✓'} {region.name}
            </p>
            <p className="narrative-text">{region.description}</p>
            <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '0.5rem', fontWeight: '500' }}>
              Dampak: {region.impact}
            </p>
          </div>
        ))}

        <div className="insight-highlight">
          🔍 Wawasan kunci: Laporan masalah mengelompok di wilayah dengan SDM rendah. Sulawesi & Jawa Timur kekurangan kapasitas inspeksi. Ketika staf terbatas, penurunan kualitas terjadi DAN tidak dilaporkan—sampai media menangkapnya. Ini menjelaskan insiden dan pola sentimen.
        </div>
      </div>

      {/* Manpower Analysis */}
      <div className="card">
        <h2 className="card-title">Kapasitas operasional: SDM berdasarkan wilayah SPPG</h2>

        <table className="data-table">
          <thead>
            <tr>
              <th>Wilayah SPPG</th>
              <th>Staf inspeksi</th>
              <th>Sekolah target</th>
              <th>Rasio</th>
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
                    {row.status === 'adequate' ? '✓ Memadai' : row.status === 'strained' ? '⚠️ Tertekan' : '🔴 Kritis'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="insight-highlight">
          🔍 Kesenjangan kapasitas: Tim Jawa Timur (6 staf untuk 420 sekolah = rasio 1:70) tidak dapat mempertahankan pengawasan kualitas. Tim Sulawesi (rasio 1:60) sangat terbatas. Jawa Barat (1:28) memiliki ruang gerak. Kepegawaian menjelaskan pengelompokan insiden dan pola liputan media.
        </div>
      </div>

      {/* Narratives with Context */}
      <div className="card">
        <h2 className="card-title">Naratif: Dengan konteks operasional</h2>
        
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
        <h2 className="card-title">Tindakan yang direkomendasikan (7 hari ke depan)</h2>
        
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
