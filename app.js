'use strict';

const VERSI = '2.0'; // angka utamanya harus sama dengan VERSI di Code.gs
const API_URL = String((window.PENGELUARAN_CONFIG || {}).API_URL || '').trim();

// Ikon dari Lucide (https://lucide.dev), lisensi ISC.
const IKON = {
  'utensils': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />',
  'shopping-basket': '<path d="m15 11-1 9" /><path d="m19 11-4-7" /><path d="M2 11h20" /><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" /><path d="M4.5 15.5h15" /><path d="m5 11 4-7" /><path d="m9 11 1 9" />',
  'car': '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" />',
  'receipt-text': '<path d="M13 16H8" /><path d="M14 8H8" /><path d="M16 12H8" /><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />',
  'house': '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
  'heart-pulse': '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
  'ticket': '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /><path d="M13 5v2" /><path d="M13 17v2" /><path d="M13 11v2" />',
  'shopping-bag': '<path d="M16 10a4 4 0 0 1-8 0" /><path d="M3.103 6.034h17.794" /><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />',
  'gift': '<path d="M12 7v14" /><path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" /><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" /><rect x="3" y="7" width="18" height="4" rx="1" />',
  'baby': '<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" /><path d="M15 12h.01" /><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" /><path d="M9 12h.01" />',
  'paw-print': '<circle cx="11" cy="4" r="2" /><circle cx="18" cy="8" r="2" /><circle cx="20" cy="16" r="2" /><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z" />',
  'plane': '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" />',
  'coffee': '<path d="M10 2v2" /><path d="M14 2v2" /><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /><path d="M6 2v2" />',
  'smartphone': '<rect x="6" y="2" width="12" height="20" rx="2" ry="2" /><path d="M12 18h.01" />',
  'fuel': '<path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" /><path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" /><path d="M2 21h13" /><path d="M3 9h11" />',
  'ellipsis': '<circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />',
  'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" />',
  'list': '<path d="M3 5h.01" /><path d="M3 12h.01" /><path d="M3 19h.01" /><path d="M8 5h13" /><path d="M8 12h13" /><path d="M8 19h13" />',
  'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />',
  'settings': '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" />',
  'plus': '<path d="M5 12h14" /><path d="M12 5v14" />',
  'chevron-left': '<path d="m15 18-6-6 6-6" />',
  'chevron-right': '<path d="m9 18 6-6-6-6" />',
  'search': '<path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" />',
  'pencil': '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /><path d="m15 5 4 4" />',
  'trash-2': '<path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />',
  'x': '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  'download': '<path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" />',
  'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" />',
  'link': '<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" /><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" /><path d="m9 15 6-6" />',
  'sun': '<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />',
  'moon': '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',
  'check': '<path d="M20 6 9 17l-5-5" />',
  'triangle-alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" />',
  'arrow-down-right': '<path d="m7 7 10 10" /><path d="M17 7v10H7" />',
  'arrow-up-right': '<path d="M7 7h10v10" /><path d="M7 17 17 7" />',
  'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" />',
  'monitor': '<rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" />',
  'calendar-days': '<path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M8 13h.01" /><path d="M12 13h.01" /><path d="M16 13h.01" /><path d="M8 17h.01" /><path d="M12 17h.01" /><path d="M16 17h.01" />',
  'scale': '<path d="M12 3v18" /><path d="m19 8 3 8a5 5 0 0 1-6 0zV7" /><path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" /><path d="m5 8 3 8a5 5 0 0 1-6 0zV7" /><path d="M7 21h10" />',
  'landmark': '<path d="M10 18v-7" /><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" /><path d="M14 18v-7" /><path d="M18 18v-7" /><path d="M3 22h18" /><path d="M6 18v-7" />',
  'menu': '<path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" />',
  'arrow-down-left': '<path d="M17 7 7 17" /><path d="M17 17H7V7" />',
};

/* Sumber data: Google Sheets lewat Apps Script, atau data contoh di memori. */

const simpanan = {
  baca(k) { try { return JSON.parse(localStorage.getItem('rekap.' + k)); } catch { return null; } },
  tulis(k, v) { try { localStorage.setItem('rekap.' + k, JSON.stringify(v)); } catch { /* penyimpanan diblokir */ } },
  hapus(k) { try { localStorage.removeItem('rekap.' + k); } catch { /* penyimpanan diblokir */ } }
};

const POLA_URL = /^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/;

function sumberSheets(url, token) {
  return async function kirim(aksi, data) {
    let res;
    try {
      // text/plain menghindari preflight CORS, yang tidak dilayani Apps Script.
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ token, aksi, data })
      });
    } catch {
      throw new Error(navigator.onLine === false
        ? 'Tidak ada koneksi internet. Coba lagi setelah tersambung.'
        : 'Apps Script tidak terjangkau. Pastikan akses penerapannya "Siapa saja".');
    }
    let isi;
    try { isi = await res.json(); } catch {
      throw new Error('Balasan Apps Script tidak dikenali. Periksa API_URL di config.js dan pastikan aksesnya "Siapa saja".');
    }
    if (!isi.ok) throw Object.assign(new Error(isi.pesan || 'Permintaan gagal.'), { kode: isi.kode });
    return isi.data;
  };
}

/* Meniru backend di memori, supaya semua menu bisa dicoba sebelum terhubung. */
function sumberContoh() {
  const db = buatContoh();
  const salin = () => JSON.parse(JSON.stringify(db));
  const cari = (daftar, nama) => daftar.findIndex(x => x.nama === nama);
  const simpanMaster = (daftar, kolom, { lama, ...isi }) => {
    if (daftar.some(x => x.nama !== lama && x.nama.toLowerCase() === isi.nama.toLowerCase())) {
      throw new Error(`"${isi.nama}" sudah ada.`);
    }
    if (lama) {
      daftar[cari(daftar, lama)] = isi;
      [...db.transaksi, ...db.masuk].forEach(t => { if (t[kolom] === lama) t[kolom] = isi.nama; });
    } else daftar.push(isi);
    return salin();
  };
  const hapusMaster = (daftar, kolom, nama, ganti) => {
    daftar.splice(cari(daftar, nama), 1);
    db.transaksi.forEach(t => { if (t[kolom] === nama) t[kolom] = ganti; });
    return salin();
  };
  const simpanCatatan = (jenis, t) => {
    const i = db[jenis].findIndex(x => x.id === t.id);
    if (i < 0) db[jenis].push(t); else db[jenis][i] = t;
    return { ...t };
  };
  const aksi = {
    muat: salin,
    simpanTransaksi: t => simpanCatatan('transaksi', t),
    hapusTransaksi({ id }) { db.transaksi = db.transaksi.filter(t => t.id !== id); return { id }; },
    simpanMasuk: t => simpanCatatan('masuk', t),
    hapusMasuk({ id }) { db.masuk = db.masuk.filter(t => t.id !== id); return { id }; },
    simpanSumber: d => simpanMaster(db.sumber, 'sumber', d),
    hapusSumber({ nama }) {
      if ([...db.transaksi, ...db.masuk].some(t => t.sumber === nama)) throw new Error(`"${nama}" sudah dipakai di catatan, jadi tidak bisa dihapus.`);
      return hapusMaster(db.sumber, 'sumber', nama, '');
    },
    simpanKategori({ lama, nama, ikon, bulan, persen, rupiah }) {
      const dulu = db.kategori.find(k => k.nama === lama);
      const daftar = [...db.kategori.filter(k => k !== dulu), { nama, anggaran: dulu ? dulu.anggaran : 0 }];
      const isi = db.anggaran.map(a => a.kategori === lama ? { ...a, kategori: nama } : a);
      const jadi = gabungAnggaran(isi, daftar, bulan, [{ kategori: nama, persen, rupiah }]);
      simpanMaster(db.kategori, 'kategori', { lama, nama, ikon, anggaran: dulu ? dulu.anggaran : 0 });
      db.anggaran = jadi;
      return salin();
    },
    hapusKategori({ nama }) {
      db.anggaran = db.anggaran.filter(a => a.kategori !== nama);
      return hapusMaster(db.kategori, 'kategori', nama, 'Lainnya');
    },
    simpanPembagian({ bulan, isi }) { db.anggaran = gabungAnggaran(db.anggaran, db.kategori, bulan, isi); return salin(); },
    simpanLokasi: d => simpanMaster(db.lokasi, 'lokasi', d),
    hapusLokasi: ({ nama }) => hapusMaster(db.lokasi, 'lokasi', nama, '')
  };
  return async (nama, data) => aksi[nama](data);
}

