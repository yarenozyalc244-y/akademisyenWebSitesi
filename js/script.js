/* =====================================================================
   betik.js — Sitenin JavaScript dosyası
   ===================================================================== */


/* ---------------------------------------------------------------------
   1) ÜST MENÜ
   --------------------------------------------------------------------- */
function menuyuKucult() {
  const menu = document.querySelector('.ust-menu');
  if (!menu) return;
  menu.classList.toggle('kaydirildi', window.scrollY > 50);
}


/* ---------------------------------------------------------------------
   2) YUKARI ÇIK BUTONU
   --------------------------------------------------------------------- */
function yukariButonunuAyarla() {
  const buton = document.querySelector('.yukari-cik-butonu');
  if (!buton) return;
  buton.classList.toggle('gorunur', window.scrollY > 300);
}

function yukariCik() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


/* ---------------------------------------------------------------------
   3) BELİRME ANİMASYONU
   --------------------------------------------------------------------- */
function belirmeAnimasyonunuBaslat() {
  const ogeler = document.querySelectorAll('.belirecek');

  if (!('IntersectionObserver' in window)) {
    ogeler.forEach(function (oge) { oge.classList.add('gorunur'); });
    return;
  }

  const gozlemci = new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (girdi) {
      if (girdi.isIntersecting) {
        girdi.target.classList.add('gorunur');
        gozlemci.unobserve(girdi.target);
      }
    });
  }, { threshold: 0.12 });

  ogeler.forEach(function (oge) { gozlemci.observe(oge); });
}


/* ---------------------------------------------------------------------
   4) AKADEMİK ÇALIŞMALAR FİLTRESİ
   --------------------------------------------------------------------- */
function yayinlariFiltrele() {
  const aktifButon = document.querySelector('.yayin-filtre-butonu.aktif');
  const secilenTur = aktifButon ? aktifButon.dataset.tur : 'hepsi';

  const aramaKutusu = document.querySelector('.yayin-arama-kutusu');
  const arananKelime = aramaKutusu ? aramaKutusu.value.trim().toLocaleLowerCase('tr') : '';

  let gorunenSayisi = 0;

  document.querySelectorAll('.yayin-ogesi').forEach(function (yayin) {
    const turUyuyor = secilenTur === 'hepsi' || yayin.dataset.tur === secilenTur;
    const metinUyuyor = yayin.textContent.toLocaleLowerCase('tr').includes(arananKelime);
    const gosterilsin = turUyuyor && metinUyuyor;

    yayin.classList.toggle('d-none', !gosterilsin);
    if (gosterilsin) gorunenSayisi++;
  });

  const sonucYok = document.querySelector('.sonuc-yok-mesaji');
  if (sonucYok) sonucYok.classList.toggle('d-none', gorunenSayisi > 0);

  const sonucSayisi = document.querySelector('.sonuc-sayisi');
  if (sonucSayisi) sonucSayisi.textContent = gorunenSayisi;
}

function yayinFiltreleriniBagla() {
  const butonlar = document.querySelectorAll('.yayin-filtre-butonu');

  butonlar.forEach(function (buton) {
    buton.addEventListener('click', function () {
      butonlar.forEach(function (b) { b.classList.remove('aktif'); });
      buton.classList.add('aktif');
      yayinlariFiltrele();
    });
  });

  const aramaKutusu = document.querySelector('.yayin-arama-kutusu');
  if (aramaKutusu) aramaKutusu.addEventListener('input', yayinlariFiltrele);
}


/* ---------------------------------------------------------------------
   5) İLETİŞİM FORMU DOĞRULAMA
   --------------------------------------------------------------------- */
function formuDogrula() {
  const form = document.querySelector('.iletisim-formu');
  if (!form) return;

  form.addEventListener('submit', function (olay) {
    olay.preventDefault();

    const basariMesaji = document.querySelector('.form-basari-mesaji');

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      if (basariMesaji) basariMesaji.classList.add('d-none');
      return;
    }

    if (basariMesaji) basariMesaji.classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
  });
}


