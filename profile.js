window.addEventListener('DOMContentLoaded', () => {
  //Cek user login
  const user = JSON.parse(localStorage.getItem('paws_user'));
  if (!user) {
    alert('Silakan login dulu');
    window.location.href = 'login.html';
  }

  document.getElementById('userName').textContent = user.name;
  document.getElementById('userEmail').textContent = user.email;
  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('paws_user');
    window.location.href = 'login.html';
  });

  //Ambil data favorit
  const favs = JSON.parse(localStorage.getItem('paws_favs')) || [];

  //Ambil data kucing, fallback kalau kosong
  let cats = JSON.parse(localStorage.getItem('paws_cats'));
  if (!cats || !cats.length) {
    cats = [
      {id:'c1',name:'Milo',breed:'Domestic Shorthair',ageLabel:'Kitten',location:'Jakarta',desc:'Lucu, aktif, sudah divaksin 1x',price:0,img:'https://cdn.shopify.com/s/files/1/0564/9907/7167/files/european-shorthair-8267220_1280.jpg?v=1712647406'},
      {id:'c2',name:'Luna',breed:'Persian',ageLabel:'Young',location:'Bandung',desc:'Ramah dan bulunya lembut',price:1200000,img:'https://katzenesia.com/wp-content/uploads/2021/08/60db168ba7cb11bb87d2cb0d4b3aa99e-1024x999.jpg'},
      {id:'c3',name:'Tiger',breed:'Maine Coon',ageLabel:'Adult',location:'Surabaya',desc:'Besar, cocok untuk rumah luas',price:3500000,img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNsrTk3kNVeARUzfS-ZbBe_FbfsvVAlwgw0PAURDSN2zeAmkqjI7enS9a6Y49DDJCQ0r5cR2hrPeecqVcmeUyVg0DAiHWQipy_K1EfihU&s=10'},
      {id:'c4',name:'Sakura',breed:'Siamese',ageLabel:'Young',location:'Yogyakarta',desc:'Pinter, suka main bola',price:0,img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNte65zpLj8m7Wk3Aq4ZV-OshWZ1YQd94wk4APL-lSKse7AsSOZM2Rt6kbqBZizedrMfMBFOZ5WIhwHG6Q0lxHhuPMsmgIZy5RX3CKtAk&s=10'}
    ];
    localStorage.setItem('paws_cats', JSON.stringify(cats)); //biar gak kosong lagi hehe:v
  }

  //Render favorit
  const favList = document.getElementById('favList');
  if (!favs.length) {
    favList.innerHTML = '<p class="muted">Belum ada favorit.</p>';
  } else {
    favList.innerHTML = '';
    favs.forEach(id => {
      const c = cats.find(x => x.id === id);
      if (c) {
        const card = document.createElement('article');
        card.className = 'card-cat';
        card.innerHTML = `
          <img src="${c.img}" alt="${c.name}">
          <div class="card-body">
            <h3>${c.name} • ${c.breed}</h3>
            <div class="meta">${c.location} • ${c.ageLabel}</div>
            <div class="desc muted">${c.desc}</div>
          </div>
          <div class="card-foot">
            <div class="small price">${
              c.price === 0
                ? 'Gratis (Adopsi)'
                : 'Rp ' + c.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
            }</div>
          </div>
        `;
        favList.appendChild(card);
      }
    });
  }
});