function buatContoh() {
  const kategori = [
    ['Makan & minum', 'utensils', 28], ['Belanja harian', 'shopping-basket', 22],
    ['Transportasi', 'car', 12], ['Tagihan', 'receipt-text', 0, 900000],
    ['Rumah', 'house', 5], ['Kesehatan', 'heart-pulse', 8],
    ['Hiburan', 'ticket', 6], ['Lainnya', 'ellipsis', 0]
  ];
  const mulai = new Date();
  mulai.setDate(1); mulai.setMonth(mulai.getMonth() - 5);
  const anggaran = kategori.filter(k => k[2] || k[3]).map(([nama, , persen, rupiah = 0]) => ({ bulan: iso(mulai).slice(0, 7), kategori: nama, persen, rupiah }));
  const lokasi = [
    ['Rumah', 'Belanja online dan tagihan'], ['Kantor', 'Makan siang dan kopi'],
    ['Pasar', 'Belanja mingguan'], ['Mal', '']
  ].map(([nama, keterangan]) => ({ nama, keterangan }));
  const sumber = [
    ['Rekening bank', 'Gaji dan transfer', 3500000], ['Kas tunai', 'Uang di dompet', 600000], ['E-wallet', 'Untuk QRIS', 250000]
  ].map(([nama, keterangan, saldoAwal]) => ({ nama, keterangan, saldoAwal }));
  const sumberMetode = { Tunai: 'Kas tunai', QRIS: 'E-wallet', Transfer: 'Rekening bank', Kartu: 'Rekening bank' };
  const masukBulanan = [['Rekening bank', 'Gaji', 3400000], ['Kas tunai', 'Uang belanja', 1300000], ['E-wallet', 'Uang makan', 850000]];
  const masuk = [];
  const pola = [
    ['Makan & minum', 'Makan siang', 'Kantor', 'QRIS', 32000, 0.62],
    ['Makan & minum', 'Kopi', 'Kantor', 'QRIS', 24000, 0.3],
    ['Transportasi', 'Bensin', '', 'Tunai', 50000, 0.2],
    ['Belanja harian', 'Sayur dan lauk', 'Pasar', 'Tunai', 118000, 0.24],
    ['Hiburan', 'Nonton', 'Mal', 'Kartu', 65000, 0.07],
    ['Makan & minum', 'Makan malam keluarga', 'Mal', 'Kartu', 185000, 0.08],
    ['Kesehatan', 'Vitamin', 'Mal', 'Transfer', 78000, 0.05]
  ];
  const tetap = { 3: ['Tagihan', 'Listrik', 'Rumah', 'Transfer', 420000], 5: ['Tagihan', 'Internet', 'Rumah', 'Transfer', 350000], 12: ['Rumah', 'Alat kebersihan', 'Rumah', 'Transfer', 145000] };
  let benih = 7;
  const acak = () => (benih = (benih * 16807) % 2147483647) / 2147483647;
  const transaksi = [];
  const kini = new Date();
  const hari = new Date(kini.getFullYear(), kini.getMonth() - 5, 1, 12);
  const tambah = ([kat, catatan, lok, metode, dasar], acakJumlah) => transaksi.push({
    id: 'contoh-' + String(transaksi.length).padStart(4, '0'), tanggal: iso(hari),
    jumlah: acakJumlah ? Math.round(dasar * (0.7 + acak() * 0.7) / 500) * 500 : dasar,
    kategori: kat, lokasi: lok, catatan, metode, sumber: sumberMetode[metode]
  });
  for (; iso(hari) <= iso(kini); hari.setDate(hari.getDate() + 1)) {
    if (hari.getDate() === 1) masukBulanan.forEach(([sumber, catatan, jumlah]) => masuk.push({
      id: 'contoh-masuk-' + masuk.length, tanggal: iso(hari), jumlah, sumber, catatan
    }));
    if (tetap[hari.getDate()]) tambah(tetap[hari.getDate()], false);
    pola.forEach(p => { if (acak() < p[5]) tambah(p, true); });
  }
  return { transaksi, masuk, kategori: kategori.map(([nama, ikon]) => ({ nama, ikon, anggaran: 0 })), anggaran, lokasi, sumber };
}

/* ---------- Pembagian anggaran ---------- */

/* Baris anggaran berlaku mulai bulannya sampai ada baris yang lebih baru untuk kategori itu. */
function anggaranBerlaku(isi, kategori, bulan) {
  return isi.reduce((h, a) => a.kategori === kategori.nama && a.bulan <= bulan && a.bulan >= h.bulan ? a : h,
    { bulan: '', persen: 0, rupiah: kategori.anggaran || 0 });
}

const bulat2 = n => Math.round(n * 100) / 100;

/* Dipakai data contoh. Backend memeriksa hal yang sama di Code.gs. */
function gabungAnggaran(isi, kategori, bulan, baru) {
  const ubah = baru.map(x => ({ bulan, kategori: x.kategori, persen: x.persen || 0, rupiah: x.persen ? 0 : x.rupiah || 0 }));
  const jadi = [...isi.filter(a => !ubah.some(u => u.bulan === a.bulan && u.kategori === a.kategori)), ...ubah];
  for (const b of new Set(jadi.map(a => a.bulan).filter(b => b >= bulan))) {
    const total = bulat2(kategori.reduce((n, k) => n + anggaranBerlaku(jadi, k, b).persen, 0));
    if (total > 100) throw new Error(`Total persen ${namaBulan(b)} menjadi ${String(total).replace('.', ',')}%. Maksimal 100%.`);
  }
  return jadi;
}

/* Biaya tetap (rupiah) diambil dulu dari dana masuk, sisanya dibagi menurut persen. */
function hitungBagi(items, masuk) {
  const tetap = items.reduce((n, x) => n + (x.persen ? 0 : x.rupiah), 0);
  const persen = bulat2(items.reduce((n, x) => n + x.persen, 0));
  const dasar = Math.max(0, masuk - tetap);
  const batas = x => x.persen ? (masuk ? Math.round(dasar * x.persen / 100) : null) : x.rupiah || null;
  return { masuk, tetap, persen, dasar, items: items.map(x => ({ ...x, batas: batas(x) })) };
}

function iso(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}


const LOGO = `<svg class="logo" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" style="fill:var(--sorot)"/><rect x="25" y="50" width="13" height="25" rx="3" style="fill:var(--t3)"/><rect x="43.5" y="37" width="13" height="38" rx="3" style="fill:var(--utama)"/><rect x="62" y="25" width="13" height="50" rx="3" style="fill:var(--aprikot)"/></svg>`;
const $ = (s, el = document) => el.querySelector(s);
const app = $('#app'), dialog = $('#dialog'), toast = $('#toast');

// Pratinjau berjalan tanpa akses jaringan, jadi hubungkan dan unduh disembunyikan.
const PRATINJAU = document.documentElement.dataset.mode === 'contoh';
const METODE = ['Tunai', 'QRIS', 'Transfer', 'Kartu', 'E-wallet'];
const IKON_KATEGORI = ['utensils', 'coffee', 'shopping-basket', 'shopping-bag', 'car', 'fuel', 'plane', 'receipt-text', 'smartphone', 'house', 'heart-pulse', 'graduation-cap', 'ticket', 'gift', 'baby', 'paw-print', 'ellipsis'];
const MENU = [
  ['ringkasan', 'Ringkasan', 'layout-dashboard'],
  ['transaksi', 'Transaksi', 'list'],
  ['neraca', 'Neraca', 'scale'],
  ['anggaran', 'Anggaran', 'wallet'],
  ['lokasi', 'Lokasi', 'map-pin'],
  ['pengaturan', 'Pengaturan', 'settings']
];

const MENU_LAIN = ['anggaran', 'lokasi', 'pengaturan']; // di HP masuk ke tombol Menu

// Contoh warna untuk pilihan di Pengaturan. Nilai lengkapnya ada di style.css.
const WARNA = [
  ['', 'Lavender', ['#d5dbf4', '#525e9f', '#d3eae0']],
  ['daun', 'Daun', ['#cfe4d5', '#3a6c52', '#f3e7cc']],
  ['toska', 'Toska', ['#c8e5e4', '#2b6d70', '#dbe9f4']],
  ['pasir', 'Pasir', ['#ebe0cc', '#75603f', '#f5e8c4']],
  ['kabut', 'Kabut', ['#d6dfe8', '#475b70', '#dfe9ea']]
];

const S = {
  mode: null,            // null = belum memilih, 'sheets', 'contoh'
  kirim: null,
  transaksi: [], masuk: [], kategori: [], anggaran: [], lokasi: [], sumber: [],
  siap: false, memuat: false, galat: '', kodeSalah: false,
  menu: 'ringkasan', bulan: iso(new Date()).slice(0, 7),
  cari: '', fKategori: '', fLokasi: '', fSumber: ''
};

