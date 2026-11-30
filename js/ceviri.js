/* =====================================================================
   ceviri.js — İngilizce dil seçeneği
   ===================================================================== */


/* ---------------------------------------------------------------------
   1) SÖZLÜK
   Sol taraf sayfadaki Türkçe metin, sağ taraf İngilizce karşılığıdır.
   Sayfaya yeni bir Türkçe metin eklerseniz İngilizcesini buraya ekleyin.
   Aynı Türkçe metin farklı yerlerde farklı çevrilecekse, o öğeye
   data-en="..." özniteliği verin (ör. sayaçlardaki "Makale" → "Articles").
   --------------------------------------------------------------------- */
const CEVIRILER = {
  'Ana Sayfa | Arş. Gör. Gökçen Jurnal': 'Home | Res. Asst. Gökçen Jurnal',
  'Akademik Çalışmalar | Arş. Gör. Gökçen Jurnal': 'Academic Works | Res. Asst. Gökçen Jurnal',
  'Uzmanlık Alanları | Arş. Gör. Gökçen Jurnal': 'Areas of Expertise | Res. Asst. Gökçen Jurnal',
  'İletişim | Arş. Gör. Gökçen Jurnal': 'Contact | Res. Asst. Gökçen Jurnal',
  'Arş. Gör. Gökçen Jurnal — Samsun Üniversitesi Havacılık ve Uzay Mühendisliği Bölümü araştırma görevlisi kişisel akademik sayfası.':
    'Res. Asst. Gökçen Jurnal — personal academic page of a research assistant at the Department of Aerospace Engineering, Samsun University.',
  "Arş. Gör. Gökçen Jurnal'ın makaleleri, bildirileri ve araştırma projeleri; türe göre filtrelenebilir ve aranabilir liste.":
    "Res. Asst. Gökçen Jurnal's articles, conference papers and research projects; a list you can filter by type and search.",
  "Arş. Gör. Gökçen Jurnal'ın uzmanlık alanları: plazma aktüatörlerle akış kontrolü, düşük Reynolds aerodinamiği, sağanak hafifletme ve akış görüntüleme.":
    "Areas of expertise of Res. Asst. Gökçen Jurnal: flow control with plasma actuators, low Reynolds number aerodynamics, gust mitigation and flow visualization.",
  'Arş. Gör. Gökçen Jurnal ile iletişim: e-posta, telefon, adres, akademik profiller ve iletişim formu.':
    'Contact Res. Asst. Gökçen Jurnal: email, phone, address, academic profiles and contact form.',

  'Ana Sayfa': 'Home',
  'Akademik Çalışmalar': 'Academic Works',
  'Uzmanlık Alanları': 'Areas of Expertise',
  'İletişim': 'Contact',
  'Menüyü aç/kapat': 'Toggle menu',
  'Karanlık moda geç': 'Switch to dark mode',
  'Aydınlık moda geç': 'Switch to light mode',
  'Kalkışa hazırlanıyor…': 'Preparing for take-off…',
  'Sayfanın başına dön': 'Back to top',
  'Araştırma Görevlisi': 'Research Assistant',
  'Havacılık ve Uzay Müh.': 'Aerospace Eng.',
  'Arş. Gör. Gökçen Jurnal': 'Res. Asst. Gökçen Jurnal',

  'Gökyüzüne tıklayın, bir uçak kalksın!': 'Click the sky to launch a plane!',
  'Arş. Gör. Gökçen Jurnal profil fotoğrafı': 'Profile photo of Res. Asst. Gökçen Jurnal',
  'Havacılık ve Uzay Mühendisliği Bölümü': 'Department of Aerospace Engineering',
  'Merhaba, ben': "Hi, I'm",
  'Araştırma Görevlisi · Samsun Üniversitesi': 'Research Assistant · Samsun University',
  'Plazma aktüatörlerle akış kontrolü, düşük Reynolds sayılarında kanat aerodinamiği ve sağanak etkilerinin hafifletilmesi üzerine deneysel araştırmalar yürütüyorum. Ayrıca yapay zekâ ile akışkanlar mekaniği ve verilerin entegrasyonu üzerine de araştırmalar yapıyorum.':
    'I conduct experimental research on flow control with plasma actuators, wing aerodynamics at low Reynolds numbers and the mitigation of gust effects. I also work on integrating artificial intelligence with fluid mechanics and its data.',
  'Çalışmalarım': 'My Work',

  'Yayın': 'Publications',
  'Makale': 'Article',
  'Bildiri': 'Conference Paper',
  'Proje': 'Project',
  'Kariyer Rotam': 'My Career Route',
  'Kariyer rotası: 2017–2021 lisans, 2021–2024 yüksek lisans, 2022\'den bu yana araştırma görevlisi, 2024\'ten bu yana doktora; 2026 itibarıyla doktora devam ediyor':
    "Career route: 2017–2021 bachelor's degree, 2021–2024 master's degree, research assistant since 2022, PhD since 2024; PhD ongoing as of 2026",
  'Lisans · Samsun Üniversitesi': "Bachelor's · Samsun University",
  'Yüksek Lisans · İTÜ': "Master's · ITU",
  '2022 – Günümüz': '2022 – Present',
  '2024 – Devam ediyor': '2024 – Ongoing',
  '2024 – Devam Ediyor': '2024 – Ongoing',
  'Doktora · İTÜ': 'PhD · ITU',
  '2026 · Şu an': '2026 · Now',
  'Doktora sürüyor': 'PhD in progress',

  'Hakkımda': 'About Me',
  'Akademik Görevler': 'Academic Positions',
  'Samsun Üniversitesi, Özdemir Bayraktar Havacılık ve Uzay Bilimleri Fakültesi, Havacılık ve Uzay Mühendisliği Bölümü':
    'Samsun University, Özdemir Bayraktar Faculty of Aeronautics and Astronautics, Department of Aerospace Engineering',
  'Eğitim': 'Education',
  'Doktora': 'PhD',
  'İstanbul Teknik Üniversitesi, Türkiye': 'Istanbul Technical University, Türkiye',
  'Yüksek Lisans': "Master's Degree",
  'İstanbul Teknik Üniversitesi, Lisansüstü Eğitim Enstitüsü': 'Istanbul Technical University, Graduate School',
  'Tez Danışmanları: Cem Kolbakır, Nuriye Leman Okşan Çetiner Yıldırım': 'Thesis Advisors: Cem Kolbakır, Nuriye Leman Okşan Çetiner Yıldırım',
  'Lisans': "Bachelor's Degree",
  'Samsun Üniversitesi, Türkiye': 'Samsun University, Türkiye',
  'Araştırmacı Kimlikleri': 'Researcher IDs',
  'YÖKSİS Araştırmacı ID:': 'YÖKSİS Researcher ID:',
  'Araştırma Alanları': 'Research Areas',
  'Havacılık Mühendisliği': 'Aeronautical Engineering',
  'Plazma Aktüatörler': 'Plasma Actuators',
  'Akış Kontrolü': 'Flow Control',
  'Gazlar, Plazmalar ve Elektriksel Boşalmalar Fiziği': 'Physics of Gases, Plasmas and Electric Discharges',
  'Enerji': 'Energy',
  'Yapay Zeka': 'Artificial Intelligence',
  'Bilgisayarda Öğrenme ve Örüntü Tanıma': 'Machine Learning and Pattern Recognition',
  'Makina Mühendisliği': 'Mechanical Engineering',
  'Özgeçmişi İndir (PDF)': 'Download CV (PDF)',

  'Son Yayınlar': 'Recent Publications',
  'Tüm Çalışmalar': 'All Works',
  'Bildiriye git': 'View paper',
  'Transport Phenomena, cilt 1, sayı 3, 20260082 (Hakemli Dergi)': 'Transport Phenomena, vol. 1, no. 3, 20260082 (Peer-Reviewed Journal)',
  'Havacılık ve Uzay Teknolojileri Dergisi, 18(1), 123–144 (TR Dizin)': 'Journal of Aeronautics and Space Technologies, 18(1), 123–144 (TR Dizin)',
  '3rd Colloquium on Vortex Dominated Flows (DisCoVor 2024), Delft, Hollanda': '3rd Colloquium on Vortex Dominated Flows (DisCoVor 2024), Delft, the Netherlands',
  '3rd Colloquium on Vortex Dominated Flows (DisCoVor 2024), Delft, Hollanda, 16–19 Nisan 2024 (Özet Bildiri)':
    '3rd Colloquium on Vortex Dominated Flows (DisCoVor 2024), Delft, the Netherlands, 16–19 April 2024 (Abstract)',
  'Uluslararası Katılımlı 23. Isı Bilimi ve Tekniği Kongresi, Ankara, 6–8 Eylül 2023, cilt 2, ss. 731–740 (Tam Metin Bildiri)':
    '23rd Congress on Thermal Science and Technology with International Participation, Ankara, 6–8 September 2023, vol. 2, pp. 731–740 (Full Paper)',
  "Uluslararası Katılımlı 24. Isı Bilimi ve Tekniği Kongresi (ULIBTK'23), Ankara, 6–8 Eylül 2023, cilt 1, ss. 314–325 (Tam Metin Bildiri)":
    "24th Congress on Thermal Science and Technology with International Participation (ULIBTK'23), Ankara, 6–8 September 2023, vol. 1, pp. 314–325 (Full Paper)",
  '9. Ulusal Havacılık ve Uzay Konferansı, İzmir, 14–16 Eylül 2022 (Tam Metin Bildiri)': '9th National Aeronautics and Space Conference, İzmir, 14–16 September 2022 (Full Paper)',
  '11th Ankara International Aerospace Conference, 8–10 Eylül 2021 (Tam Metin Bildiri)': '11th Ankara International Aerospace Conference, 8–10 September 2021 (Full Paper)',
  '11th Ankara International Aerospace Conference, Ankara, 8–10 Eylül 2021 (Tam Metin Bildiri)': '11th Ankara International Aerospace Conference, Ankara, 8–10 September 2021 (Full Paper)',
  'TÜBİTAK 4004 – Doğa Eğitimi ve Bilim Okulları': 'TÜBİTAK 4004 – Nature Education and Science Schools',
  'TÜBİTAK 2209-A – Üniversite Öğrencileri Araştırma Projeleri Destekleme Programı': 'TÜBİTAK 2209-A – Research Project Support Program for University Students',
  'Yükseköğretim Kurumları Destekli Proje – BAP Araştırma Projesi': 'Higher Education Institution Supported Project – BAP Research Project',
  'Yükseköğretim Kurumları Destekli Proje – BAP Yüksek Lisans': "Higher Education Institution Supported Project – BAP Master's Project",

  'Makaleler, bildiriler ve araştırma projeleri': 'Articles, conference papers and research projects',
  'Başlık, yazar veya dergi ara…': 'Search by title, author or journal…',
  'Yayın ara': 'Search publications',
  'Tümü': 'All',
  'Makaleler': 'Articles',
  'Bildiriler': 'Conference Papers',
  'Projeler': 'Projects',
  'çalışma uçuşta': 'works in flight',
  'Bu rotada çalışma bulunamadı. Başka bir kelime deneyin.': 'No works found on this route. Try another keyword.',

  'Araştırma konuları ve yetkinlikler': 'Research topics and competencies',
  'Plazma Aktüatörlerle Akış Kontrolü': 'Flow Control with Plasma Actuators',
  'DBD plazma aktüatörlerle ayrılma kontrolü ve firar kenarında iz (wake) manipülasyonu.': 'Separation control and trailing-edge wake manipulation with DBD plasma actuators.',
  'DBD Plazma': 'DBD Plasma',
  'Ayrılma Kontrolü': 'Separation Control',
  'Düşük Reynolds Sayısı Aerodinamiği': 'Low Reynolds Number Aerodynamics',
  'Farklı kamburluk ve kalınlıktaki kanat profilleri ile yunuslama hareketi yapan kanatlar etrafındaki akış.': 'Flow around airfoils of different camber and thickness, and around pitching wings.',
  'Kanat Profili': 'Airfoil',
  'Yunuslama': 'Pitching',
  'Sağanak Etkilerinin Hafifletilmesi': 'Gust Mitigation',
  'Girdap sağanağı karşılaşmalarında plazma aktüatörlerin sağanak etkilerini azaltma potansiyeli (yüksek lisans tezi).': "The potential of plasma actuators to reduce gust effects in vortex gust encounters (master's thesis).",
  'Girdap Sağanağı': 'Vortex Gust',
  'Akış Görüntüleme': 'Flow Visualization',
  'Duman tırmığı geliştirme, dumanla akış görüntüleme ve deneysel verilerin görüntü işleme ile analizi.': 'Smoke rake development, smoke flow visualization and analysis of experimental data with image processing.',
  'Duman Tırmığı': 'Smoke Rake',
  'Görüntü İşleme': 'Image Processing',
  'Rüzgâr Tüneli': 'Wind Tunnel',
  'Pasif Akış Kontrolü': 'Passive Flow Control',
  'Tırtıklı firar kenarı, dimple yapıları ve pürüzlülük elemanlarının aerodinamik etkileri ile girdap kaynaklı titreşim kontrolü.': 'Aerodynamic effects of serrated trailing edges, dimple structures and roughness elements, and control of vortex-induced vibration.',
  'Tırtıklı Firar Kenarı': 'Serrated Trailing Edge',
  'Girdap Kaynaklı Titreşim': 'Vortex-Induced Vibration',
  'Yapay Zeka ve Öğrenme': 'Artificial Intelligence and Learning',
  'Yapay zeka, bilgisayarda öğrenme ve örüntü tanıma.': 'Artificial intelligence, machine learning and pattern recognition.',
  'Örüntü Tanıma': 'Pattern Recognition',
  'AVESİS Araştırma Alanları': 'AVESİS Research Areas',
  'Mühendislik ve Teknoloji': 'Engineering and Technology',
  'Havacılık ve Uzay Mühendisliği': 'Aerospace Engineering',
  'Uçuş Bilimleri': 'Flight Sciences',
  'Aerodinamik': 'Aerodynamics',
  'Performans': 'Performance',
  'Bilim, Teknoloji ve Toplum': 'Science, Technology and Society',
  'WoS Araştırma Alanları': 'WoS Research Areas',
  'Mühendislik Bilişim ve Teknoloji': 'Engineering, Computing and Technology',
  'Mühendislik': 'Engineering',
  'Mühendislik, Havacılık': 'Engineering, Aerospace',
  'Fizik, Sıvı ve Plazmalar': 'Physics, Fluids and Plasmas',
  'Bilgisayar Bilimi, Yapay Zeka': 'Computer Science, Artificial Intelligence',
  'Temel Bilimler': 'Natural Sciences',
  'Uzay Bilimi': 'Space Science',
  'Astronomi ve Astrofizik': 'Astronomy and Astrophysics',
  'Sosyal Bilimler': 'Social Sciences',
  'Sosyal Bilimler Genel': 'Social Sciences, General',
  'Siyaset Bilimi': 'Political Science',
  'Scopus Araştırma Alanları': 'Scopus Research Areas',
  'Fizik Bilimleri': 'Physical Sciences',
  'Uzay Mühendisliği': 'Aerospace Engineering',
  'Genel Fizik ve Astronomi': 'General Physics and Astronomy',
  'Fizik ve Astronomi (çeşitli)': 'Physics and Astronomy (miscellaneous)',
  'Otomotiv Mühendisliği': 'Automotive Engineering',
  'Sosyal Bilimler ve Beşeri Bilimler': 'Social Sciences and Humanities',
  'Siyasi Bilimler ve Uluslararası İlişkiler': 'Political Science and International Relations',

  'Mesajınızı yazın, kağıt uçakla yola çıksın': 'Write your message and send it off on a paper plane',
  'Adres': 'Address',
  'Samsun Üniversitesi, Özdemir Bayraktar Havacılık ve Uzay Bilimleri Fakültesi, Havacılık ve Uzay Mühendisliği Bölümü, Samsun':
    'Samsun University, Özdemir Bayraktar Faculty of Aeronautics and Astronautics, Department of Aerospace Engineering, Samsun',
  'İş Telefonu': 'Work Phone',
  'E-posta': 'Email',
  'Akademik Profil': 'Academic Profile',
  'YÖK Akademik Profil': 'YÖK Academic Profile',
  'Mesaj Gönderin': 'Send a Message',
  "Gönder'e bastığınızda mesajınız kağıt uçakla uçacak!": 'When you press Send, your message will fly off on a paper plane!',
  'Ad Soyad': 'Full Name',
  'Lütfen adınızı ve soyadınızı yazın.': 'Please enter your first and last name.',
  'Lütfen geçerli bir e-posta adresi yazın.': 'Please enter a valid email address.',
  'Konu': 'Subject',
  'Bir konu seçin…': 'Choose a subject…',
  'Yayınlar hakkında soru': 'Question about publications',
  'Projeler hakkında bilgi': 'Information about projects',
  'Araştırma iş birliği': 'Research collaboration',
  'Diğer': 'Other',
  'Lütfen bir konu seçin.': 'Please choose a subject.',
  'Mesajınız': 'Your Message',
  'Mesajınız en az 10 karakter olmalıdır.': 'Your message must be at least 10 characters long.',
  'Mesajı Gönder': 'Send Message',
  'Teşekkürler! Mesajınız alındı, en kısa sürede dönüş yapılacaktır.': 'Thank you! Your message has been received; you will get a reply as soon as possible.',
  'Ofis Konumu': 'Office Location',
  'Ofis konumu haritası': 'Office location map',
  'Samsun Üniversitesi, Özdemir Bayraktar Havacılık ve Uzay Bilimleri Fakültesi': 'Samsun University, Özdemir Bayraktar Faculty of Aeronautics and Astronautics',
  'Haritada Aç': 'Open in Maps',

  'Araştırma İş Birliği ve İletişim': 'Research Collaboration and Contact',
  'Ortak araştırma ve proje önerileri ile yayınlarım hakkındaki sorularınız için iletişim sayfasındaki bilgiler aracılığıyla benimle iletişime geçebilirsiniz.':
    'For joint research and project proposals, or questions about my publications, you can reach me through the details on the contact page.',
  'İletişim Bilgileri': 'Contact Information',
  'Araştırma Görevlisi Gökçen Jurnal · Samsun Üniversitesi, Özdemir Bayraktar Havacılık ve Uzay Bilimleri Fakültesi, Havacılık ve Uzay Mühendisliği Bölümü':
    'Research Assistant Gökçen Jurnal · Samsun University, Özdemir Bayraktar Faculty of Aeronautics and Astronautics, Department of Aerospace Engineering',
  'Sayfalar': 'Pages',
  'Özgeçmiş': 'CV',
  '· Dahili 2129': '· Ext. 2129',
  'Samsun Üniversitesi, Samsun': 'Samsun University, Samsun',
  'ORCID profili': 'ORCID profile',
  'AVESİS profili': 'AVESİS profile',
  'YÖKSİS profili': 'YÖKSİS profile',
  'LinkedIn profili': 'LinkedIn profile',
  'E-posta gönder': 'Send email'
};


