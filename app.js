//Static app logic (localStorage mock)
const $ = s => document.querySelector(s);
const $all = s => document.querySelectorAll(s);

//Mock sample data (initial)
const SAMPLE = [
  {id:'c1',name:'Milo',breed:'Domestic Shorthair',age:0.7,ageLabel:'Kitten',location:'Jakarta',status:'for_adoption',price:0,desc:'Lucu, aktif, sudah divaksin 1x',img: 'https://cdn.shopify.com/s/files/1/0564/9907/7167/files/european-shorthair-8267220_1280.jpg?v=1712647406',created: Date.now()-86400000*2},
  {id:'c2',name:'Luna',breed:'Persian',age:2,ageLabel:'Young',location:'Bandung',status:'for_sale',price:1200000,desc:'Ramah dan bulunya lembut',img: 'https://katzenesia.com/wp-content/uploads/2021/08/60db168ba7cb11bb87d2cb0d4b3aa99e-1024x999.jpg',created: Date.now()-86400000*6},
  {id:'c3',name:'Tiger',breed:'Maine Coon',age:4,ageLabel:'Adult',location:'Surabaya',status:'for_sale',price:3500000,desc:'Besar, cocok untuk rumah luas',img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNsrTk3kNVeARUzfS-ZbBe_FbfsvVAlwgw0PAURDSN2zeAmkqjI7enS9a6Y49DDJCQ0r5cR2hrPeecqVcmeUyVg0DAiHWQipy_K1EfihU&s=10',created: Date.now()-86400000*20},
  {id:'c4',name:'Sakura',breed:'Siamese',age:1,ageLabel:'Young',location:'Yogyakarta',status:'for_adoption',price:0,desc:'Pinter, suka main bola',img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNte65zpLj8m7Wk3Aq4ZV-OshWZ1YQd94wk4APL-lSKse7AsSOZM2Rt6kbqBZizedrMfMBFOZ5WIhwHG6Q0lxHhuPMsmgIZy5RX3CKtAk&s=10',created: Date.now()-86400000}
];

//Data lokal
let cats = JSON.parse(localStorage.getItem('paws_cats')) || SAMPLE.slice();
let favs = JSON.parse(localStorage.getItem('paws_favs')) || [];
let user = JSON.parse(localStorage.getItem('paws_user')) || null;

//Simpan ke localStorage biar persist antar halaman (perfeksionis dikit)
localStorage.setItem('paws_cats', JSON.stringify(cats));

const catalog = $('#catalog');
const favCount = $('#fav-count');
const modal = $('#modal');
const modalContent = $('#modal-content');

//Helpers
function formatRupiah(v){
  if(!v || v === 0) return 'Gratis (Adopsi)';
  return 'Rp ' + v.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
}
function openModal(){ modal.style.display='flex'; }
function closeModal(){ modal.style.display='none'; modalContent.innerHTML=''; }
modal.addEventListener('click', (e)=> { if(e.target === modal) closeModal(); });

//Favorit
function toggleFav(id, btn) {
  const idx = favs.indexOf(id);

  if (idx > -1) {
    favs.splice(idx, 1);
  } else {
    favs.push(id);
  }

  //Simpan ke localStorage
  localStorage.setItem('paws_favs', JSON.stringify(favs));
  btn.textContent = favs.includes(id) ? '❤' : '♡';
  if (favCount) favCount.textContent = favs.length;
  console.log('Favorit sekarang:', favs);
}

//Render catalog kucing
function renderCatalog(list) {
  catalog.classList.remove('animating');
  void catalog.offsetWidth;
  catalog.classList.add('animating');

  catalog.innerHTML = '';
  if (!list.length) {
    catalog.innerHTML = '<div style="padding:20px;background:#fff;border-radius:12px">Tidak ada hasil.</div>';
    return;
  }

  list.forEach((item, index) => {
    const el = document.createElement('article');
    el.className = 'card-cat reveal';
    el.style.setProperty('--delay', `${index * 0.08}s`);
    el.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="card-body">
        <h3>${item.name} • ${item.breed}</h3>
        <div class="meta">${item.location} • ${item.ageLabel}</div>
        <div class="desc muted" style="flex:1">${item.desc}</div>
      </div>
      <div class="card-foot">
        <div class="small price">${formatRupiah(item.price)}</div>
        <div class="flex">
          <button class="ghost btn-fav">${favs.includes(item.id) ? '❤' : '♡'}</button>
          <button class="btn btn-detail">Lihat</button>
        </div>
      </div>
    `;

    el.querySelector('.btn-detail').addEventListener('click', () => openDetail(item.id));

    const favBtn = el.querySelector('.btn-fav');
    favBtn.addEventListener('click', () => toggleFav(item.id, favBtn));

    catalog.appendChild(el);
  });

  favCount.textContent = favs.length;
  setupScrollReveal();
}

//Detail modal
function openDetail(id){
  const it = cats.find(c=>c.id===id);
  if(!it) return;
  modalContent.innerHTML = `
    <div style="display:flex;gap:16px;align-items:flex-start;padding:18px">
      <img src="${it.img}" style="width:320px;height:240px;object-fit:cover;border-radius:10px" alt="${it.name}">
      <div style="flex:1">
        <h2 style="margin-top:0">${it.name} • ${it.breed}</h2>
        <div class="muted">${it.location} • ${it.ageLabel}</div>
        <p style="margin-top:12px">${it.desc}</p>
        <p><strong>${formatRupiah(it.price)}</strong></p>
        <div style="display:flex;gap:8px;margin-top:12px">
          <button id="contactSeller" class="btn">Hubungi Pemilik</button>
          <button id="closeModal" class="ghost">Tutup</button>
        </div>
      </div>
    </div>
  `;
  $('#closeModal').addEventListener('click', closeModal);
  $('#contactSeller').addEventListener('click', ()=>{
    if(!user){
      alert('Silakan login dulu.');
      window.location.href='login.html';
      return;
    }
    alert('Kontak pemilik (mock): akan membuka email atau chat.');
  });
  openModal();
}

//Favorit
function toggleFav(id, btn){
  const idx = favs.indexOf(id);
  if(idx > -1) favs.splice(idx,1);
  else favs.push(id);
  localStorage.setItem('paws_favs', JSON.stringify(favs));
  btn.textContent = favs.includes(id)?'❤':'♡';
  favCount.textContent = favs.length;
}

//Filters
function applyFilters(){
  const q = $('#q').value.trim().toLowerCase();
  const breed = $('#breedFilter').value;
  const age = $('#ageFilter').value;
  const status = $('#statusFilter').value;
  const sort = $('#sortBy').value;
  let out = cats.filter(c=>{
    if(q && !(c.name.toLowerCase().includes(q) || c.breed.toLowerCase().includes(q) || c.location.toLowerCase().includes(q))) return false;
    if(breed && c.breed !== breed) return false;
    if(status && c.status !== status) return false;
    if(age){
      if(age==='kitten' && !(c.age<1)) return false;
      if(age==='young' && !(c.age>=1 && c.age<=3)) return false;
      if(age==='adult' && !(c.age>3)) return false;
    }
    return true;
  });
  if(sort==='price_asc') out.sort((a,b)=>a.price-b.price);
  if(sort==='price_desc') out.sort((a,b)=>b.price-a.price);
  if(sort==='new') out.sort((a,b)=>b.created - a.created);
  return out;
}

//Add listing
function openAdd(){
  if(!user){
    if(confirm('Harus login dulu. Mau login sekarang?')) window.location.href='login.html';
    return;
  }
    modalContent.innerHTML = `
    <div style="padding:18px">
        <h3>Pasang Iklan</h3>
        <form id="addForm">
        <input id="a_name" placeholder="Nama kucing" class="input" required>
        <input id="a_breed" placeholder="Ras" class="input" required>
        <input id="a_location" placeholder="Kota" class="input" required>

        <select id="a_status" class="input">
            <option value="for_sale">Dijual</option>
            <option value="for_adoption">Untuk Diadopsi</option>
        </select>

        <select id="a_age" class="input" required>
            <option value="">Pilih Umur</option>
            <option value="0.5">Kitten (di bawah 1 tahun)</option>
            <option value="2">Young (1 - 3 tahun)</option>
            <option value="5">Adult (3 tahun ke atas)</option>
        </select>

        <input id="a_price" type="number" placeholder="Harga (0 jika gratis)" class="input">
        <input id="a_img" placeholder="URL foto" class="input" required>
        <textarea id="a_desc" placeholder="Deskripsi singkat" class="input"></textarea>

        <div class="flex" style="margin-top:8px">
            <button class="btn" type="submit">Pasang</button>
            <button type="button" id="cancelAdd" class="ghost">Batal</button>
        </div>
        </form>
    </div>
    `;

  $('#cancelAdd').addEventListener('click', closeModal);
  $('#addForm').addEventListener('submit', ev => {
    ev.preventDefault();
    const ageVal = parseFloat($('#a_age').value) || 1;
    let ageLabel = 'Unknown';
    if (ageVal < 1) ageLabel = 'Kitten';
    else if (ageVal <= 3) ageLabel = 'Young';
    else ageLabel = 'Adult';

    const newC = {
    id: 'c' + Date.now(),
    name: $('#a_name').value.trim(),
    breed: $('#a_breed').value.trim(),
    location: $('#a_location').value.trim(),
    status: $('#a_status').value,
    price: Number($('#a_price').value) || 0,
    img: $('#a_img').value.trim(),
    desc: $('#a_desc').value.trim(),
    age: ageVal,
    ageLabel: ageLabel,
    created: Date.now()
    };

    cats.unshift(newC);
    localStorage.setItem('paws_cats', JSON.stringify(cats));
    renderCatalog(applyFilters());
    closeModal();
  });
  openModal();
}

//Header UI logic (user)
  function refreshHeader() {
    let user;
    try {
      user = JSON.parse(localStorage.getItem('paws_user')) || null;
      if (user && typeof user.name !== 'string') throw new Error('invalid');
    } catch {
      //Kalau data rusak atau bukan JSON valid → reset
      console.warn('Data user rusak, dihapus dari localStorage');
      localStorage.removeItem('paws_user');
      user = null;
    }

    const nav = document.querySelector('.nav');
    if (!nav) return;

    if (!user) {
      //Mode belum login
      nav.innerHTML = `
        <button id="btn-login" class="btn">Masuk</button>
        <button id="btn-add" class="btn">Pasang Iklan</button>
      `;
      $('#btn-login').addEventListener('click', () => window.location.href = 'login.html');
      $('#btn-add').addEventListener('click', () => window.location.href = 'login.html');
    } else {
      //Mode sudah login
      nav.innerHTML = `
        <div class="pill">Hi, ${user.name}</div>
        <button id="btn-profile" class="btn">Profil</button>
        <button id="btn-consult" class="btn">Konsultasi Online</button>
        <button id="btn-add" class="btn">Pasang Iklan</button>
        <button id="btn-logout" class="btn">Logout</button>
      `;

      $('#btn-profile').addEventListener('click', () => window.location.href = 'profile.html');
      $('#btn-consult').addEventListener('click', () => window.location.href = 'konsultasi.html');
      $('#btn-add').addEventListener('click', openAdd);
      $('#btn-logout').addEventListener('click', () => {
        localStorage.removeItem('paws_user');
        window.location.href = 'login.html';
      });
    }
  }

//Init events
document.addEventListener('DOMContentLoaded', ()=>{
  renderCatalog(applyFilters());
  refreshHeader();

  $('#btn-search').addEventListener('click', ()=> renderCatalog(applyFilters()));
  $('#q').addEventListener('keydown', e=> { if(e.key==='Enter') renderCatalog(applyFilters()); });
  $('#breedFilter').addEventListener('change', ()=> renderCatalog(applyFilters()));
  $('#ageFilter').addEventListener('change', ()=> renderCatalog(applyFilters()));
  $('#statusFilter').addEventListener('change', ()=> renderCatalog(applyFilters()));
  $('#sortBy').addEventListener('change', ()=> renderCatalog(applyFilters()));

  setupScrollReveal(); 
});

window.addEventListener('scroll', () => {
  document.querySelector('.header')
    .classList.toggle('scrolled', window.scrollY > 10);
});

function setupScrollReveal(){
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  $all('.reveal').forEach(el => observer.observe(el));
}