/* ---------- Format ---------- */

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ikon = n => `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true">${IKON[n] || IKON.ellipsis}</svg>`;
const angka = n => Math.round(n).toLocaleString('id-ID');
const rp = n => (n < 0 ? '-' : '') + 'Rp' + angka(Math.abs(n));
const ringkas = n => {
  const f = (x, u) => x.toLocaleString('id-ID', { maximumFractionDigits: x < 10 ? 1 : 0 }) + u;
  return n >= 999.5e6 ? f(n / 1e9, ' M') : n >= 999500 ? f(n / 1e6, ' jt') : n >= 1000 ? f(n / 1000, ' rb') : angka(n);
};
const persenTeks = n => n.toLocaleString('id-ID', { maximumFractionDigits: 2 }) + '%';
const tgl = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d || 1, 12); };
const fmt = (s, o) => tgl(s).toLocaleDateString('id-ID', o);
const namaBulan = b => fmt(b, { month: 'long', year: 'numeric' });
const geser = (b, n) => { const d = tgl(b); d.setMonth(d.getMonth() + n); return iso(d).slice(0, 7); };
const hariIni = () => iso(new Date());
const jumlahHari = b => { const d = tgl(b); return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); };
const total = l => l.reduce((a, t) => a + t.jumlah, 0);
const diBulan = b => S.transaksi.filter(t => t.tanggal.startsWith(b));
const kelompok = (l, k) => { const m = new Map(); l.forEach(t => m.set(t[k], (m.get(t[k]) || 0) + t.jumlah)); return m; };
const urutBaru = l => l.map((t, i) => [t, i]).sort((a, b) => b[0].tanggal.localeCompare(a[0].tanggal) || b[1] - a[1]).map(x => x[0]);
const ikonKategori = n => (S.kategori.find(k => k.nama === n) || {}).ikon || 'ellipsis';
const labelHari = s => {
  if (s === hariIni()) return 'Hari ini';
  const k = new Date(); k.setDate(k.getDate() - 1);
  return s === iso(k) ? 'Kemarin' : fmt(s, { weekday: 'long', day: 'numeric', month: 'long' });
};

/* ---------- Tampilan ---------- */

function gambar() {
  if (!S.mode) { app.innerHTML = halamanMulai(); return; }
  const judul = MENU.find(m => m[0] === S.menu)[1];
  const pakaiBulan = ['ringkasan', 'transaksi', 'neraca', 'anggaran', 'lokasi'].includes(S.menu);
  const isi = !S.siap
    ? (S.galat ? kosong('triangle-alert', 'Data belum bisa dimuat', S.galat, ...(S.kodeSalah ? ['hubungkan', 'Masuk lagi'] : ['muat', 'Coba lagi'])) : '<p class="memuat">Memuat data…</p>')
    : { ringkasan, transaksi, neraca, anggaran, lokasi, pengaturan }[S.menu]();
  app.innerHTML = `
    <nav class="menu" aria-label="Menu utama">
      <p class="merek">${LOGO}Rekap Pengeluaran</p>
      ${MENU.map(([id, nama, ik]) => `<button data-aksi="menu" data-id="${id}" class="m-${id}" ${S.menu === id ? 'aria-current="page"' : ''}>${ikon(ik)}<span>${nama}</span></button>`).join('')}
      <button class="utama tambah" data-aksi="tambah">${ikon('plus')}<span>Catat</span></button>
      <button class="m-lain" data-aksi="lain" ${MENU_LAIN.includes(S.menu) ? 'aria-current="true"' : ''}>${ikon('menu')}<span>Menu</span></button>
    </nav>
    <main>
      ${S.mode === 'contoh' ? `<p class="info">Ini data contoh, perubahan tidak disimpan. ${PRATINJAU ? '' : '<button class="teks" data-aksi="hubungkan">Masuk dengan kode akses</button>'}</p>` : ''}
      ${S.siap && S.galat ? `<p class="info galat" role="alert">${esc(S.galat)} <button class="teks" data-aksi="${S.kodeSalah ? 'hubungkan' : 'muat'}">${S.kodeSalah ? 'Masuk lagi' : 'Coba lagi'}</button></p>` : ''}
      ${bedaVersi() ? '<p class="info galat">Versi web dan server berbeda. Perbarui Code.gs dan file di GitHub dari paket yang sama.</p>' : ''}
      <header>
        <h1>${judul}</h1>
        ${pakaiBulan ? pilihBulan() : ''}
      </header>
      ${isi}
    </main>`;
}

const bedaVersi = () => S.mode === 'sheets' && S.versi && S.versi !== VERSI.split('.')[0];

function pilihBulan() {
  const akhir = [...S.transaksi, ...S.masuk].reduce((a, t) => t.tanggal.slice(0, 7) > a ? t.tanggal.slice(0, 7) : a, hariIni().slice(0, 7));
  return `<div class="bulan">
    <button class="bulat" data-aksi="bulan" data-id="${geser(S.bulan, -1)}" aria-label="Bulan sebelumnya">${ikon('chevron-left')}</button>
    <strong aria-live="polite">${namaBulan(S.bulan)}</strong>
    <button class="bulat" data-aksi="bulan" data-id="${geser(S.bulan, 1)}" aria-label="Bulan berikutnya" ${S.bulan >= akhir ? 'disabled' : ''}>${ikon('chevron-right')}</button>
  </div>`;
}

const kosong = (ik, judul, teks, aksi, tombol) => `<section class="kosong">${ikon(ik)}<h2>${judul}</h2><p>${esc(teks)}</p>
  ${aksi ? `<button class="utama" data-aksi="${aksi}">${tombol}</button>` : ''}</section>`;

function halamanMulai() {
  return `<main class="mulai">
    ${LOGO}
    <h1>Rekap Pengeluaran</h1>
    <p>Catat pengeluaran dari HP atau laptop. Datanya tersimpan di Google Sheets milik Anda.</p>
    ${formMasukAplikasi()}
    <button class="teks" data-aksi="contoh">Coba dengan data contoh</button>
  </main>`;
}

const formMasukAplikasi = () => POLA_URL.test(API_URL) ? `<form data-form="hubung">
  <label>Kode akses<input name="kode" type="password" required autocomplete="current-password"><small>Kode yang Anda ketik di tab ADMIN pada spreadsheet.</small></label>
  <p class="salah" role="alert"></p>
  <button class="utama">Masuk</button>
</form>` : `<p class="info galat">Server belum diatur. Isi API_URL di file config.js dengan URL aplikasi web yang berakhiran /exec.</p>`;

/* Ringkasan */

function ringkasan() {
  const isi = diBulan(S.bulan);
  if (!S.transaksi.length) return kosong('receipt-text', 'Belum ada pengeluaran', 'Catat pengeluaran pertama, lalu ringkasannya muncul di sini.', 'tambah', 'Catat pengeluaran');
  const jml = total(isi), n = jumlahHari(S.bulan), kini = S.bulan === hariIni().slice(0, 7);
  // Hanya kategori yang batasnya sudah terhitung yang dibandingkan.
  const bagi = bagiBulan(), pos = bagi.items.filter(x => x.batas !== null), batas = total(pos.map(x => ({ jumlah: x.batas })));
  const terpakai = total(isi.filter(t => pos.some(x => x.nama === t.kategori)));
  const tunggu = bagi.persen > 0 && !bagi.masuk;
  const hariJalan = kini ? new Date().getDate() : n;

  const lalu = geser(S.bulan, -1);
  const sampai = `${lalu}-${String(kini ? hariJalan : 31).padStart(2, '0')}`;
  const jmlLalu = total(diBulan(lalu).filter(t => t.tanggal <= sampai));
  const beda = jmlLalu ? Math.round((jml - jmlLalu) / jmlLalu * 100) : null;
  const acuan = fmt(lalu, { month: 'long' });
  const banding = beda === null ? `Belum ada data ${acuan} untuk dibandingkan`
    : beda === 0 ? `Sama dengan ${acuan}${kini ? ' di tanggal yang sama' : ''}`
    : `${ikon(beda < 0 ? 'arrow-down-right' : 'arrow-up-right')} ${Math.abs(beda)}% ${beda < 0 ? 'lebih hemat' : 'lebih boros'} dari ${acuan}${kini ? ' di tanggal yang sama' : ''}`;

  return `<div class="kisi">
    <section class="sorot">
      <h2>Total pengeluaran</h2>
      <p class="besar">${rp(jml)}</p>
      <p class="banding">${banding}</p>
      ${batas ? `${meter(terpakai, batas)}<p class="dua"><span>${terpakai > batas ? `Lewat ${rp(terpakai - batas)}` : `Sisa ${rp(batas - terpakai)}`}</span><span>dari anggaran ${rp(batas)}</span>${pos.length < S.kategori.length ? `<small>Dihitung dari ${pos.length} kategori yang punya anggaran.</small>` : ''}</p>`
        : tunggu ? '' : `<button class="teks" data-aksi="menu" data-id="anggaran">Atur anggaran bulanan</button>`}
      ${tunggu ? `<button class="teks" data-aksi="masuk">Catat dana masuk untuk menghitung anggaran persen</button>` : ''}
      <dl><div><dt>Rata-rata per hari</dt><dd>${rp(jml / hariJalan)}</dd></div><button data-aksi="menu" data-id="neraca"><dt>Saldo semua dana</dt><dd>${rp(hitungNeraca().akhir)}</dd></button></dl>
      ${tren()}
    </section>
    ${kalender(isi)}
    ${peringkat('Per kategori', isi, 'kategori', 'anggaran')}
    ${peringkat('Dari sumber dana', isi, 'sumber', 'neraca')}
    ${peringkat('Per lokasi', isi, 'lokasi', 'lokasi')}
    <section class="kartu"><h2>Terbaru</h2>
      ${isi.length ? `<ul class="daftar">${urutBaru(isi).slice(0, 5).map(t => barisTransaksi(t, true)).join('')}</ul><button class="teks" data-aksi="menu" data-id="transaksi">Lihat semua transaksi</button>` : '<p class="redup">Belum ada transaksi bulan ini.</p>'}
    </section>
  </div>`;
}

