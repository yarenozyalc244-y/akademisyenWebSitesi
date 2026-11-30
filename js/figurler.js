/* =====================================================================
   figurler.js — Ana sayfadaki "Son Yayınlar" kartlarına oturan 3B astronot
   ===================================================================== */


/* ---------------------------------------------------------------------
   1) IŞIK-GÖLGE GRADYANLARI
   Sayfaya bir kez eklenir; astronot bunlara url(#f-...) ile başvurur.
   --------------------------------------------------------------------- */
const FIGUR_TANIMLARI =
  '<svg class="figur-tanimlari" width="0" height="0" aria-hidden="true" focusable="false"><defs>' +
    '<radialGradient id="f-kask" cx=".35" cy=".3" r=".78"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e6edf6"/><stop offset="1" stop-color="#8e9db2"/></radialGradient>' +
    '<linearGradient id="f-gumus-x" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a9b6c8"/><stop offset=".32" stop-color="#ffffff"/><stop offset=".62" stop-color="#eef2f7"/><stop offset="1" stop-color="#97a5b9"/></linearGradient>' +
    '<linearGradient id="f-canta-x" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7f8ea4"/><stop offset=".5" stop-color="#cfd8e4"/><stop offset="1" stop-color="#76859b"/></linearGradient>' +
    '<linearGradient id="f-vizor" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset=".4" stop-color="#1e3a8a"/><stop offset="1" stop-color="#070f24"/></linearGradient>' +
    '<linearGradient id="f-altin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#b45309"/></linearGradient>' +
    '<linearGradient id="f-bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c8aa0"/><stop offset="1" stop-color="#2b3647"/></linearGradient>' +
    '<radialGradient id="f-eldiven" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#a3b0c2"/></radialGradient>' +
    '<linearGradient id="f-panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b5b72"/><stop offset="1" stop-color="#1b2433"/></linearGradient>' +
  '</defs></svg>';


/* ---------------------------------------------------------------------
   2) ASTRONOT
   Kalça (oturma çizgisi) y=66'dadır; bacaklar kartın önüne sarkar.
   --------------------------------------------------------------------- */
// Oturan figürlerin ortak bacak ve kol iskeleti (renkleri değişir)
function oturanIskelet(tulum, bot, eldiven) {
  const bacak = function (x, sinif) {
    return '<g class="oturan-bacak ' + sinif + '">' +
      '<rect x="' + x + '" y="64" width="12" height="22" rx="6" fill="url(#' + tulum + ')"/>' +
      '<rect x="' + (x + 0.5) + '" y="74" width="11" height="2.4" rx="1.2" fill="#0f172a" opacity=".15"/>' +
      '<rect x="' + (x - 1.5) + '" y="83" width="15" height="10" rx="4.5" fill="url(#' + bot + ')"/>' +
      '<rect x="' + (x - 1.5) + '" y="90.5" width="15" height="2.5" rx="1.2" fill="#1e293b"/>' +
    '</g>';
  };
  return bacak(26.5, 'oturan-bacak-sol') + bacak(41.5, 'oturan-bacak-sag') +
    '<g transform="rotate(18 19.5 40)">' +
      '<rect x="14" y="38" width="11" height="26" rx="5.5" fill="url(#' + tulum + ')"/>' +
      '<rect x="14.5" y="50" width="10" height="2.2" rx="1.1" fill="#0f172a" opacity=".15"/>' +
      '<circle cx="19.5" cy="65" r="5.6" fill="url(#' + eldiven + ')"/>' +
    '</g>' +
    '<g class="oturan-kol"><g transform="rotate(22 60.5 42)">' +
      '<rect x="55" y="18" width="11" height="26" rx="5.5" fill="url(#' + tulum + ')"/>' +
      '<rect x="55.5" y="30" width="10" height="2.2" rx="1.1" fill="#0f172a" opacity=".15"/>' +
      '<circle cx="60.5" cy="16" r="5.8" fill="url(#' + eldiven + ')"/>' +
    '</g></g>';
}

