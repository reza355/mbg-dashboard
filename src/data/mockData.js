export const mockBriefData = {
  title: "Program Makan Bergizi Gratis",
  subtitle: "Laporan intelijen naratif mingguan",
  dateRange: "Minggu 6-12 Mei 2026",
  lastUpdated: "12 Mei, 15:42",

  kpis: [
    {
      label: "Sentimen keseluruhan",
      value: "62%",
      change: "↑ 8% vs minggu lalu",
      trend: "positive"
    },
    {
      label: "Volume penyebutan",
      value: "347",
      change: "+32% vs minggu lalu",
      trend: "positive"
    },
    {
      label: "Tingkat risiko",
      value: "SEDANG",
      change: "1 ancaman muncul",
      trend: "warning"
    },
    {
      label: "Kesenjangan cakupan",
      value: "2 wilayah",
      change: "Sulawesi, Jawa Timur",
      trend: "warning"
    }
  ],

  commodityPrices: [
    { name: "Beras", price: "Rp 9.850/kg", change: "↑ 8,5% YoY", trend: "danger" },
    { name: "Telur", price: "Rp 2.120/10", change: "↑ 11,2% YoY", trend: "danger" },
    { name: "Ikan", price: "Rp 18.500/kg", change: "↑ 9,8% YoY", trend: "danger" },
    { name: "Daging", price: "Rp 72.000/kg", change: "↑ 5,2% YoY", trend: "warning" }
  ],

  problemRegions: [
    {
      name: "Sulawesi (beberapa insiden)",
      severity: "danger",
      description: "Masalah kepatuhan kebersihan dilaporkan di 4 sekolah. Standar sanitasi air tidak terpenuhi. Penyebab utama: tim inspeksi kekurangan staf.",
      impact: "8 penyebutan media, sentimen negatif 65%. Cakupan rendah menutupi tingkat keparahan."
    },
    {
      name: "Jawa Timur (insiden keamanan pangan)",
      severity: "danger",
      description: "1 kasus keracunan makanan dilaporkan di sekolah di Surabaya. Dugaan awal: pemasok beras terkontaminasi. Insiden ditangani, pemasok dihapus. Tapi naratif terbentuk: 'kesenjangan kontrol kualitas.'",
      impact: "12 penyebutan media, 72% negatif. Wilayah rentan dengan cakupan yang sudah rendah."
    },
    {
      name: "Jawa Barat (masalah terisolasi)",
      severity: "warning",
      description: "1 keluhan kebersihan lokal diselesaikan. Tim SPPG yang kuat merespon dengan cepat. Wilayah dengan staf yang memadai.",
      impact: "2 penyebutan, 40% negatif (tetapi terselesaikan). Wilayah dengan visibilitas tinggi = penyelesaian cepat."
    }
  ],

  manpowerData: [
    { region: "Jawa Barat", staff: 12, schools: 340, ratio: "1:28", status: "adequate" },
    { region: "Jawa Tengah", staff: 9, schools: 280, ratio: "1:31", status: "adequate" },
    { region: "Jawa Timur", staff: 6, schools: 420, ratio: "1:70", status: "critical" },
    { region: "Sulawesi", staff: 3, schools: 180, ratio: "1:60", status: "strained" }
  ],

  narratives: [
    {
      sentiment: "warning",
      tag: "PERHATIAN + RISIKO OPERASIONAL",
      title: "Kritik keadilan alokasi anggaran muncul",
      description: "22 artikel dalam 3 hari. Kritik mempertanyakan mengapa beberapa provinsi mendapat lebih banyak dana per siswa.",
      insight: "✓ Konteks operasional: Harga pangan naik 7,2% tapi anggaran dibekukan. Kritik benar—pengeluaran per porsi kami tidak mengikuti inflasi. Ini kekhawatiran yang sah, bukan sekadar suara politik. Perlu ditangani secara transparan atau kualitas akan menurun lebih jauh."
    },
    {
      sentiment: "danger",
      tag: "RISIKO TERBENTUK + INSIDEN OPERASIONAL",
      title: "Kekhawatiran kualitas & kebersihan terbentuk (laporan tersebar)",
      description: "Keluhan kebersihan + keracunan makanan Surabaya = naratif yang muncul. 20 penyebutan minggu ini.",
      insight: "✓ Konteks operasional: Insiden mengelompok di wilayah kekurangan staf (Jawa Timur, Sulawesi). Ini bukan kegagalan acak—ini kesenjangan kapasitas sistemik. Pesan publik harus mengakui + berkomitmen untuk perbaikan staf, bukan membela kualitas saat data menunjukkan kesenjangan pengawasan."
    },
    {
      sentiment: "positive",
      tag: "POSITIF + KESENJANGAN VISIBILITAS",
      title: "Kisah sukses: 5 provinsi mencapai partisipasi 100%",
      description: "47 artikel memuji efisiensi operasional. Sentimen positif 85%.",
      insight: "✓ Konteks operasional: Sukses mengelompok di wilayah dengan staf memadai (Jawa Barat, Jawa Tengah). Ini membuktikan model berfungsi saat sumber daya cukup. Gunakan naratif ini untuk membenarkan investasi kepegawaian."
    }
  ],

  actions: [
    {
      priority: "high",
      label: "🎯 SEGERA (Krisis anggaran)",
      description: "Publikasikan transparansi anggaran + analisis inflasi biaya. Tunjukkan bahwa kenaikan harga 7,2% telah mengikis daya beli. Usulkan: (a) peningkatan anggaran, atau (b) trade-off eksplisit jika dibekukan. Diam terlihat seperti penyangkalan. Transparansi + rencana aksi membangun kepercayaan."
    },
    {
      priority: "high",
      label: "🎯 MENDESAK (Kesenjangan kepegawaian)",
      description: "Eskalasi kekurangan SDM Jawa Timur & Sulawesi ke pimpinan kementerian. Rasio 1:70 tidak berkelanjutan. Sebelum insiden kebersihan/keamanan pangan bertambah, amankan dana kepegawaian darurat atau umumkan jadwal perekrutan. Proaktif > reaktif."
    },
    {
      priority: "medium",
      label: "🎯 AMPLIFIKASI (Naratif kemenangan)",
      description: "Tampilkan Jawa Barat/Jawa Tengah sebagai studi kasus: 'Tim dengan staf memadai = nol insiden + partisipasi 100%.' Ini bukti bahwa model berfungsi. Gunakan untuk membenarkan investasi di wilayah kekurangan staf."
    }
  ]
};