const HAMPIR = 0.8; // mulai memberi peringatan saat 80% batas terpakai
const keadaan = (n, batas) => n > batas ? 'lewat' : n && n >= batas * HAMPIR ? 'hampir' : '';
const meter = (n, batas) => {
  const isi = batas ? n / batas * 100 : n ? 100 : 0;
  return `<div class="meter ${keadaan(n, batas)}" role="img" aria-label="Terpakai ${Math.round(isi)}%"><i style="width:${Math.min(100, isi)}%"></i></div>`;
};

function kalender(isi) {
  const per = kelompok(isi, 'tanggal'), maks = Math.max(1, ...per.values());
  const kosongAwal = (tgl(S.bulan).getDay() + 6) % 7;
  const sel = Array.from({ length: jumlahHari(S.bulan) }, (_, i) => {
    const s = `${S.bulan}-${String(i + 1).padStart(2, '0')}`, v = per.get(s) || 0;
    const tk = v ? Math.min(4, Math.ceil(Math.sqrt(v / maks) * 4)) : 0;
    return `<button data-aksi="hari" data-id="${s}" class="t${tk} ${s === hariIni() ? 'kini' : ''}" aria-label="${fmt(s, { day: 'numeric', month: 'long' })}: ${rp(v)}"><b>${i + 1}</b><small>${v ? ringkas(v) : ''}</small></button>`;
  }).join('');
  return `<section class="kartu kalender"><h2>Kalender harian</h2>
    <div class="minggu">${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(h => `<span>${h}</span>`).join('')}</div>
    <div class="sel">${'<i></i>'.repeat(kosongAwal)}${sel}</div>
    <p class="redup">Makin pekat warnanya, makin besar pengeluaran hari itu. Ketuk tanggal untuk melihat rinciannya.</p></section>`;
}

const KELOMPOK = {
  kategori: ['', 'Atur anggaran', n => ikonKategori(n)],
  lokasi: ['Tanpa lokasi', 'Kelola lokasi', () => 'map-pin'],
  sumber: ['Sumber belum diisi', 'Lihat neraca', () => 'landmark']
};

function peringkat(judul, isi, kolom, menu) {
  const l = [...kelompok(isi, kolom)].sort((a, b) => b[1] - a[1]), maks = l.length ? l[0][1] : 1, jml = total(isi);
  const [tanpa, tautan, ik] = KELOMPOK[kolom];
  return `<section class="kartu"><h2>${judul}</h2>
    ${l.length ? `<ul class="batang">${l.map(([nama, v]) => `<li><button data-aksi="saring" data-kolom="${kolom}" data-id="${esc(nama || '-')}">
      <span>${ikon(ik(nama))}${esc(nama || tanpa)}</span><span><b>${rp(v)}</b> <small>${Math.round(v / jml * 100)}%</small></span>
      <i style="width:${v / maks * 100}%"></i></button></li>`).join('')}</ul>` : '<p class="redup">Belum ada pengeluaran bulan ini.</p>'}
    <button class="teks" data-aksi="menu" data-id="${menu}">${tautan}</button></section>`;
}

function tren() {
  const l = Array.from({ length: 6 }, (_, i) => geser(S.bulan, i - 5)).map(b => [b, total(diBulan(b))]);
  const maks = Math.max(1, ...l.map(x => x[1]));
  return `<div class="tren" role="group" aria-label="Enam bulan terakhir">
    ${l.map(([b, v]) => `<button data-aksi="bulan" data-id="${b}" ${b === S.bulan ? 'aria-current="true"' : ''} aria-label="${namaBulan(b)}: ${rp(v)}"><span>${v ? ringkas(v) : '0'}</span><i style="height:${v / maks * 92}px"></i><small>${fmt(b, { month: 'short' })}</small></button>`).join('')}
  </div>`;
}

const barisTransaksi = (t, pakaiTanggal) => `<li><button data-aksi="ubah" data-id="${esc(t.id)}">
  <span class="lencana">${ikon(ikonKategori(t.kategori))}</span>
  <span class="ket"><b>${esc(t.catatan || t.kategori)}</b><small>${[pakaiTanggal ? labelHari(t.tanggal) : t.catatan && t.kategori, t.lokasi, t.sumber || 'Sumber belum diisi'].filter(Boolean).map(esc).join(' · ')}</small></span>
  <b class="nominal">${rp(t.jumlah)}</b></button></li>`;

/* Transaksi */

function transaksi() {
  const opsi = (l, v, semua) => `<option value="">${semua}</option>` + l.map(n => `<option ${n === v ? 'selected' : ''}>${esc(n)}</option>`).join('');
  return `<div class="saring">
      <label class="cari">${ikon('search')}<input id="cari" type="search" placeholder="Cari catatan" aria-label="Cari catatan" value="${esc(S.cari)}"></label>
      <select id="f-kategori" aria-label="Kategori">${opsi(S.kategori.map(k => k.nama), S.fKategori, 'Semua kategori')}</select>
      <select id="f-lokasi" aria-label="Lokasi">${opsi(S.lokasi.map(k => k.nama), S.fLokasi, 'Semua lokasi')}<option value="-" ${S.fLokasi === '-' ? 'selected' : ''}>Tanpa lokasi</option></select>
      <select id="f-sumber" aria-label="Sumber dana">${opsi(S.sumber.map(k => k.nama), S.fSumber, 'Semua sumber dana')}<option value="-" ${S.fSumber === '-' ? 'selected' : ''}>Sumber belum diisi</option></select>
    </div><div id="hasil">${hasil()}</div>`;
}

function tersaring() {
  const q = S.cari.trim().toLowerCase();
  return urutBaru(diBulan(S.bulan)).filter(t => (!S.fKategori || t.kategori === S.fKategori)
    && (!S.fLokasi || t.lokasi === (S.fLokasi === '-' ? '' : S.fLokasi))
    && (!S.fSumber || t.sumber === (S.fSumber === '-' ? '' : S.fSumber))
    && (!q || [t.catatan, t.kategori, t.lokasi, t.sumber, t.metode].join(' ').toLowerCase().includes(q)));
}

function hasil() {
  const l = tersaring();
  if (!l.length) return S.cari || S.fKategori || S.fLokasi || S.fSumber
    ? kosong('search', 'Tidak ada yang cocok', 'Ubah kata kunci atau saringannya.', 'reset', 'Hapus saringan')
    : kosong('receipt-text', 'Belum ada transaksi', `Tidak ada pengeluaran di ${namaBulan(S.bulan)}.`, 'tambah', 'Catat pengeluaran');
  const hari = new Map();
  l.forEach(t => hari.set(t.tanggal, [...(hari.get(t.tanggal) || []), t]));
  return `<p class="dua jumlah"><span>${angka(l.length)} transaksi</span><b>${rp(total(l))}</b></p>` + [...hari].map(([s, x]) =>
    `<section class="kartu hari"><h2><span>${labelHari(s)}</span><span>${rp(total(x))}</span></h2><ul class="daftar">${x.map(t => barisTransaksi(t)).join('')}</ul></section>`).join('');
}

/* Neraca */

