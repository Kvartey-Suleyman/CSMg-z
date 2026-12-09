// Menü (mobil)
var btn = document.getElementById('menuBtn');
var list = document.getElementById('menuList');
if (btn && list) {
  btn.addEventListener('click', function () { list.classList.toggle('open'); });
  list.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') list.classList.remove('open');
  });
}

// Örnek randevu formu: veri hiçbir yere gönderilmez, kaydedilmez.
var form = document.getElementById('randevuForm');
var sent = document.getElementById('sent');
if (form && sent) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.reset();
    sent.style.display = 'block';
    sent.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

// Yıl
var y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