/* ---------------------------------------------------------------------
   6) SAYAÇ ANİMASYONU
   --------------------------------------------------------------------- */
function sayaciCalistir(oge) {
  const hedef = parseInt(oge.dataset.hedef, 10) || 0;
  const sure = 1500;
  const baslangic = performance.now();

  function adim(simdi) {
    const ilerleme = Math.min((simdi - baslangic) / sure, 1);
    oge.textContent = Math.floor(ilerleme * hedef);
    if (ilerleme < 1) requestAnimationFrame(adim);
    else oge.textContent = hedef;
  }
  requestAnimationFrame(adim);
}

function sayaclariBaslat() {
  const sayaclar = document.querySelectorAll('.sayac');
  if (!sayaclar.length) return;

  if (!('IntersectionObserver' in window)) {
    sayaclar.forEach(function (s) { s.textContent = s.dataset.hedef; });
    return;
  }

  const gozlemci = new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (girdi) {
      if (girdi.isIntersecting) {
        sayaciCalistir(girdi.target);
        gozlemci.unobserve(girdi.target);
      }
    });
  }, { threshold: 0.5 });

  sayaclar.forEach(function (s) { gozlemci.observe(s); });
}


/* ---------------------------------------------------------------------
   7) ALT BİLGİDEKİ YIL
   --------------------------------------------------------------------- */
function yiliYaz() {
  document.querySelectorAll('.guncel-yil').forEach(function (oge) {
    oge.textContent = new Date().getFullYear();
  });
}


/* ---------------------------------------------------------------------
   SAYFA YÜKLENİNCE her şeyi başlat
   --------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  menuyuKucult();
  yukariButonunuAyarla();
  belirmeAnimasyonunuBaslat();
  yayinFiltreleriniBagla();
  formuDogrula();
  sayaclariBaslat();
  yiliYaz();

  const yukariButonu = document.querySelector('.yukari-cik-butonu');
  if (yukariButonu) yukariButonu.addEventListener('click', yukariCik);

  if (typeof sablonaOzelBaslat === 'function') sablonaOzelBaslat();
});

window.addEventListener('scroll', function () {
  menuyuKucult();
  yukariButonunuAyarla();
});


/* =====================================================================
   ŞABLONA ÖZEL KOD — 5. Şablon "Hava Gösterisi"
   ===================================================================== */


/* ---------------------------------------------------------------------
   A) AÇILIŞ EKRANI
   --------------------------------------------------------------------- */
function yuklemeEkraniniKapat() {
  const ekran = document.querySelector('.yukleme-ekrani');
  if (!ekran) return;
  const kapat = function () { ekran.classList.add('kapandi'); };
  window.addEventListener('load', function () { setTimeout(kapat, 1300); });
  setTimeout(kapat, 3500);
}


/* ---------------------------------------------------------------------
   B) EN ÜSTTEKİ İLERLEME ÇUBUĞU
   --------------------------------------------------------------------- */
function kaydirmaCubugunuGuncelle() {
  const ilerleme = document.querySelector('.kaydirma-ilerlemesi');
  if (!ilerleme) return;
  const toplam = document.documentElement.scrollHeight - window.innerHeight;
  const oran = toplam > 0 ? window.scrollY / toplam : 0;
  ilerleme.style.width = (oran * 100) + '%';
}


/* ---------------------------------------------------------------------
   C) DAĞ KATMANLARI
   --------------------------------------------------------------------- */
function daglariKaydir() {
  const kaydirma = window.scrollY;
  if (kaydirma > window.innerHeight) return;
  const hizlar = { 'dag-uzak': 0.25, 'dag-orta': 0.15, 'dag-yakin': 0.05 };
  Object.keys(hizlar).forEach(function (sinif) {
    const dag = document.querySelector('.' + sinif);
    if (dag) dag.style.transform = 'translateY(' + (kaydirma * hizlar[sinif]) + 'px)';
  });
}