function hitungNeraca() {
  const awalBulan = S.bulan + '-01', dalam = t => t.tanggal.startsWith(S.bulan), sebelum = t => t.tanggal < awalBulan;
  const nama = S.sumber.map(x => x.nama);
  const baris = [...S.sumber];
  if ([...S.transaksi, ...S.masuk].some(t => !nama.includes(t.sumber) && (dalam(t) || sebelum(t)))) baris.push({ nama: '', keterangan: 'Catatan tanpa sumber dana', saldoAwal: 0 });
  const rinci = baris.map(x => {
    const punya = t => x.nama ? t.sumber === x.nama : !nama.includes(t.sumber);
    const m = S.masuk.filter(punya), k = S.transaksi.filter(punya);
    const awal = x.saldoAwal + total(m.filter(sebelum)) - total(k.filter(sebelum));
    const masuk = total(m.filter(dalam)), keluar = total(k.filter(dalam));
    return { ...x, awal, masuk, keluar, akhir: awal + masuk - keluar };
  });
  const jml = f => rinci.reduce((a, x) => a + x[f], 0);
  return { rinci, awal: jml('awal'), masuk: jml('masuk'), keluar: jml('keluar'), akhir: jml('akhir') };
}

const susunan = n => `<dl class="susunan">
  <div><dt>Saldo awal bulan</dt><dd>${rp(n.awal)}</dd></div>
  <div><dt>Dana masuk</dt><dd>${n.masuk ? '+' : ''}${rp(n.masuk)}</dd></div>
  <div><dt>Pengeluaran</dt><dd>${rp(-n.keluar)}</dd></div>
  <div class="akhir"><dt>Saldo akhir</dt><dd>${rp(n.akhir)}</dd></div></dl>`;

function neraca() {
  const n = hitungNeraca();
  const masuk = urutBaru(S.masuk.filter(t => t.tanggal.startsWith(S.bulan)));
  return `<div class="kisi neraca">
    <section class="sorot"><h2>Semua sumber dana</h2>${susunan(n)}</section>
    <section class="kartu"><h2>Dana masuk</h2>
      ${masuk.length ? `<ul class="daftar">${masuk.map(t => `<li><button data-aksi="masuk" data-id="${esc(t.id)}"><span class="lencana">${ikon('arrow-down-left')}</span>
        <span class="ket"><b>${esc(t.catatan || 'Dana masuk')}</b><small>${labelHari(t.tanggal)} · ${esc(t.sumber || 'Sumber belum diisi')}</small></span><b class="nominal">${rp(t.jumlah)}</b></button></li>`).join('')}</ul>` : '<p class="redup">Belum ada dana masuk bulan ini.</p>'}
      <button class="kedua" data-aksi="masuk">${ikon('plus')}Catat dana masuk</button></section>
    ${n.rinci.map(x => `<section class="kartu sumber"><div class="pos"><span class="lencana">${ikon(x.nama ? 'landmark' : 'triangle-alert')}</span>
      <span class="ket"><b>${esc(x.nama || 'Sumber belum diisi')}</b><small>${esc(x.keterangan || 'Tanpa keterangan')}</small></span>
      ${x.nama ? `<button class="bulat" data-aksi="sumber" data-id="${esc(x.nama)}" aria-label="Ubah sumber dana ${esc(x.nama)}">${ikon('pencil')}</button>` : ''}</div>
      ${susunan(x)}
      ${x.nama && x.akhir < 0 ? `<p class="status lewat">${ikon('triangle-alert')}Pengeluaran melebihi dananya</p>` : ''}
      <button class="teks" data-aksi="saring" data-kolom="sumber" data-id="${esc(x.nama || '-')}">Lihat pengeluarannya</button></section>`).join('')}
  </div><button class="kedua" data-aksi="sumber">${ikon('plus')}Tambah sumber dana</button>`;
}

/* Anggaran */

const bagiBulan = () => hitungBagi(
  S.kategori.map(k => { const a = anggaranBerlaku(S.anggaran, k, S.bulan); return { nama: k.nama, ikon: k.ikon, persen: a.persen, rupiah: a.rupiah }; }),
  total(S.masuk.filter(t => t.tanggal.startsWith(S.bulan))));

const sisaBagi = b => b.persen > 100 ? `Lebih ${persenTeks(bulat2(b.persen - 100))}. Kurangi dulu sampai 100%.`
  : `Terbagi ${persenTeks(b.persen)}, belum dibagi ${persenTeks(bulat2(100 - b.persen))}${b.masuk ? ` (${rp(b.dasar * (100 - b.persen) / 100)})` : ''}`;

function anggaran() {
  const per = kelompok(diBulan(S.bulan), 'kategori'), b = bagiBulan();
  return `<div class="kisi rata"><section class="sorot lebar"><h2>Pembagian dana masuk</h2>
      <dl class="susunan"><div><dt>Dana masuk bulan ini</dt><dd>${rp(b.masuk)}</dd></div>
      <div><dt>Biaya tetap (rupiah)</dt><dd>${rp(-b.tetap)}</dd></div>
      <div class="akhir"><dt>Siap dibagi</dt><dd>${rp(b.dasar)}</dd></div></dl>
      <div class="meter" role="img" aria-label="Terbagi ${persenTeks(b.persen)}"><i style="width:${Math.min(100, b.persen)}%"></i></div>
      <p class="banding">${sisaBagi(b)}</p>
      ${!b.masuk ? `<p class="catatan">${ikon('triangle-alert')}<span>Belum ada dana masuk di ${namaBulan(S.bulan)}, jadi batas persen belum bisa dihitung.</span></p>`
        : b.persen && !b.dasar ? `<p class="catatan">${ikon('triangle-alert')}<span>Dana masuk habis untuk biaya tetap, jadi tidak ada yang bisa dibagi dengan persen.</span></p>` : ''}
      <div class="tombol"><button class="utama" data-aksi="bagi">Atur pembagian</button>${b.masuk ? '' : '<button class="kedua terang" data-aksi="masuk">Catat dana masuk</button>'}</div></section>
  ${b.items.map(x => {
    const v = per.get(x.nama) || 0, ada = x.batas !== null, k = ada ? keadaan(v, x.batas) : '';
    const aturan = x.persen ? persenTeks(x.persen) : x.rupiah ? 'Tetap' : '';
    return `<button class="kartu pos" data-aksi="kategori" data-id="${esc(x.nama)}"><span class="lencana">${ikon(x.ikon)}</span>
      <span class="ket"><b>${esc(x.nama)}${aturan ? ` <span class="aturan">${aturan}</span>` : ''}</b><small>${ada ? `${rp(v)} dari ${rp(x.batas)}` : x.persen ? `${rp(v)}, menunggu dana masuk` : `${rp(v)}, tanpa batas`}</small></span>
      <span class="status ${k}">${!ada ? ikon('pencil') : k === 'lewat' ? `${ikon('triangle-alert')}Lewat ${ringkas(v - x.batas)}` : k ? `${ikon('triangle-alert')}Hampir habis` : `Sisa ${ringkas(x.batas - v)}`}</span>
      ${ada ? meter(v, x.batas) : ''}</button>`;
  }).join('')}</div>
  <button class="kedua" data-aksi="kategori">${ikon('plus')}Tambah kategori</button>`;
}

/* Lokasi */

function lokasi() {
  if (!S.lokasi.length) return kosong('map-pin', 'Belum ada lokasi', 'Tambahkan tempat Anda biasa mengeluarkan uang, misalnya rumah, kantor, atau pasar.', 'lokasi', 'Tambah lokasi');
  const isi = diBulan(S.bulan), per = kelompok(isi, 'lokasi');
  return `<div class="kisi rata">${S.lokasi.map(k => `<div class="kartu pos lok"><span class="lencana">${ikon('map-pin')}</span>
      <span class="ket"><b>${esc(k.nama)}</b><small>${esc(k.keterangan || 'Tanpa keterangan')}</small></span>
      <button class="bulat" data-aksi="lokasi" data-id="${esc(k.nama)}" aria-label="Ubah lokasi ${esc(k.nama)}">${ikon('pencil')}</button>
      <button class="lihat" data-aksi="saring" data-kolom="lokasi" data-id="${esc(k.nama)}"><b>${rp(per.get(k.nama) || 0)}</b><span>${isi.filter(t => t.lokasi === k.nama).length} transaksi ${ikon('chevron-right')}</span></button></div>`).join('')}</div>
    <button class="kedua" data-aksi="lokasi">${ikon('plus')}Tambah lokasi</button>`;
}

/* Pengaturan */

