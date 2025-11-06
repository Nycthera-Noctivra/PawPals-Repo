//Login/Register Mock
const $ = s => document.querySelector(s);
const logged = JSON.parse(localStorage.getItem('paws_user'));
if (logged) window.location.href = 'index.html';

//Login
$('#btnLogin').addEventListener('click', () => {
  const email = $('#email').value.trim();
  const name = $('#name').value.trim();

  if (!email) {
    alert('Email harus diisi');
    return;
  }

  const user = { email, name: name || email.split('@')[0] };
  localStorage.setItem('paws_user', JSON.stringify(user));
  alert('Selamat datang, ' + user.name);
  window.location.href = 'index.html';
});

//Register
$('#btnRegister').addEventListener('click', () => {
  const email = $('#email').value.trim();
  const name = $('#name').value.trim();

  if (!email) {
    alert('Email harus diisi');
    return;
  }

  //Data user disimpan di localStorage
  const user = { email, name: name || email.split('@')[0] };
  localStorage.setItem('paws_user', JSON.stringify(user));
  alert('Registrasi berhasil. Selamat datang, ' + user.name);
  window.location.href = 'index.html';
});