/* ---------------------------------------------------------------------
   D) KARİYER ROTASI
   --------------------------------------------------------------------- */
function kariyerRotasiniBaslat() {
  const cizim = document.querySelector('.rota-cizimi');
  if (!cizim) return;

  const yol = cizim.querySelector('.rota-yolu-dolu');
  const ucak = cizim.querySelector('.rota-ucagi');
  const duraklar = cizim.querySelectorAll('.rota-duragi');
  const uzunluk = yol.getTotalLength();

  yol.style.strokeDasharray = uzunluk;
  yol.style.strokeDashoffset = uzunluk;

  duraklar.forEach(function (durak) {
    const nokta = yol.getPointAtLength(uzunluk * parseFloat(durak.dataset.oran));
    durak.setAttribute('transform', 'translate(' + nokta.x + ' ' + nokta.y + ')');
  });

  function guncelle() {
    const kutu = cizim.getBoundingClientRect();
    let oran = (window.innerHeight * 0.85 - kutu.top) / (kutu.height + window.innerHeight * 0.35);
    oran = Math.max(0, Math.min(1, oran));

    const mesafe = uzunluk * oran;
    yol.style.strokeDashoffset = uzunluk - mesafe;

    const once = yol.getPointAtLength(Math.max(mesafe - 1, 0));
    const sonra = yol.getPointAtLength(Math.min(mesafe + 1, uzunluk));
    const nokta = yol.getPointAtLength(mesafe);
    const aci = Math.atan2(sonra.y - once.y, sonra.x - once.x) * 180 / Math.PI;
    ucak.setAttribute('transform', 'translate(' + nokta.x + ' ' + nokta.y + ') rotate(' + aci + ')');

    duraklar.forEach(function (durak) {
      durak.classList.toggle('ulasildi', oran >= parseFloat(durak.dataset.oran) - 0.01);
    });
  }

  guncelle();
  window.addEventListener('scroll', guncelle);
  window.addEventListener('resize', guncelle);
}


/* ---------------------------------------------------------------------
   E) ÖZGEÇMİŞ ÇİZGİSİ
   --------------------------------------------------------------------- */
function zamanHattiniGuncelle() {
  document.querySelectorAll('.zaman-hatti').forEach(function (hat) {
    const kutu = hat.getBoundingClientRect();
    let oran = (window.innerHeight * 0.6 - kutu.top) / kutu.height;
    oran = Math.max(0, Math.min(1, oran));
    hat.querySelector('.hat-ucagi').style.top = (oran * 100) + '%';
    hat.querySelector('.hat-dolgusu').style.height = (oran * 100) + '%';
  });
}


/* ---------------------------------------------------------------------
   F) EĞİM EFEKTİ
   --------------------------------------------------------------------- */
function egimEfektiniBaslat() {
  if (!window.matchMedia('(hover: hover)').matches) return;

  document.querySelectorAll('.egim-efekti').forEach(function (kart) {
    kart.addEventListener('mousemove', function (olay) {
      const kutu = kart.getBoundingClientRect();
      const x = (olay.clientX - kutu.left) / kutu.width - 0.5;
      const y = (olay.clientY - kutu.top) / kutu.height - 0.5;
      kart.style.transform = 'perspective(800px) rotateX(' + (-y * 10) + 'deg) rotateY(' + (x * 10) + 'deg) translateY(-6px)';
    });
    kart.addEventListener('mouseleave', function () { kart.style.transform = ''; });
  });
}



/* ---------------------------------------------------------------------
   H) KAĞIT UÇAK
   --------------------------------------------------------------------- */