function pengaturan() {
  const tema = simpanan.baca('tema') || 'auto';
  return `<div class="kisi">
    <section class="kartu"><h2>Tampilan</h2><div class="pilih" role="radiogroup" aria-label="Tema">
      ${[['auto', 'Ikut perangkat', 'monitor'], ['light', 'Terang', 'sun'], ['dark', 'Gelap', 'moon']].map(([v, n, ik]) => `<label><input type="radio" name="tema" value="${v}" ${v === tema ? 'checked' : ''}><span>${ikon(ik)}${n}</span></label>`).join('')}</div>
      <h2>Paduan warna</h2><div class="pilih" role="radiogroup" aria-label="Paduan warna">
      ${WARNA.map(([v, n, c]) => `<label><input type="radio" name="warna" value="${v}" ${v === (simpanan.baca('warna') || '') ? 'checked' : ''}><span><span class="contoh">${c.map(x => `<i style="background:${x}"></i>`).join('')}</span>${n}</span></label>`).join('')}</div></section>
    ${PRATINJAU ? '' : `<section class="kartu"><h2>Ekspor data</h2><p class="redup">Unduh ${angka(S.transaksi.length)} pengeluaran dan ${angka(S.masuk.length)} dana masuk sebagai file CSV untuk Excel atau Google Sheets.</p>
      <button class="kedua" data-aksi="ekspor">${ikon('download')}Unduh CSV</button></section>`}
    <section class="kartu"><h2>Penyimpanan</h2>
      ${S.mode === 'sheets' ? `<p class="redup">Terhubung ke Google Sheets. Untuk mengganti kode akses, ketik kode baru di tab ADMIN pada spreadsheet.</p>
        <div class="tombol"><button class="kedua" data-aksi="muat">${ikon('refresh-cw')}${S.memuat ? 'Memuat…' : 'Muat ulang data'}</button><button class="kedua bahaya" data-aksi="putus">Keluar</button></div>`
      : `<p class="redup">Sedang memakai data contoh.</p>${PRATINJAU ? '' : `<button class="utama" data-aksi="hubungkan">${ikon('link')}Masuk dengan kode akses</button>`}`}
      ${S.mode === 'sheets' ? `<p class="redup versi">Versi web ${VERSI}, versi server ${esc(S.versi || '?')}.</p>` : ''}</section>
  </div>`;
}

/* ---------- Dialog ---------- */

function bukaDialog(judul, isi) {
  dialog.innerHTML = `<div class="kepala"><h2 id="dialog-judul">${judul}</h2><button class="bulat" data-aksi="tutup" aria-label="Tutup">${ikon('x')}</button></div>${isi}`;
  if (!dialog.open) dialog.showModal();
}

const pilihan = (nama, l, v) => l.map(([nilai, teks, ik]) =>
  `<label><input type="radio" name="${nama}" value="${esc(nilai)}" ${nilai === v ? 'checked' : ''} required><span>${ik ? ikon(ik) : ''}${teks ? esc(teks) : ''}</span></label>`).join('');

const kaki = (hapus, label = 'Simpan') => `<div class="tombol kaki"><p class="salah" role="alert"></p>${hapus ? `<button type="button" class="kedua bahaya" data-aksi="hapus">${ikon('trash-2')}Hapus</button>` : ''}<button class="utama">${label}</button></div>`;

const kolomUang = (nama, v, wajib) => `<span class="uang"><span>Rp</span><input name="${nama}" inputmode="numeric" autocomplete="off" placeholder="0" value="${v ? angka(v) : ''}" ${wajib ? 'required' : ''}></span>`;

const pilihSumber = v => `<label>Sumber dana<select name="sumber" required><option value="">Pilih sumber</option>${S.sumber.map(x => `<option ${x.nama === v ? 'selected' : ''}>${esc(x.nama)}</option>`).join('')}</select></label>`;

function formMasuk(t) {
  const baru = !t;
  t = t || { id: idBaru(), jumlah: 0, tanggal: hariIni(), sumber: S.sumber.length === 1 ? S.sumber[0].nama : '', catatan: '' };
  bukaDialog(baru ? 'Catat dana masuk' : 'Ubah dana masuk', `<form data-form="masuk" data-id="${esc(t.id)}">
    <label class="nominal-besar">Jumlah${kolomUang('jumlah', t.jumlah, true)}</label>
    <div class="sebaris"><label>Tanggal<input name="tanggal" type="date" required value="${t.tanggal}"></label>${pilihSumber(t.sumber)}</div>
    <label>Catatan<input name="catatan" maxlength="200" autocomplete="off" placeholder="Opsional, misalnya gaji" value="${esc(t.catatan)}"></label>
    ${kaki(!baru)}</form>`);
  if (baru) $('[name=jumlah]', dialog).focus();
}

function formSumber(nama) {
  const v = S.sumber.find(x => x.nama === nama) || { nama: '', keterangan: '', saldoAwal: 0 };
  bukaDialog(nama ? 'Ubah sumber dana' : 'Tambah sumber dana', `<form data-form="sumber" data-id="${esc(v.nama)}">
    <label>Nama sumber dana<input name="nama" required maxlength="40" autocomplete="off" placeholder="Misalnya Rekening BCA" value="${esc(v.nama)}"></label>
    <label>Saldo awal${kolomUang('saldoAwal', v.saldoAwal)}<small>Uang yang sudah ada sebelum catatan pertama.</small></label>
    <label>Keterangan<input name="keterangan" maxlength="120" autocomplete="off" placeholder="Opsional" value="${esc(v.keterangan)}"></label>
    ${kaki(nama)}</form>`);
}

function formTransaksi(t) {
  const baru = !t, akhir = simpanan.baca('terakhir') || {};
  t = t || { id: idBaru(), jumlah: 0, tanggal: hariIni(), kategori: '', catatan: '',
    lokasi: S.lokasi.some(l => l.nama === akhir.lokasi) ? akhir.lokasi : '', metode: akhir.metode || METODE[0],
    sumber: S.sumber.some(x => x.nama === akhir.sumber) ? akhir.sumber : '' };
  const metode = METODE.includes(t.metode) || !t.metode ? METODE : [...METODE, t.metode];
  bukaDialog(baru ? 'Catat pengeluaran' : 'Ubah pengeluaran', `<form data-form="transaksi" data-id="${esc(t.id)}">
    <label class="nominal-besar">Jumlah${kolomUang('jumlah', t.jumlah, true)}</label>
    ${pilihSumber(t.sumber)}
    <fieldset><legend>Kategori</legend><div class="pilih">${pilihan('kategori', S.kategori.map(k => [k.nama, k.nama, k.ikon]), t.kategori)}</div></fieldset>
    <div class="sebaris"><label>Tanggal<input name="tanggal" type="date" required value="${t.tanggal}"></label>
    <label>Lokasi<select name="lokasi"><option value="">Tanpa lokasi</option>${S.lokasi.map(l => `<option ${l.nama === t.lokasi ? 'selected' : ''}>${esc(l.nama)}</option>`).join('')}<option value="+baru">+ Tambah lokasi…</option></select></label></div>
    <label class="lokasi-baru" hidden>Nama lokasi baru<input name="lokasiBaru" maxlength="40" autocomplete="off"></label>
    <label>Catatan<input name="catatan" maxlength="200" autocomplete="off" placeholder="Opsional, misalnya makan siang" value="${esc(t.catatan)}"></label>
    <fieldset><legend>Metode bayar</legend><div class="pilih">${pilihan('metode', metode.map(m => [m, m]), t.metode)}</div></fieldset>
    ${kaki(!baru)}</form>`);
  if (baru) $('[name=jumlah]', dialog).focus();
}