const FIGUR_ASTRONOT =
  '<svg viewBox="0 0 80 100">' +
    '<rect x="17" y="30" width="46" height="32" rx="9" fill="url(#f-canta-x)"/>' +
    '<rect x="18" y="38" width="44" height="3" rx="1.5" fill="#64748b" opacity=".5"/>' +
    oturanIskelet('f-gumus-x', 'f-bot', 'f-eldiven') +
    '<rect x="24" y="33" width="32" height="34" rx="11" fill="url(#f-gumus-x)"/>' +
    '<rect x="24.5" y="58" width="31" height="5" rx="2.5" fill="url(#f-canta-x)"/>' +
    '<rect x="32" y="42" width="16" height="10" rx="2.5" fill="url(#f-panel)"/>' +
    '<circle class="figur-isik" cx="36" cy="47" r="1.5" fill="#38bdf8"/>' +
    '<circle cx="40" cy="47" r="1.5" fill="#fbbf24"/>' +
    '<circle cx="44" cy="47" r="1.5" fill="#f87171"/>' +
    '<ellipse cx="33" cy="66.5" rx="8.5" ry="5.5" fill="url(#f-gumus-x)"/>' +
    '<ellipse cx="47" cy="66.5" rx="8.5" ry="5.5" fill="url(#f-gumus-x)"/>' +
    '<ellipse cx="40" cy="34.5" rx="13.5" ry="4.2" fill="url(#f-canta-x)"/>' +
    '<g class="oturan-kafa">' +
      '<rect x="20.5" y="16" width="4.5" height="9" rx="2.2" fill="url(#f-canta-x)"/>' +
      '<rect x="55" y="16" width="4.5" height="9" rx="2.2" fill="url(#f-canta-x)"/>' +
      '<circle cx="40" cy="20" r="17" fill="url(#f-kask)"/>' +
      '<ellipse cx="41" cy="21.5" rx="12.5" ry="9.8" fill="url(#f-vizor)" stroke="url(#f-altin)" stroke-width="1.6"/>' +
      '<path d="M32.5 18 Q36.5 13.6 42.5 14.2" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>' +
      '<ellipse cx="47.5" cy="26" rx="2.4" ry="1.3" fill="#ffffff" opacity=".45"/>' +
      '<ellipse cx="32" cy="8.5" rx="5.5" ry="2.6" fill="#ffffff" opacity=".75" transform="rotate(-28 32 8.5)"/>' +
    '</g>' +
  '</svg>';


/* ---------------------------------------------------------------------
   3) KARTLARA EKLEME
   "astronotlu-kartlar" sınıflı satırdaki her yayın kartına bir astronot
   eklenir. Ölçüler piksel; "taban", kutunun tepesinden kalçaya olan mesafe.
   --------------------------------------------------------------------- */
const KART_FIGURLERI = [
  { sinif: 'figur-oturan figur-astronot', svg: FIGUR_ASTRONOT, genislik: 74, yukseklik: 92.5, taban: 61, sag: 30 }
];

function kartFigurleriniEkle() {
  const kartlar = document.querySelectorAll('.astronotlu-kartlar .yayin-karti');
  if (!kartlar.length) return;

  document.body.insertAdjacentHTML('afterbegin', FIGUR_TANIMLARI);

  kartlar.forEach(function (kart, sira) {
    const figur = KART_FIGURLERI[sira % KART_FIGURLERI.length];
    const oge = document.createElement('div');
    oge.className = 'kart-figuru ' + figur.sinif;
    oge.setAttribute('aria-hidden', 'true');
    oge.innerHTML = figur.svg;
    oge.style.width = figur.genislik + 'px';
    oge.style.height = figur.yukseklik + 'px';
    oge.style.right = figur.sag + 'px';
    oge.style.top = -(figur.taban + 5) + 'px';
    oge.style.setProperty('--taban', figur.taban + 'px');
    kart.appendChild(oge);
  });
}
