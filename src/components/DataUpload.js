import React, { useState } from 'react';
import { generateBriefFromData } from '../data/briefGenerator';

function DataUpload({ onDataUpload }) {
  const [commodityData, setCommodityData] = useState('');
  const [incidentData, setIncidentData] = useState('');
  const [manpowerData, setManpowerData] = useState('');
  const [economicData, setEconomicData] = useState('');
  const [uploaded, setUploaded] = useState({});
  const [loading, setLoading] = useState(false);

  const handleUpload = (dataType, content) => {
    const newUploaded = { ...uploaded };
    newUploaded[dataType] = true;
    setUploaded(newUploaded);
  };

  const generateBrief = () => {
    setLoading(true);
    
    // Simulate processing
    setTimeout(() => {
      const generatedBrief = generateBriefFromData({
        commodityData,
        incidentData,
        manpowerData,
        economicData,
        uploadedSources: Object.keys(uploaded)
      });
      
      onDataUpload(generatedBrief);
      setLoading(false);
      
      alert('Brief generated! Check the Dashboard view.');
    }, 1500);
  };

  return (
    <div className="upload-view">
      <div className="card">
        <h2 className="card-title">Weekly data intake (every Monday morning)</h2>
        <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
          Upload CSV data from your operational systems. The AI will correlate it with media monitoring data to generate the executive brief.
        </p>

        <div className="upload-grid">
          {/* Commodity Prices */}
          <div className="data-source">
            <div className="data-source-icon">📊</div>
            <p className="data-source-name">Commodity prices</p>
            <p className="data-source-desc">Current week's prices for rice, eggs, meat, fish</p>
            <div className="data-format">CSV: commodity, price_kg, yoy_change</div>
            
            <textarea 
              placeholder="Paste CSV data or paste sample:&#10;Rice,9850,8.5&#10;Eggs,2120,11.2&#10;Fish,18500,9.8"
              value={commodityData}
              onChange={(e) => setCommodityData(e.target.value)}
              style={{ marginBottom: '0.75rem' }}
            />
            
            <button 
              className="upload-button"
              onClick={() => handleUpload('commodity', commodityData)}
              disabled={!commodityData.trim()}
            >
              ✓ Upload
            </button>
            
            {uploaded.commodity && (
              <div className="status good">✓ Uploaded successfully</div>
            )}
          </div>

          {/* Problem Reports */}
          <div className="data-source">
            <div className="data-source-icon">🚨</div>
            <p className="data-source-name">Incident reports</p>
            <p className="data-source-desc">Hygiene, food safety, logistics issues by region</p>
            <div className="data-format">CSV: region, type, date, schools_affected</div>
            
            <textarea 
              placeholder="Paste CSV data or paste sample:&#10;Sulawesi,Hygiene,2024-05-10,4&#10;East Java,Food safety,2024-05-11,1&#10;West Java,Hygiene,2024-05-12,0"
              value={incidentData}
              onChange={(e) => setIncidentData(e.target.value)}
              style={{ marginBottom: '0.75rem' }}
            />
            
            <button 
              className="upload-button"
              onClick={() => handleUpload('incident', incidentData)}
              disabled={!incidentData.trim()}
            >
              ✓ Upload
            </button>
            
            {uploaded.incident && (
              <div className="status good">✓ Uploaded successfully</div>
            )}
          </div>

          {/* Manpower Data */}
          <div className="data-source">
            <div className="data-source-icon">👥</div>
            <p className="data-source-name">SPPG manpower</p>
            <p className="data-source-desc">Inspection staff count per region</p>
            <div className="data-format">CSV: sppg_region, inspector_count, schools</div>
            
            <textarea 
              placeholder="Paste CSV data or paste sample:&#10;West Java,12,340&#10;Central Java,9,280&#10;East Java,6,420&#10;Sulawesi,3,180"
              value={manpowerData}
              onChange={(e) => setManpowerData(e.target.value)}
              style={{ marginBottom: '0.75rem' }}
            />
            
            <button 
              className="upload-button"
              onClick={() => handleUpload('manpower', manpowerData)}
              disabled={!manpowerData.trim()}
            >
              ✓ Upload
            </button>
            
            {uploaded.manpower && (
              <div className="status good">✓ Uploaded successfully</div>
            )}
          </div>

          {/* Economic Context */}
          <div className="data-source">
            <div className="data-source-icon">💰</div>
            <p className="data-source-name">Economic context</p>
            <p className="data-source-desc">Inflation rate, program budget status</p>
            <div className="data-format">CSV: metric, value</div>
            
            <textarea 
              placeholder="Paste CSV data or paste sample:&#10;Food inflation,7.2&#10;Budget status,Frozen&#10;Cost per meal growth,-3.8"
              value={economicData}
              onChange={(e) => setEconomicData(e.target.value)}
              style={{ marginBottom: '0.75rem' }}
            />
            
            <button 
              className="upload-button"
              onClick={() => handleUpload('economic', economicData)}
              disabled={!economicData.trim()}
            >
              ✓ Upload
            </button>
            
            {uploaded.economic && (
              <div className="status good">✓ Uploaded successfully</div>
            )}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="card">
        <h2 className="card-title">Typical Monday workflow (15-30 minutes)</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[
            { time: '8:00 AM', title: 'Gather data sources', desc: 'Collect commodity prices from BPS, download incident reports, check HR for manpower.' },
            { time: '8:15 AM', title: 'Upload to dashboard', desc: 'Upload 4 CSVs. Dashboard validates format. Any errors shown immediately.' },
            { time: '8:20 AM', title: 'AI analysis runs', desc: 'System combines all data feeds and correlates with media monitoring.' },
            { time: '8:30 AM', title: 'Brief generated', desc: 'Executive brief ready with KPIs, narratives, analysis, and recommendations.' },
            { time: '8:45 AM', title: 'Decision-maker reviews', desc: 'Program director reads 5-minute brief and identifies actions for the week.' }
          ].map((item, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '1rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--color-info)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '500',
                fontSize: '14px',
                flexShrink: 0
              }}>
                {idx + 1}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '13px', fontWeight: '500', color: 'var(--color-text-primary)', margin: '0 0 0.25rem' }}>
                  {item.time} — {item.title}
                </p>
                <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: '0', lineHeight: '1.5' }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sample Data Helper */}
      <div className="card" style={{ background: 'var(--color-success-light)', borderColor: 'var(--color-success)' }}>
        <h3 style={{ color: 'var(--color-success)', marginTop: '0' }}>💡 Try the demo</h3>
        <p style={{ fontSize: '12px', color: 'var(--color-success)', margin: '0 0 1rem' }}>
          Click "Load Sample Data" to populate the forms with realistic example data, then generate a brief to see how the system works.
        </p>
        <button 
          className="btn"
          onClick={() => {
            setCommodityData('Rice,9850,8.5\nEggs,2120,11.2\nFish,18500,9.8\nMeat,72000,5.2');
            setIncidentData('Sulawesi,Hygiene,2024-05-10,4\nEast Java,Food safety,2024-05-11,1\nWest Java,Hygiene,2024-05-12,0');
            setManpowerData('West Java,12,340\nCentral Java,9,280\nEast Java,6,420\nSulawesi,3,180');
            setEconomicData('Food inflation,7.2\nBudget status,Frozen\nCost per meal growth,-3.8');
            setUploaded({ commodity: true, incident: true, manpower: true, economic: true });
          }}
          style={{ background: 'var(--color-success)', color: 'white' }}
        >
          Load Sample Data
        </button>
      </div>

      {/* Generate Brief */}
      <div className="card" style={{ textAlign: 'center' }}>
        <button 
          className="btn"
          onClick={generateBrief}
          disabled={loading || Object.keys(uploaded).length === 0}
          style={{ 
            fontSize: '14px', 
            padding: '1rem 2rem',
            opacity: Object.keys(uploaded).length === 0 ? 0.5 : 1,
            cursor: Object.keys(uploaded).length === 0 ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Generating brief...' : '🚀 Generate Executive Brief'}
        </button>
        
        <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: '1rem 0 0' }}>
          {Object.keys(uploaded).length > 0 
            ? `${Object.keys(uploaded).length} data sources uploaded. Ready to generate.`
            : 'Upload at least one data source to generate a brief.'
          }
        </p>
      </div>
    </div>
  );
}

export default DataUpload;