/* Satu baris isian batas: satuan dan nilainya. Nilai dibaca lagi oleh bacaBatas(). */
const isianBatas = (nama, a, singkat) => {
  const jenis = a.persen ? 'persen' : a.rupiah ? 'rupiah' : 'bebas';
  const opsi = singkat ? { persen: '%', rupiah: 'Rp', bebas: 'Bebas' } : { persen: 'Persen (%)', rupiah: 'Rupiah (Rp)', bebas: 'Tanpa batas' };
  return `<span class="batas" data-nama="${esc(nama)}"><select aria-label="Jenis batas ${esc(nama)}">${Object.entries(opsi).map(([v, t]) => `<option value="${v}" ${v === jenis ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <input class="nilai" aria-label="Nilai batas ${esc(nama)}" autocomplete="off" inputmode="decimal" placeholder="0" value="${a.persen ? String(a.persen).replace('.', ',') : a.rupiah ? angka(a.rupiah) : ''}" ${jenis === 'bebas' ? 'hidden' : ''}></span>`;
};

const bacaBatas = el => {
  const jenis = $('select', el).value, v = $('.nilai', el).value;
  return { persen: jenis === 'persen' ? bulat2(Number(v.replace(',', '.')) || 0) : 0, rupiah: jenis === 'rupiah' ? bacaUang(v) : 0 };
};

/* Hitungan langsung di dialog, memakai isian yang belum disimpan. */
function hitungDialog() {
  const hasil = $('.hitung', dialog);
  if (!hasil) return;
  const isian = new Map([...dialog.querySelectorAll('.batas')].map(el => [el.dataset.nama, bacaBatas(el)]));
  const b0 = bagiBulan(), items = b0.items.map(x => ({ ...x, ...isian.get(x.nama) }));
  if (isian.has('')) items.push({ nama: '', ...isian.get('') });
  const b = hitungBagi(items, b0.masuk);
  dialog.querySelectorAll('[data-batas]').forEach(el => {
    const x = b.items.find(y => y.nama === el.dataset.batas);
    el.textContent = x.batas !== null ? rp(x.batas) : x.persen ? 'Menunggu dana masuk' : 'Tanpa batas';
  });
  hasil.textContent = sisaBagi(b);
  hasil.classList.toggle('lebih', b.persen > 100);
}

const mulaiBerlaku = () => `<p class="redup">Berlaku mulai ${namaBulan(S.bulan)} dan dipakai lagi di bulan berikutnya. Bulan sebelumnya tidak berubah.</p>`;

function formKategori(nama) {
  const k = S.kategori.find(x => x.nama === nama), v = k || { nama: '', ikon: 'gift' }, tetap = nama === 'Lainnya';
  bukaDialog(k ? 'Ubah kategori' : 'Tambah kategori', `<form data-form="kategori" data-id="${esc(v.nama)}">
    <label>Nama<input name="nama" required maxlength="30" autocomplete="off" value="${esc(v.nama)}" ${tetap ? 'readonly' : ''}></label>
    <fieldset><legend>Batas per bulan</legend>${isianBatas(v.nama, k ? anggaranBerlaku(S.anggaran, k, S.bulan) : { persen: 0, rupiah: 0 })}
      <p class="dua hasil-batas"><span>Batas ${fmt(S.bulan, { month: 'long' })}</span><b data-batas="${esc(v.nama)}"></b></p><p class="hitung" aria-live="polite"></p></fieldset>
    ${mulaiBerlaku()}
    <fieldset><legend>Ikon</legend><div class="pilih ikon-saja">${pilihan('ikon', IKON_KATEGORI.map(i => [i, '', i]), v.ikon)}</div></fieldset>
    ${kaki(k && !tetap)}</form>`);
  dialog.querySelectorAll('[name=ikon]').forEach((el, i) => el.setAttribute('aria-label', `Ikon ${i + 1}`));
  hitungDialog();
}

function formBagi() {
  const b = bagiBulan();
  bukaDialog('Atur pembagian', `<form data-form="bagi" data-bulan="${S.bulan}">
    ${mulaiBerlaku()}
    <ul class="bagi">${b.items.map(x => `<li><span class="ket"><b>${esc(x.nama)}</b><small data-batas="${esc(x.nama)}"></small></span>${isianBatas(x.nama, x, true)}</li>`).join('')}</ul>
    <div class="tombol kaki"><p class="hitung" aria-live="polite"></p><p class="salah" role="alert"></p><button class="utama">Simpan</button></div></form>`);
  hitungDialog();
}

function formLokasi(nama) {
  const v = S.lokasi.find(x => x.nama === nama) || { nama: '', keterangan: '' };
  bukaDialog(nama ? 'Ubah lokasi' : 'Tambah lokasi', `<form data-form="lokasi" data-id="${esc(v.nama)}">
    <label>Nama lokasi<input name="nama" required maxlength="40" autocomplete="off" placeholder="Misalnya Pasar Minggu" value="${esc(v.nama)}"></label>
    <label>Keterangan<input name="keterangan" maxlength="120" autocomplete="off" placeholder="Opsional, misalnya alamat" value="${esc(v.keterangan)}"></label>
    ${kaki(nama)}</form>`);
}

function rincianHari(s) {
  const l = diBulan(S.bulan).filter(t => t.tanggal === s);
  bukaDialog(fmt(s, { weekday: 'long', day: 'numeric', month: 'long' }), l.length
    ? `<p class="besar">${rp(total(l))}</p><ul class="daftar">${l.map(t => barisTransaksi(t)).join('')}</ul>` : '<p class="redup">Tidak ada pengeluaran di tanggal ini.</p>');
}

function konfirmasi(jenis, id) {
  const n = S.transaksi.filter(t => t[jenis] === id).length;
  const teks = jenis === 'sumber' ? `Sumber dana "${esc(id)}" akan dihapus.` : jenis === 'masuk' ? 'Dana masuk ini akan dihapus dan tidak bisa dikembalikan.'
    : jenis === 'transaksi' ? 'Transaksi ini akan dihapus dan tidak bisa dikembalikan.'
    : jenis === 'kategori' ? `${n} transaksi di kategori "${esc(id)}" akan dipindah ke "Lainnya".`
    : `${n} transaksi di "${esc(id)}" tetap ada, tetapi menjadi tanpa lokasi.`;
  bukaDialog(`Hapus ${{ sumber: 'sumber dana', masuk: 'dana masuk' }[jenis] || jenis}?`, `<form data-form="hapus" data-jenis="${jenis}" data-id="${esc(id)}"><p>${teks}</p><p class="salah" role="alert"></p>
    <div class="tombol"><button type="button" class="kedua" data-aksi="tutup">Batal</button><button class="utama merah">Hapus</button></div></form>`);
}

/* ---------- Data ---------- */

const idBaru = () => crypto.randomUUID ? crypto.randomUUID() : 'trx-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10);

const ISI = ['transaksi', 'masuk', 'kategori', 'anggaran', 'lokasi', 'sumber'];

function gantiCatatan(jenis, t) {
  const i = S[jenis].findIndex(x => x.id === t.id), l = [...S[jenis]];
  if (i < 0) l.push(t); else l[i] = t;
  pakai({ [jenis]: l });
  return i < 0;
}

function pakai(data) {
  for (const k of ISI) S[k] = data[k] || S[k];
  if (data.versi) S.versi = data.versi;
  Object.assign(S, { siap: true, galat: '', kodeSalah: false });
  if (S.mode === 'sheets') simpanan.tulis('cadangan', Object.fromEntries(ISI.map(k => [k, S[k]])));
}

async function muat() {
  S.memuat = true; S.galat = ''; gambar();
  try { pakai(await S.kirim('muat')); } catch (e) { S.galat = e.message; S.kodeSalah = e.kode === 'MASUK'; }
  S.memuat = false; gambar();
}

function mulaiSheets(token) {
  S.mode = 'sheets'; S.kirim = sumberSheets(API_URL, token);
  const c = simpanan.baca('cadangan');
  if (c) Object.assign(S, c, { siap: true });
  return muat();
}

function mulaiContoh() { S.mode = 'contoh'; S.kirim = sumberContoh(); return muat(); }

function kabari(teks) {
  toast.textContent = teks; toast.className = 'tampil';
  clearTimeout(kabari.t); kabari.t = setTimeout(() => { toast.className = ''; }, 2600);
}

const bacaUang = s => Number(String(s).replace(/\D/g, ''));

const KIRIM = {
  async hubung(f) {
    const { token } = await sumberSheets(API_URL)('masuk', { kode: f.kode.value.trim() });
    const kirim = sumberSheets(API_URL, token), data = await kirim('muat');
    simpanan.tulis('sesi', { url: API_URL, token });
    Object.assign(S, { mode: 'sheets', kirim, menu: 'ringkasan' });
    pakai(data);
    return 'Berhasil masuk';
  },
  async transaksi(f) {
    const d = new FormData(f), jumlah = bacaUang(d.get('jumlah'));
    if (!jumlah) throw new Error('Isi jumlah pengeluaran.');
    let lok = d.get('lokasi');
    if (lok === '+baru') {
      const nama = d.get('lokasiBaru').trim();
      if (!nama) throw new Error('Isi nama lokasi baru.');
      const ada = S.lokasi.find(l => l.nama.toLowerCase() === nama.toLowerCase());
      if (!ada) pakai(await S.kirim('simpanLokasi', { nama, keterangan: '' }));
      lok = ada ? ada.nama : nama;
    }
    const t = await S.kirim('simpanTransaksi', { id: f.dataset.id, tanggal: d.get('tanggal'), jumlah, kategori: d.get('kategori'), lokasi: lok, catatan: d.get('catatan').trim(), metode: d.get('metode'), sumber: d.get('sumber') });
    const baru = gantiCatatan('transaksi', t);
    simpanan.tulis('terakhir', { lokasi: t.lokasi, metode: t.metode, sumber: t.sumber });
    S.bulan = t.tanggal.slice(0, 7);
    return baru ? 'Pengeluaran dicatat' : 'Perubahan disimpan';
  },
  async masuk(f) {
    const d = new FormData(f), jumlah = bacaUang(d.get('jumlah'));
    if (!jumlah) throw new Error('Isi jumlah dana masuk.');
    const t = await S.kirim('simpanMasuk', { id: f.dataset.id, tanggal: d.get('tanggal'), jumlah, sumber: d.get('sumber'), catatan: d.get('catatan').trim() });
    const baru = gantiCatatan('masuk', t);
    S.bulan = t.tanggal.slice(0, 7);
    return baru ? 'Dana masuk dicatat' : 'Perubahan disimpan';
  },
  async sumber(f) {
    const d = new FormData(f), nama = d.get('nama').trim(), lama = f.dataset.id;
    pakai(await S.kirim('simpanSumber', { lama, nama, keterangan: d.get('keterangan').trim(), saldoAwal: bacaUang(d.get('saldoAwal')) }));
    if (S.fSumber === lama) S.fSumber = lama && nama;
    return 'Sumber dana disimpan';
  },
  async kategori(f) {
    const d = new FormData(f), nama = d.get('nama').trim(), lama = f.dataset.id;
    pakai(await S.kirim('simpanKategori', { lama, nama, ikon: d.get('ikon'), bulan: S.bulan, ...bacaBatas($('.batas', f)) }));
    if (S.fKategori === lama) S.fKategori = lama && nama;
    return 'Kategori disimpan';
  },
  async bagi(f) {
    const isi = [...f.querySelectorAll('.batas')].map(el => ({ kategori: el.dataset.nama, ...bacaBatas(el) }));
    if (isi.reduce((n, x) => n + x.persen, 0) > 100.001) throw new Error('Belum disimpan karena totalnya lebih dari 100%.');
    pakai(await S.kirim('simpanPembagian', { bulan: f.dataset.bulan, isi }));
    return 'Pembagian disimpan';
  },
  async lokasi(f) {
    const d = new FormData(f), nama = d.get('nama').trim(), lama = f.dataset.id;
    pakai(await S.kirim('simpanLokasi', { lama, nama, keterangan: d.get('keterangan').trim() }));
    if (S.fLokasi === lama) S.fLokasi = lama && nama;
    return 'Lokasi disimpan';
  },
  async hapus(f) {
    const { jenis, id } = f.dataset;
    if (jenis === 'transaksi' || jenis === 'masuk') {
      await S.kirim(jenis === 'masuk' ? 'hapusMasuk' : 'hapusTransaksi', { id });
      pakai({ [jenis]: S[jenis].filter(t => t.id !== id) });
    } else {
      pakai(await S.kirim({ kategori: 'hapusKategori', lokasi: 'hapusLokasi', sumber: 'hapusSumber' }[jenis], { nama: id }));
      if (S.fSumber === id) S.fSumber = '';
      if (S.fKategori === id) S.fKategori = '';
      if (S.fLokasi === id) S.fLokasi = '';
    }
    return 'Sudah dihapus';
  }
};

function ekspor() {
  // Tanda petik mencegah aplikasi spreadsheet menjalankan catatan sebagai rumus.
  const sel = v => typeof v === 'number' ? v : '"' + String(v).replace(/^([=+\-@\t\r])/, "'$1").replace(/"/g, '""') + '"';
  const semua = [...S.transaksi.map(t => ({ ...t, jenis: 'Pengeluaran' })), ...S.masuk.map(t => ({ ...t, jenis: 'Dana masuk' }))];
  const baris = [['Tanggal', 'Jenis', 'Jumlah', 'Sumber dana', 'Kategori', 'Lokasi', 'Catatan', 'Metode'],
    ...urutBaru(semua).map(t => [t.tanggal, t.jenis, t.jumlah, t.sumber, t.kategori || '', t.lokasi || '', t.catatan, t.metode || ''])];
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + baris.map(b => b.map(sel).join(',')).join('\r\n')], { type: 'text/csv' }));
  a.download = `pengeluaran-${hariIni()}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- Peristiwa ---------- */

const AKSI = {
  menu(el) { if (dialog.open) dialog.close(); S.menu = el.dataset.id; if (S.menu === 'transaksi') Object.assign(S, { cari: '', fKategori: '', fLokasi: '', fSumber: '' }); gambar(); scrollTo(0, 0); },
  bulan(el) { S.bulan = el.dataset.id; gambar(); },
  tambah() { if (S.siap) formTransaksi(); },
  ubah(el) { formTransaksi(S.transaksi.find(t => t.id === el.dataset.id)); },
  hari(el) { rincianHari(el.dataset.id); },
  kategori(el) { formKategori(el.dataset.id); },
  bagi: formBagi,
  lokasi(el) { formLokasi(el.dataset.id); },
  sumber(el) { formSumber(el.dataset.id); },
  masuk(el) { formMasuk(S.masuk.find(t => t.id === el.dataset.id)); },
  lain() {
    bukaDialog('Menu', `<div class="daftar">${MENU.filter(m => MENU_LAIN.includes(m[0])).map(([id, nama, ik]) =>
      `<button data-aksi="menu" data-id="${id}"><span class="lencana">${ikon(ik)}</span><b class="ket">${nama}</b>${ikon('chevron-right')}</button>`).join('')}</div>`);
  },
  saring(el) {
    const f = k => el.dataset.kolom === k ? el.dataset.id : '';
    Object.assign(S, { menu: 'transaksi', cari: '', fKategori: f('kategori'), fLokasi: f('lokasi'), fSumber: f('sumber') });
    gambar(); scrollTo(0, 0);
  },
  reset() { Object.assign(S, { cari: '', fKategori: '', fLokasi: '', fSumber: '' }); gambar(); },
  hapus(el) { const f = el.closest('form'); konfirmasi(f.dataset.form, f.dataset.id); },
  tutup() { dialog.close(); },
  hubungkan() { bukaDialog('Masuk', formMasukAplikasi()); },
  contoh: mulaiContoh,
  muat,
  ekspor,
  putus() { simpanan.hapus('sesi'); simpanan.hapus('cadangan'); location.reload(); }
};

document.addEventListener('click', e => {
  if (e.target === dialog) return dialog.close();
  const el = e.target.closest('[data-aksi]');
  if (el) AKSI[el.dataset.aksi](el);
});

document.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, tombol = $('.utama', f), salah = $('.salah', f);
  if (tombol.disabled) return;
  const teks = tombol.textContent;
  tombol.disabled = true; tombol.textContent = 'Memproses…'; salah.textContent = '';
  try {
    const pesan = await KIRIM[f.dataset.form](f);
    dialog.close(); gambar(); kabari(pesan);
  } catch (err) {
    salah.textContent = err.message;
    tombol.disabled = false; tombol.textContent = teks;
  }
});