/* ---------------------------------------------------------------------
   2) DİL DEĞİŞTİRME
   Sayfadaki çevrilebilir metinler bir kez bulunup kaydedilir; böylece
   Türkçe ↔ İngilizce geçişi sayfa yenilenmeden yapılır. data-cevirme
   özniteliği olan öğelere (tema ve dil düğmeleri) dokunulmaz; onların
   yazılarını kendi kodları günceller.
   --------------------------------------------------------------------- */
let gecerliDil = 'tr';
try { if (localStorage.getItem('dil') === 'en') gecerliDil = 'en'; } catch (hata) {}

function sadelestir(metin) {
  return metin.replace(/\s+/g, ' ').trim();
}

function cevir(metin) {
  return gecerliDil === 'en' && CEVIRILER[metin] ? CEVIRILER[metin] : metin;
}

const ceviriKayitlari = [];
let sayfaBasligi = null;

function ceviriKayitlariniTopla() {
  const yuruyucu = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (dugum) {
      const ust = dugum.parentElement;
      if (!ust || ust.closest('script, style, [data-cevirme]')) return NodeFilter.FILTER_REJECT;
      return dugum.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });

  let dugum;
  while ((dugum = yuruyucu.nextNode())) {
    const tr = dugum.nodeValue;
    const en = dugum.parentElement.dataset.en || CEVIRILER[sadelestir(tr)];
    if (!en) continue;
    const bas = tr.match(/^\s*/)[0];
    const son = tr.match(/\s*$/)[0];
    ceviriKayitlari.push({ dugum: dugum, tr: tr, en: bas + en + son });
  }

  ['placeholder', 'aria-label', 'title', 'alt'].forEach(function (oznitelik) {
    document.querySelectorAll('[' + oznitelik + ']').forEach(function (oge) {
      if (oge.closest('[data-cevirme]')) return;
      const tr = oge.getAttribute(oznitelik);
      const en = CEVIRILER[sadelestir(tr)];
      if (en) ceviriKayitlari.push({ oge: oge, oznitelik: oznitelik, tr: tr, en: en });
    });
  });

  const aciklama = document.querySelector('meta[name="description"]');
  if (aciklama) {
    const tr = aciklama.getAttribute('content');
    const en = CEVIRILER[sadelestir(tr)];
    if (en) ceviriKayitlari.push({ oge: aciklama, oznitelik: 'content', tr: tr, en: en });
  }

  sayfaBasligi = { tr: document.title, en: CEVIRILER[sadelestir(document.title)] || document.title };
}