function kagitUcakGonder(baslangicOgesi) {
  const kutu = baslangicOgesi.getBoundingClientRect();
  const kagitUcak = document.createElement('i');
  kagitUcak.className = 'bi bi-send-fill ucan-kagit-ucak';
  kagitUcak.style.left = (kutu.left + kutu.width / 2) + 'px';
  kagitUcak.style.top = (kutu.top + kutu.height / 2) + 'px';
  document.body.appendChild(kagitUcak);

  const animasyon = kagitUcak.animate([
    { transform: 'translate(-50%, -50%) rotate(0deg) scale(1)', opacity: 1 },
    { transform: 'translate(80px, -40px) rotate(-10deg) scale(1.6)', opacity: 1, offset: 0.25 },
    { transform: 'translate(-40px, -180px) rotate(-60deg) scale(1.3)', opacity: 1, offset: 0.55 },
    { transform: 'translate(70vw, -80vh) rotate(-30deg) scale(0.5)', opacity: 0 }
  ], { duration: 2200, easing: 'ease-in-out' });
  animasyon.onfinish = function () { kagitUcak.remove(); };
}

function formUcaginiBagla() {
  const form = document.querySelector('.iletisim-formu');
  if (!form) return;
  form.addEventListener('submit', function () {
    const basari = document.querySelector('.form-basari-mesaji');
    if (basari && !basari.classList.contains('d-none')) {
      kagitUcakGonder(form.querySelector('button[type="submit"]'));
    }
  });
}


/* ---------------------------------------------------------------------
   I) FİLTRE ANİMASYONU
   --------------------------------------------------------------------- */
function filtreAnimasyonunuBagla() {
  document.querySelectorAll('.yayin-filtre-butonu').forEach(function (buton) {
    buton.addEventListener('click', function () {
      document.querySelectorAll('.yayin-ogesi:not(.d-none)').forEach(function (oge, sira) {
        oge.classList.remove('ucarak-gel');
        void oge.offsetWidth;
        oge.style.animationDelay = (sira * 0.08) + 's';
        oge.classList.add('ucarak-gel');
      });
    });
  });
}


/* ---------------------------------------------------------------------
   J) GÖKYÜZÜNE TIKLA
   --------------------------------------------------------------------- */
function tiklayincaUcakKaldir() {
  const gokyuzu = document.querySelector('.karsilama-alani');
  if (!gokyuzu) return;

  gokyuzu.addEventListener('click', function (olay) {
    if (olay.target.closest('a, button, img')) return;
    const kutu = gokyuzu.getBoundingClientRect();
    const ucak = document.createElement('div');
    ucak.className = 'tiklama-ucagi';
    ucak.innerHTML = '<span class="duman"></span><svg viewBox="0 0 64 64"><use href="#jet-sekli"></use></svg>';
    ucak.style.left = (olay.clientX - kutu.left - 200) + 'px';
    ucak.style.top = (olay.clientY - kutu.top - 18) + 'px';
    gokyuzu.appendChild(ucak);

    const animasyon = ucak.animate([
      { transform: 'translate(0, 0) rotate(0deg) scale(0.4)', opacity: 0 },
      { transform: 'translate(40px, -10px) rotate(-8deg) scale(1)', opacity: 1, offset: 0.15 },
      { transform: 'translate(110vw, -300px) rotate(-14deg) scale(0.7)', opacity: 1 }
    ], { duration: 3200, easing: 'ease-in' });
    animasyon.onfinish = function () { ucak.remove(); };
  });
}


/* ---------------------------------------------------------------------
   K) SAYFALAR ARASI GEÇİŞ ANİMASYONU: "UÇAK PENCERESİ"
   --------------------------------------------------------------------- */
const SAYFA_ADLARI = {
  'index.html': 'Ana Sayfa',
  'akademik-calismalar.html': 'Akademik Çalışmalar',
  'uzmanlik-alanlari.html': 'Uzmanlık Alanları',
  'iletisim.html': 'İletişim'
};

function ingilizceMi() {
  return document.documentElement.lang === 'en';
}

function ceviriVarsa(metin) {
  return typeof cevir === 'function' ? cevir(metin) : metin;
}

function sayfaAdiniAl(adres) {
  return ceviriVarsa(SAYFA_ADLARI[adres] || '');
}

