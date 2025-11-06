//Knowledge Base
const penyakitDB = [
  {
    nama: "Flu Kucing (Feline URI)",
    rules: {
      "Bersin": 0.8,
      "Mata berair": 0.6,
      "Demam": 0.7
    },
    solusi: "Berikan istirahat cukup, jaga suhu tubuh tetap hangat, beri makanan basah dan vitamin kucing."
  },
  {
    nama: "Gastroenteritis",
    rules: {
      "Muntah": 0.9,
      "Lemas": 0.7,
      "Tidak mau makan": 0.8,
      "Diare": 0.6
    },
    solusi: "Jaga cairan tubuh, beri makanan ringan, dan hindari makanan berminyak."
  },
  {
    nama: "Jamur Kulit",
    rules: {
      "Bulu rontok": 0.9,
      "Sering menggaruk": 0.8
    },
    solusi: "Mandikan dengan sampo antijamur dan gunakan salep ketoconazole."
  },
  {
    nama: "Demam Panleukopenia",
    rules: {
      "Demam": 0.8,
      "Lemas": 0.7,
      "Tidak mau makan": 0.9,
      "Muntah": 0.8
    },
    solusi: "Segera ke dokter hewan, beri cairan, dan perawatan intensif."
  }
];

//Daftar gejala
const gejalaList = [
  "Bersin", "Mata berair", "Demam",
  "Muntah", "Lemas", "Tidak mau makan",
  "Bulu rontok", "Sering menggaruk", "Diare"
];

//Generate daftar gejala + tingkat keyakinan
const daftarGejala = document.getElementById("daftarGejala");
daftarGejala.innerHTML = gejalaList.map(g => `
  <div class="flex" style="gap:10px;align-items:center;margin-bottom:8px;">
    <label style="flex:1;">
      <input type="checkbox" value="${g}"> ${g}
    </label>
    <select class="input keyakinan" data-gejala="${g}">
      <option value="1">Yakin (1.0)</option>
      <option value="0.8">Cukup yakin (0.8)</option>
      <option value="0.6">Sedikit yakin (0.6)</option>
      <option value="0.4">Ragu-ragu (0.4)</option>
      <option value="0.2">Tidak yakin (0.2)</option>
    </select>
  </div>
`).join("");

//Diagnosa dengan metode CF (biar beda sama temen sekelas)
document.getElementById("diagnosaForm").addEventListener("submit", e => {
  e.preventDefault();

  const dipilih = Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map(c => c.value);
  const out = document.getElementById("hasilDiagnosa");

  if (!dipilih.length) {
    out.innerHTML = `<p class="muted">⚠️ Pilih minimal satu gejala dulu ya.</p>`;
    return;
  }

  const hasil = penyakitDB.map(p => {
    let cfOld = 0;
    let adaGejala = false;

    for (const g of dipilih) {
      if (p.rules[g]) {
        adaGejala = true;
        const cfUser = parseFloat(document.querySelector(`select[data-gejala="${g}"]`).value);
        const cfPakar = p.rules[g];
        const cfNow = cfUser * cfPakar;
        cfOld = cfOld + cfNow * (1 - cfOld);
      }
    }

    return adaGejala ? { nama: p.nama, cf: cfOld, solusi: p.solusi } : null;
  }).filter(Boolean);

  hasil.sort((a, b) => b.cf - a.cf);

  if (!hasil.length) {
    out.innerHTML = `<div class="card"><p>Tidak ada penyakit yang cocok berdasarkan gejala yang kamu pilih.</p></div>`;
    return;
  }

  out.innerHTML = hasil.map(h => `
    <div class="card reveal" style="margin-bottom:10px;padding:14px;">
      <h3>${h.nama}</h3>
      <p><strong>Tingkat keyakinan:</strong> ${(h.cf * 100).toFixed(1)}%</p>
      <p><strong>Solusi:</strong> ${h.solusi}</p>
    </div>
  `).join('');

  //Simpan riwayat ke localStorage
  const riwayat = JSON.parse(localStorage.getItem('paws_history')) || [];
  riwayat.unshift({
    waktu: new Date().toLocaleString('id-ID'),
    gejala: dipilih,
    hasil: hasil.map(h => `${h.nama} (${(h.cf * 100).toFixed(1)}%)`)
  });
  localStorage.setItem('paws_history', JSON.stringify(riwayat));

  renderRiwayat();
});

//Render riwayat
function renderRiwayat() {
  const riwayatList = document.getElementById('riwayatList');
  const riwayat = JSON.parse(localStorage.getItem('paws_history')) || [];

  if (!riwayat.length) {
    riwayatList.innerHTML = '<p class="muted">Belum ada riwayat konsultasi.</p>';
    return;
  }

  riwayatList.innerHTML = riwayat.map(r => `
    <div class="card" style="padding:10px;">
      <div class="meta">${r.waktu}</div>
      <div><strong>Gejala:</strong> ${r.gejala.join(', ')}</div>
      <div><strong>Hasil:</strong> ${r.hasil.join(', ')}</div>
    </div>
  `).join('');
}

//Init
renderRiwayat();