document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'cari') { S.cari = el.value; $('#hasil').innerHTML = hasil(); }
  if (el.id === 'f-kategori') { S.fKategori = el.value; $('#hasil').innerHTML = hasil(); }
  if (el.id === 'f-lokasi') { S.fLokasi = el.value; $('#hasil').innerHTML = hasil(); }
  if (el.id === 'f-sumber') { S.fSumber = el.value; $('#hasil').innerHTML = hasil(); }
  const salah = el.form && $('.salah', el.form);
  if (salah) salah.textContent = '';
  const batas = el.closest('.batas');
  if (batas) {
    const nilai = $('.nilai', batas), jenis = $('select', batas).value;
    if (el !== nilai) { nilai.value = ''; nilai.hidden = jenis === 'bebas'; if (!nilai.hidden) nilai.focus(); }
    else if (jenis === 'rupiah') { const n = bacaUang(nilai.value.slice(0, 16)); nilai.value = n ? angka(n) : ''; }
    else nilai.value = (nilai.value.replace('.', ',').match(/^\d{0,3}(,\d{0,2})?/) || [''])[0];
    hitungDialog();
  }
  if (el.closest('.uang')) { const n = bacaUang(el.value.slice(0, 16)); el.value = n ? angka(n) : ''; }
  if (el.name === 'lokasi') {
    const k = $('.lokasi-baru', dialog); k.hidden = el.value !== '+baru';
    if (!k.hidden) $('input', k).focus();
  }
  if (el.name === 'warna') { simpanan.tulis('warna', el.value); terapkanWarna(el.value); }
  if (el.name === 'tema') { simpanan.tulis('tema', el.value); terapkanTema(el.value); }
});

function terapkanTema(t) {
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  else delete document.documentElement.dataset.theme;
  warnaiBilah();
}

function terapkanWarna(w) {
  if (WARNA.some(x => x[0] && x[0] === w)) document.documentElement.dataset.warna = w;
  else delete document.documentElement.dataset.warna;
  warnaiBilah();
}

/* Bilah atas browser mengikuti warna halaman. */
function warnaiBilah() {
  const dasar = getComputedStyle(document.body).backgroundColor;
  document.querySelectorAll('meta[name=theme-color]').forEach(m => { m.content = dasar; });
}

terapkanWarna(simpanan.baca('warna'));
const tema = simpanan.baca('tema');
if (tema) terapkanTema(tema);
const sesi = simpanan.baca('sesi');
if (PRATINJAU) mulaiContoh();
else if (sesi && sesi.url === API_URL && POLA_URL.test(API_URL)) mulaiSheets(sesi.token);
else gambar();
