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


      alert('Laporan berhasil dibuat! Lihat tampilan Dasbor.');
    }, 1500);
  };

  return (
    <div className="upload-view">
      <div className="card">
        <h2 className="card-title">Pengumpulan data mingguan (setiap Senin pagi)</h2>
        <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
          Unggah data CSV dari sistem operasional Anda. AI akan mengkorelasinya dengan data pemantauan media untuk menghasilkan laporan eksekutif.
        </p>

        <div className="upload-grid">
          {/* Commodity Prices */}
          <div className="data-source">
            <div className="data-source-icon">📊</div>
            <p className="data-source-name">Harga komoditas</p>
            <p className="data-source-desc">Harga minggu ini untuk beras, telur, daging, ikan</p>
            <div className="data-format">CSV: komoditas, harga_kg, perubahan_yoy</div>

            <textarea
              placeholder="Tempel data CSV atau contoh:&#10;Beras,9850,8.5&#10;Telur,2120,11.2&#10;Ikan,18500,9.8"
              value={commodityData}
              onChange={(e) => setCommodityData(e.target.value)}
              style={{ marginBottom: '0.75rem' }}
            />

            <button
              className="upload-button"
              onClick={() => handleUpload('commodity', commodityData)}
              disabled={!commodityData.trim()}
            >
              ✓ Unggah
            </button>

            {uploaded.commodity && (
              <div className="status good">✓ Berhasil diunggah</div>
            )}
          </div>

          {/* Problem Reports */}
          <div className="data-source">
            <div className="data-source-icon">🚨</div>
            <p className="data-source-name">Laporan insiden</p>
            <p className="data-source-desc">Kebersihan, keamanan pangan, masalah logistik per wilayah</p>
            <div className="data-format">CSV: wilayah, tipe, tanggal, sekolah_terdampak</div>

            <textarea
              placeholder="Tempel data CSV atau contoh:&#10;Sulawesi,Kebersihan,2024-05-10,4&#10;Jawa Timur,Keamanan pangan,2024-05-11,1&#10;Jawa Barat,Kebersihan,2024-05-12,0"
              value={incidentData}
              onChange={(e) => setIncidentData(e.target.value)}
              style={{ marginBottom: '0.75rem' }}
            />

            <button
              className="upload-button"
              onClick={() => handleUpload('incident', incidentData)}
              disabled={!incidentData.trim()}
            >
              ✓ Unggah
            </button>

            {uploaded.incident && (
              <div className="status good">✓ Berhasil diunggah</div>
            )}
          </div>

          {/* Manpower Data */}
          <div className="data-source">
            <div className="data-source-icon">👥</div>
            <p className="data-source-name">SDM SPPG</p>
            <p className="data-source-desc">Jumlah staf inspeksi per wilayah</p>
            <div className="data-format">CSV: wilayah_sppg, jumlah_inspektur, sekolah</div>

            <textarea
              placeholder="Tempel data CSV atau contoh:&#10;Jawa Barat,12,340&#10;Jawa Tengah,9,280&#10;Jawa Timur,6,420&#10;Sulawesi,3,180"
              value={manpowerData}
              onChange={(e) => setManpowerData(e.target.value)}
              style={{ marginBottom: '0.75rem' }}
            />

            <button
              className="upload-button"
              onClick={() => handleUpload('manpower', manpowerData)}
              disabled={!manpowerData.trim()}
            >
              ✓ Unggah
            </button>

            {uploaded.manpower && (
              <div className="status good">✓ Berhasil diunggah</div>
            )}
          </div>

          {/* Economic Context */}
          <div className="data-source">
            <div className="data-source-icon">💰</div>
            <p className="data-source-name">Konteks ekonomi</p>
            <p className="data-source-desc">Tingkat inflasi, status anggaran program</p>
            <div className="data-format">CSV: metrik, nilai</div>

            <textarea
              placeholder="Tempel data CSV atau contoh:&#10;Inflasi pangan,7.2&#10;Status anggaran,Dibekukan&#10;Pertumbuhan biaya per porsi,-3.8"
              value={economicData}
              onChange={(e) => setEconomicData(e.target.value)}
              style={{ marginBottom: '0.75rem' }}
            />

            <button
              className="upload-button"
              onClick={() => handleUpload('economic', economicData)}
              disabled={!economicData.trim()}
            >
              ✓ Unggah
            </button>

            {uploaded.economic && (
              <div className="status good">✓ Berhasil diunggah</div>
            )}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="card">
        <h2 className="card-title">Alur kerja tipikal Senin (15-30 menit)</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[
            { time: '08:00', title: 'Kumpulkan sumber data', desc: 'Kumpulkan harga komoditas dari BPS, unduh laporan insiden, cek SDM dari HR.' },
            { time: '08:15', title: 'Unggah ke dasbor', desc: 'Unggah 4 CSV. Dasbor memvalidasi format. Kesalahan ditampilkan segera.' },
            { time: '08:20', title: 'Analisis AI berjalan', desc: 'Sistem menggabungkan semua data dan mengkorelasinya dengan pemantauan media.' },
            { time: '08:30', title: 'Laporan dibuat', desc: 'Laporan eksekutif siap dengan KPI, naratif, analisis, dan rekomendasi.' },
            { time: '08:45', title: 'Pengambil keputusan meninjau', desc: 'Direktur program membaca laporan 5 menit dan mengidentifikasi tindakan untuk minggu ini.' }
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
        <h3 style={{ color: 'var(--color-success)', marginTop: '0' }}>💡 Coba demo</h3>
        <p style={{ fontSize: '12px', color: 'var(--color-success)', margin: '0 0 1rem' }}>
          Klik "Muat Data Contoh" untuk mengisi formulir dengan data contoh realistis, lalu buat laporan untuk melihat cara kerja sistem.
        </p>
        <button
          className="btn"
          onClick={() => {
            setCommodityData('Beras,9850,8.5\nTelur,2120,11.2\nIkan,18500,9.8\nDaging,72000,5.2');
            setIncidentData('Sulawesi,Kebersihan,2024-05-10,4\nJawa Timur,Keamanan pangan,2024-05-11,1\nJawa Barat,Kebersihan,2024-05-12,0');
            setManpowerData('Jawa Barat,12,340\nJawa Tengah,9,280\nJawa Timur,6,420\nSulawesi,3,180');
            setEconomicData('Inflasi pangan,7.2\nStatus anggaran,Dibekukan\nPertumbuhan biaya per porsi,-3.8');
            setUploaded({ commodity: true, incident: true, manpower: true, economic: true });
          }}
          style={{ background: 'var(--color-success)', color: 'white' }}
        >
          Muat Data Contoh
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
          {loading ? 'Membuat laporan...' : '🚀 Buat Laporan Eksekutif'}
        </button>

        <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: '1rem 0 0' }}>
          {Object.keys(uploaded).length > 0
            ? `${Object.keys(uploaded).length} sumber data diunggah. Siap untuk dibuat.`
            : 'Unggah minimal satu sumber data untuk membuat laporan.'
          }
        </p>
      </div>
    </div>
  );
}

export default DataUpload;