function sayfaGecisleriniBaslat() {
  const perde = document.querySelector('.gecis-perdesi');
  if (!perde) return;
  const yazi = perde.querySelector('.gecis-yazisi');
  const pencere = perde.querySelector('.ucak-penceresi');
  const kok = document.documentElement;

  if (kok.classList.contains('gecisle-geldi')) {
    const acilisEkrani = document.querySelector('.yukleme-ekrani');
    if (acilisEkrani) acilisEkrani.classList.add('kapandi', 'aninda');

    const buSayfa = window.location.pathname.split('/').pop() || 'index.html';
    const sayfaAdi = sayfaAdiniAl(buSayfa);
    yazi.textContent = ingilizceMi() ? sayfaAdi + ' — landed' : sayfaAdi + ' — iniş yapıldı';

    requestAnimationFrame(function () { perde.classList.add('giris'); });

    let temizlendi = false;
    const temizle = function () {
      if (temizlendi) return;
      temizlendi = true;
      kok.classList.remove('gecisle-geldi');
      perde.classList.remove('giris');
    };
    pencere.addEventListener('animationend', function (olay) {
      if (olay.target === pencere) temizle();
    });
    setTimeout(temizle, 1450);
  }

  document.addEventListener('click', function (olay) {
    const baglanti = olay.target.closest('a[href]');
    if (!baglanti) return;
    const adres = baglanti.getAttribute('href');

    if (!SAYFA_ADLARI[adres] || baglanti.target === '_blank' ||
        olay.ctrlKey || olay.metaKey || olay.shiftKey || olay.button !== 0) return;

    olay.preventDefault();
    const hedefAdi = sayfaAdiniAl(adres);
    yazi.textContent = ingilizceMi() ? 'Flying to ' + hedefAdi + '…' : hedefAdi + ' sayfasına uçuluyor…';
    perde.classList.remove('giris');
    perde.classList.add('cikis');
    try { sessionStorage.setItem('ucusGecisi', '1'); } catch (hata) {}

    setTimeout(function () { window.location.href = adres; }, 1050);
  });

  window.addEventListener('pageshow', function (olay) {
    if (olay.persisted) {
      perde.classList.remove('cikis', 'giris');
      kok.classList.remove('gecisle-geldi');
    }
  });
}


/* ---------------------------------------------------------------------
   L) MOBİL MENÜ
   --------------------------------------------------------------------- */
function mobilMenuyuDuzenle() {
  const ustMenu = document.querySelector('.ust-menu');
  const menuKutusu = document.getElementById('anaMenu');
  if (!ustMenu || !menuKutusu || typeof bootstrap === 'undefined') return;

  const menuyuKapat = function () {
    if (menuKutusu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menuKutusu).hide();
  };

  menuKutusu.addEventListener('show.bs.collapse', function () { ustMenu.classList.add('menu-acik'); });
  menuKutusu.addEventListener('hidden.bs.collapse', function () { ustMenu.classList.remove('menu-acik'); });

  document.addEventListener('click', function (olay) {
    if (!olay.target.closest('.ust-menu')) menuyuKapat();
  });
  document.addEventListener('keydown', function (olay) {
    if (olay.key === 'Escape') menuyuKapat();
  });
}


/* ---------------------------------------------------------------------
   M) UÇAK İMLEÇ
   --------------------------------------------------------------------- */