function dilButonunuGuncelle() {
  const buton = document.querySelector('.dil-butonu');
  if (!buton) return;
  const ingilizce = gecerliDil === 'en';
  const yazi = ingilizce ? 'Türkçeye geç' : 'Switch to English';
  buton.querySelector('.dil-kodu').textContent = ingilizce ? 'TR' : 'EN';
  buton.setAttribute('aria-label', yazi);
  buton.setAttribute('title', yazi);
  buton.setAttribute('lang', ingilizce ? 'tr' : 'en');
}

function diliUygula(dil) {
  gecerliDil = dil;
  ceviriKayitlari.forEach(function (kayit) {
    const deger = kayit[dil];
    if (kayit.dugum) kayit.dugum.nodeValue = deger;
    else kayit.oge.setAttribute(kayit.oznitelik, deger);
  });
  if (sayfaBasligi) document.title = sayfaBasligi[dil];
  document.documentElement.lang = dil;
  dilButonunuGuncelle();
  document.dispatchEvent(new CustomEvent('dil-degisti', { detail: { dil: dil } }));
}

function dilSeciminiBaslat() {
  ceviriKayitlariniTopla();
  if (gecerliDil === 'en') diliUygula('en');
  else dilButonunuGuncelle();
  document.documentElement.classList.remove('dil-bekleniyor');

  const buton = document.querySelector('.dil-butonu');
  if (!buton) return;
  buton.addEventListener('click', function () {
    const yeniDil = gecerliDil === 'en' ? 'tr' : 'en';
    try { localStorage.setItem('dil', yeniDil); } catch (hata) {}
    diliUygula(yeniDil);

    buton.classList.remove('donuyor');
    void buton.offsetWidth;
    buton.classList.add('donuyor');
  });
}

dilSeciminiBaslat();