function ucakImleciniBaslat() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const imlec = document.createElement('div');
  imlec.className = 'ucak-imleci gizli';
  imlec.innerHTML = '<svg viewBox="0 0 64 64"><use href="#jet-sekli"></use></svg>';
  document.body.appendChild(imlec);
  document.documentElement.classList.add('ucak-imlec-acik');

  let x = -100, y = -100;
  let hedefAci = -135;
  let aci = -135;
  let sonDumanZamani = 0;
  let sonX = null, sonY = null;

  document.addEventListener('mousemove', function (olay) {
    x = olay.clientX;
    y = olay.clientY;
    imlec.classList.remove('gizli');

    if (sonX !== null) {
      const dx = x - sonX, dy = y - sonY;
      if (Math.abs(dx) + Math.abs(dy) > 3) {
        hedefAci = Math.atan2(dy, dx) * 180 / Math.PI;

        const simdi = performance.now();
        if (simdi - sonDumanZamani > 30) {
          sonDumanZamani = simdi;
          const radyan = aci * Math.PI / 180;
          const duman = document.createElement('span');
          duman.className = 'imlec-dumani';
          duman.style.left = (x - Math.cos(radyan) * 30) + 'px';
          duman.style.top = (y - Math.sin(radyan) * 30) + 'px';
          document.body.appendChild(duman);
          setTimeout(function () { duman.remove(); }, 700);
        }
      }
    }
    sonX = x; sonY = y;

    const hedef = olay.target;
    imlec.classList.toggle('baglantida', !!hedef.closest('a, button, .yayin-filtre-butonu'));
    if (hedef.closest('input, textarea, select')) imlec.classList.add('gizli');
  });

  document.addEventListener('mouseout', function (olay) {
    if (!olay.relatedTarget || olay.relatedTarget.tagName === 'IFRAME') imlec.classList.add('gizli');
  });

  document.addEventListener('mousedown', function () { imlec.classList.add('tiklandi'); });
  document.addEventListener('mouseup', function () { imlec.classList.remove('tiklandi'); });

  let dongudeMi = false;
  function ciz() {
    const fark = ((hedefAci - aci + 540) % 360) - 180;
    aci += fark * 0.2;
    imlec.style.transform = 'translate(' + (x - 33) + 'px, ' + (y - 17) + 'px) rotate(' + aci + 'deg)';
    if (Math.abs(fark) > 0.5) {
      requestAnimationFrame(ciz);
    } else {
      dongudeMi = false;
    }
  }
  document.addEventListener('mousemove', function () {
    if (!dongudeMi) { dongudeMi = true; requestAnimationFrame(ciz); }
  });
}


/* ---------------------------------------------------------------------
   N) KARANLIK / AYDINLIK MOD
   --------------------------------------------------------------------- */
function temaDegistiriciyiBaslat() {
  const buton = document.querySelector('.tema-butonu');
  if (!buton) return;
  const kok = document.documentElement;

  function dugmeyiGuncelle() {
    const koyuMu = kok.getAttribute('data-tema') === 'koyu';
    const yazi = ceviriVarsa(koyuMu ? 'Aydınlık moda geç' : 'Karanlık moda geç');
    buton.setAttribute('aria-label', yazi);
    buton.setAttribute('title', yazi);
  }

  function temayiUygula(tema) {
    kok.setAttribute('data-tema', tema);
    try { localStorage.setItem('tema', tema); } catch (hata) {}
    dugmeyiGuncelle();
  }

  buton.addEventListener('click', function () {
    const yeniTema = kok.getAttribute('data-tema') === 'koyu' ? 'acik' : 'koyu';

    if (!document.startViewTransition) { temayiUygula(yeniTema); return; }

    const kutu = buton.getBoundingClientRect();
    const x = kutu.left + kutu.width / 2;
    const y = kutu.top + kutu.height / 2;
    const yaricap = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const gecis = document.startViewTransition(function () { temayiUygula(yeniTema); });
    setTimeout(function () {
      if (kok.getAttribute('data-tema') !== yeniTema) temayiUygula(yeniTema);
    }, 400);
    gecis.ready.then(function () {
      kok.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + yaricap + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 750, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(function () {});
  });

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (olay) {
      let kayitli = null;
      try { kayitli = localStorage.getItem('tema'); } catch (hata) {}
      if (!kayitli) { kok.setAttribute('data-tema', olay.matches ? 'koyu' : 'acik'); dugmeyiGuncelle(); }
    });
  }

  document.addEventListener('dil-degisti', dugmeyiGuncelle);

  dugmeyiGuncelle();
}


/* ---------------------------------------------------------------------
   O) UZAY TEMASI
   Süs öğeleri (roket kalkışı, kayan yıldızlar, uydu, halkalı gezegen)
   her sayfada tekrar yazılmasın diye burada oluşturulur. Hepsi
   aria-hidden'dır ve tıklamaları engellemez.
   --------------------------------------------------------------------- */
const ROKET_SVG =
  '<svg viewBox="0 0 40 84">' +
    '<path class="roket-alevi" d="M13 58 Q20 84 27 58 Z" fill="#fbbf24"/>' +
    '<path class="roket-alevi" d="M16 58 Q20 74 24 58 Z" fill="#fff7d6"/>' +
    '<path d="M10 40 L2 60 L11 55 Z M30 40 L38 60 L29 55 Z" fill="#93c5fd"/>' +
    '<path d="M20 2 C31 14 32 32 30 56 L10 56 C8 32 9 14 20 2 Z" fill="#ffffff"/>' +
    '<path d="M20 2 C26 9 29 16 30.5 24 L9.5 24 C11 16 14 9 20 2 Z" fill="#3b82f6"/>' +
    '<circle cx="20" cy="33" r="5" fill="#0b3c8c" stroke="#93c5fd" stroke-width="2"/>' +
    '<rect x="14" y="55" width="12" height="4" rx="1" fill="#bcd5fb"/>' +
  '</svg>';

const UYDU_SVG =
  '<svg viewBox="0 0 64 64">' +
    '<path d="M22 32 H26 M38 32 H42" stroke="currentColor" stroke-width="2"/>' +
    '<rect x="3" y="26" width="19" height="12" rx="1.5" fill="#2563eb" stroke="currentColor" stroke-width="1.5"/>' +
    '<rect x="42" y="26" width="19" height="12" rx="1.5" fill="#2563eb" stroke="currentColor" stroke-width="1.5"/>' +
    '<path d="M9.5 26 V38 M15.5 26 V38 M48.5 26 V38 M54.5 26 V38" stroke="currentColor" stroke-width="1" opacity=".6"/>' +
    '<rect x="26" y="23" width="12" height="18" rx="2.5" fill="currentColor"/>' +
    '<path d="M32 23 V13" stroke="currentColor" stroke-width="1.6"/>' +
    '<circle class="uydu-isigi" cx="32" cy="11" r="2.6" fill="#fbbf24"/>' +
  '</svg>';

const GEZEGEN_SVG =
  '<svg viewBox="0 0 100 100">' +
    '<defs><radialGradient id="gezegenRengi" cx=".35" cy=".3" r=".75">' +
      '<stop offset="0" stop-color="#e0ecff"/><stop offset=".55" stop-color="#7aa7f5"/><stop offset="1" stop-color="#1e3a8a"/>' +
    '</radialGradient></defs>' +
    '<ellipse cx="50" cy="52" rx="46" ry="12" transform="rotate(-18 50 52)" fill="none" stroke="#bfdbfe" stroke-width="3" opacity=".55"/>' +
    '<circle cx="50" cy="50" r="24" fill="url(#gezegenRengi)"/>' +
    '<path d="M6.3 66.2 A46 12 -18 0 0 93.7 37.8" fill="none" stroke="#dbeafe" stroke-width="3"/>' +
  '</svg>';

const ASTRONOT_SVG =
  '<svg viewBox="0 0 64 72">' +
    '<rect x="15" y="24" width="34" height="24" rx="6" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<rect x="21" y="46" width="9" height="15" rx="4.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<rect x="34" y="46" width="9" height="15" rx="4.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<rect x="20" y="57" width="11" height="6" rx="3" fill="#64748b"/>' +
    '<rect x="33" y="57" width="11" height="6" rx="3" fill="#64748b"/>' +
    '<rect x="9" y="30" width="9" height="17" rx="4.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" transform="rotate(18 13.5 32)"/>' +
    '<g class="astronot-kolu">' +
      '<rect x="45" y="15" width="9" height="19" rx="4.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<circle cx="49.5" cy="14.5" r="4.2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>' +
    '</g>' +
    '<rect x="17" y="28" width="30" height="22" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<rect x="26" y="34" width="12" height="8" rx="2" fill="#3b82f6"/>' +
    '<circle cx="29" cy="38" r="1.4" fill="#fbbf24"/>' +
    '<circle cx="35" cy="38" r="1.4" fill="#f87171"/>' +
    '<circle cx="32" cy="17" r="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<rect x="21" y="10" width="22" height="14" rx="7" fill="#1e3a8a"/>' +
    '<rect x="23" y="12" width="13" height="7" rx="3.5" fill="#3b82f6" opacity=".55"/>' +
    '<path d="M25.5 14.5 Q28 12.6 31 13.2" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>' +
  '</svg>';

function uzayOgesi(sinif, icerik) {
  const oge = document.createElement('div');
  oge.className = sinif;
  oge.setAttribute('aria-hidden', 'true');
  oge.innerHTML = icerik || '';
  return oge;
}

function uzayTemasiniEkle() {
  // Ana sayfa gökyüzü ve iç sayfa başlıkları: öğeler yazıların arkasında kalsın
  // diye içerik kutusundan (.container) önce eklenir.
  document.querySelectorAll('.karsilama-alani, .sayfa-basligi').forEach(function (gokyuzu) {
    const icerik = gokyuzu.querySelector('.container');
    const ekle = function (oge) { gokyuzu.insertBefore(oge, icerik); };

    ekle(uzayOgesi('kayan-yildiz ky-1'));
    ekle(uzayOgesi('kayan-yildiz ky-2'));
    ekle(uzayOgesi('kayan-yildiz ky-3'));
    ekle(uzayOgesi('uydu', UYDU_SVG));
    ekle(uzayOgesi('halkali-gezegen', GEZEGEN_SVG));

    // Yalnızca ana sayfada: dağların arkasından kalkan roket
    if (gokyuzu.classList.contains('karsilama-alani')) {
      ekle(uzayOgesi('roket-kalkisi', '<span class="roket-izi"></span><span class="roket">' + ROKET_SVG + '</span>'));
    }
  });

  // Lacivert bölümler (kariyer rotası, alt bilgi): arada bir kayan yıldız
  document.querySelectorAll('.rota-bolumu, .alt-bilgi').forEach(function (bolum) {
    bolum.insertBefore(uzayOgesi('kayan-yildiz ky-lacivert'), bolum.firstChild);
  });
}

function astronotlariEkle() {
  document.querySelectorAll('.astronotlu-kartlar .yayin-karti').forEach(function (kart, sira) {
    const astronot = uzayOgesi('kart-astronotu', ASTRONOT_SVG);
    astronot.style.animationDelay = (-sira * 1.3) + 's';
    astronot.querySelector('.astronot-kolu').style.animationDelay = (-sira * 0.7) + 's';
    kart.appendChild(astronot);
  });
}


/* ---------------------------------------------------------------------
   HEPSİNİ BAŞLAT
   --------------------------------------------------------------------- */
function sablonaOzelBaslat() {
  uzayTemasiniEkle();
  astronotlariEkle();
  temaDegistiriciyiBaslat();
  mobilMenuyuDuzenle();
  ucakImleciniBaslat();
  sayfaGecisleriniBaslat();
  yuklemeEkraniniKapat();
  kariyerRotasiniBaslat();
  egimEfektiniBaslat();
  formUcaginiBagla();
  filtreAnimasyonunuBagla();
  tiklayincaUcakKaldir();

  const kaydirinca = function () {
    kaydirmaCubugunuGuncelle();
    daglariKaydir();
    zamanHattiniGuncelle();
  };
  kaydirinca();
  window.addEventListener('scroll', kaydirinca);
  window.addEventListener('resize', kaydirinca);
}
