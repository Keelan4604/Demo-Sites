/* seasonal.js: small holiday decorations for Keelan's sites. Master copy lives in
   Documents/Websites/_seasonal/; run sync.sh there to copy it into every site.
   Use: <script src="/seasonal.js" data-level="full|light|minimal" defer></script>
     full    = strip + corner piece + elf/extra + falling snow/twinkle (food, gifts, beer)
     light   = strip + corner piece + elf/extra, nothing moves (dashboard, portfolio)
     minimal = thin strip + one small piece (news)
     data-bottom="64" lifts the bottom pieces above a fixed bottom menu.
   Test any theme with ?theme=christmas (or halloween, thanksgiving, newyear, valentine,
   stpatrick, easter, july4). ?theme=off hides it. Clicks always pass through. */
(function () {
  var me = document.currentScript, level = (me && me.dataset.level) || 'light';
  var lift = +((me && me.dataset.bottom) || 0);   // data-bottom="64" keeps pieces above a bottom menu
  var q = new URLSearchParams(location.search).get('theme');
  var now = new Date(), y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
  var day = Math.floor(now / 864e5 - now.getTimezoneOffset() / 1440);   // local day number

  function easter(Y) { // anonymous Gregorian algorithm
    var a = Y % 19, b = Math.floor(Y / 100), c = Y % 100, dd = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - dd - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, mm = Math.floor((a + 11 * h + 22 * l) / 451);
    return new Date(Y, Math.floor((h + l - 7 * mm + 114) / 31) - 1, ((h + l - 7 * mm + 114) % 31) + 1);
  }
  var t0 = new Date(y, m - 1, d), daysTo = function (dt) { return Math.round((dt - t0) / 864e5); };
  var tg = new Date(y, 10, 1); tg.setDate(1 + ((4 - tg.getDay() + 7) % 7) + 21);   // 4th Thursday of Nov
  function pick() {
    var e = daysTo(easter(y)), t = daysTo(tg);
    if ((m === 12 && d >= 31) || (m === 1 && d <= 2)) return 'newyear';
    if (m === 12 || (m === 11 && t < 0)) return 'christmas';     // day after Thanksgiving to Dec 30
    if (m === 11 && t <= 0 && t >= -5) return 'thanksgiving';
    if (m === 11 && t > 0 && t <= 10) return 'thanksgiving';
    if (m === 10 && d >= 18) return 'halloween';
    if (m === 2 && d >= 8 && d <= 14) return 'valentine';
    if (m === 3 && d >= 14 && d <= 17) return 'stpatrick';
    if (e >= 0 && e <= 6) return 'easter';
    if ((m === 6 && d >= 29) || (m === 7 && d <= 4)) return 'july4';
    return null;
  }
  var theme = q || pick();
  if (!theme || theme === 'off') return;

  var svg = function (w, h, body) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '">' + body + '</svg>'; };
  var uri = function (s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; };

  // ---------- strips (repeat across the top) ----------
  function bulbs(colors) {
    var b = '<path d="M0 6 Q 30 16 60 6 T 120 6 T 180 6 T 240 6" fill="none" stroke="#2b3a2e" stroke-width="1.6"/>';
    colors.forEach(function (c, i) {
      var x = 30 + i * 60;
      b += '<rect x="' + (x - 3) + '" y="9" width="6" height="5" rx="1" fill="#4a4a4a"/>' +
        '<ellipse cx="' + x + '" cy="20" rx="5.5" ry="8" fill="' + c + '"/><ellipse cx="' + (x - 2) + '" cy="17" rx="1.6" ry="3" fill="#fff" opacity=".55"/>';
    });
    return svg(240, 30, b);
  }
  function pennants(colors, shape) {
    var b = '<path d="M0 3 Q 40 9 80 3 T 160 3 T 240 3" fill="none" stroke="#555" stroke-width="1.2"/>';
    colors.forEach(function (c, i) {
      var x = 20 + i * 40;
      if (shape === 'heart') b += '<path transform="translate(' + (x - 8) + ',7) scale(.8)" d="M10 18 L2 9 A5 5 0 0 1 10 3 A5 5 0 0 1 18 9 Z" fill="' + c + '"/>';
      else if (shape === 'shamrock') b += '<g transform="translate(' + x + ',15)" fill="' + c + '"><circle cx="0" cy="-5" r="4.2"/><circle cx="-4.6" cy="1" r="4.2"/><circle cx="4.6" cy="1" r="4.2"/><rect x="-.8" y="2" width="1.6" height="8" rx=".8"/></g>';
      else if (shape === 'dot') b += '<circle cx="' + x + '" cy="12" r="3.5" fill="' + c + '"/><rect x="' + (x + 9) + '" y="7" width="3" height="7" fill="' + colors[(i + 2) % colors.length] + '" transform="rotate(25 ' + (x + 10) + ' 10)"/>';
      else b += '<path d="M' + (x - 12) + ' 5 L' + (x + 12) + ' 5 L' + x + ' 26 Z" fill="' + c + '"/>';
    });
    return svg(240, 30, b);
  }

  // ---------- corner pieces ----------
  var TREE = svg(60, 76,
    '<rect x="26" y="62" width="8" height="12" fill="#7a4a24"/>' +
    '<path d="M30 10 L50 40 L41 40 L56 64 L4 64 L19 40 L10 40 Z" fill="#2f7d3b"/>' +
    '<path d="M30 10 L50 40 L41 40 L56 64 L30 64 Z" fill="#256a31"/>' +
    '<path d="M30 1 l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#f4c430"/>' +
    '<circle cx="24" cy="32" r="2.6" fill="#d33"/><circle cx="35" cy="40" r="2.6" fill="#3a7bd5"/><circle cx="20" cy="52" r="2.8" fill="#f4c430"/>' +
    '<circle cx="40" cy="55" r="2.8" fill="#d33"/><circle cx="30" cy="48" r="2.4" fill="#fff"/><circle cx="31" cy="25" r="2.2" fill="#f4c430"/>' +
    '<rect x="46" y="66" width="12" height="9" fill="#c0392b"/><rect x="51" y="66" width="2" height="9" fill="#f4c430"/>' +
    '<rect x="2" y="68" width="10" height="7" fill="#3a7bd5"/><rect x="6" y="68" width="2" height="7" fill="#fff"/>');
  // A generic elf sitting with legs hanging down.
  var ELF = svg(46, 70,
    '<path d="M11 22 Q 18 -2 38 6 Q 30 8 33 22 Z" fill="#c62828"/><circle cx="38" cy="6" r="3.2" fill="#fff"/>' +
    '<rect x="9" y="19" width="26" height="6" rx="3" fill="#fff"/>' +
    '<circle cx="22" cy="32" r="10" fill="#f6cfa8"/><ellipse cx="11.5" cy="31" rx="2.4" ry="3.4" fill="#f6cfa8"/><ellipse cx="32.5" cy="31" rx="2.4" ry="3.4" fill="#f6cfa8"/>' +
    '<circle cx="18.5" cy="31" r="1.4" fill="#2b2b2b"/><circle cx="25.5" cy="31" r="1.4" fill="#2b2b2b"/>' +
    '<circle cx="16" cy="35" r="2" fill="#f3a5a5" opacity=".8"/><circle cx="28" cy="35" r="2" fill="#f3a5a5" opacity=".8"/>' +
    '<path d="M19 36 Q 22 39 25 36" stroke="#9b4a3a" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M12 42 L16 46 L19 42 L22 46 L25 42 L28 46 L32 42 L30 52 L14 52 Z" fill="#fff"/>' +
    '<path d="M14 46 L30 46 L32 58 L12 58 Z" fill="#c62828"/>' +
    '<path d="M13 48 Q 6 52 8 58" stroke="#c62828" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M31 48 Q 38 52 36 58" stroke="#c62828" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<circle cx="8" cy="59" r="2.2" fill="#f6cfa8"/><circle cx="36" cy="59" r="2.2" fill="#f6cfa8"/>' +
    '<rect x="15" y="57" width="5" height="9" fill="#c62828"/><rect x="24" y="57" width="5" height="9" fill="#c62828"/>' +
    '<path d="M13 66 L21 66 L21 69 L11 69 Z" fill="#2b2b2b"/><path d="M23 66 L31 66 L33 69 L23 69 Z" fill="#2b2b2b"/>');
  var PUMPKIN = svg(56, 48,
    '<rect x="26" y="2" width="5" height="10" rx="2" fill="#4e6b2f"/>' +
    '<ellipse cx="18" cy="29" rx="13" ry="17" fill="#e67e22"/><ellipse cx="38" cy="29" rx="13" ry="17" fill="#e67e22"/><ellipse cx="28" cy="29" rx="12" ry="18" fill="#f39c12"/>' +
    '<path d="M18 24 l5 5 h-10z M38 24 l5 5 h-10z" fill="#3b2a12"/><path d="M15 35 Q 28 45 41 35 L37 37 L33 34 L28 38 L23 34 L19 37 Z" fill="#3b2a12"/>');
  var BAT = svg(48, 22, '<path d="M24 8 C 20 2 14 2 8 4 C 10 8 6 10 0 10 C 8 12 10 18 14 20 C 16 15 20 14 24 18 C 28 14 32 15 34 20 C 38 18 40 12 48 10 C 42 10 38 8 40 4 C 34 2 28 2 24 8 Z" fill="#2b2238"/><circle cx="22" cy="10" r="1" fill="#f4c430"/><circle cx="26" cy="10" r="1" fill="#f4c430"/>');
  var SPIDER = svg(30, 90, '<line x1="15" y1="0" x2="15" y2="66" stroke="#777" stroke-width="1"/><g stroke="#222" stroke-width="1.6" fill="none"><path d="M10 72 L2 66 M10 76 L1 76 M10 80 L2 86 M20 72 L28 66 M20 76 L29 76 M20 80 L28 86"/></g><ellipse cx="15" cy="76" rx="6" ry="8" fill="#222"/><circle cx="13" cy="73" r="1" fill="#fff"/><circle cx="17" cy="73" r="1" fill="#fff"/>');
  var LEAVES = svg(70, 40,
    '<path d="M10 30 C 4 18 14 6 26 8 C 28 20 22 30 10 30 Z" fill="#d35400"/><path d="M10 30 L24 10" stroke="#7a3a10" stroke-width="1"/>' +
    '<path d="M30 34 C 30 20 44 12 56 18 C 52 30 42 36 30 34 Z" fill="#c0392b"/><path d="M30 34 L54 19" stroke="#6b1f17" stroke-width="1"/>' +
    '<path d="M48 38 C 50 28 60 24 68 28 C 64 36 56 40 48 38 Z" fill="#f1c40f"/>');
  var TURKEY = svg(60, 54,
    '<g transform="translate(30 30)"><path d="M0 0 L-26 -14 A28 28 0 0 1 -12 -26 Z" fill="#c0392b"/><path d="M0 0 L-12 -26 A28 28 0 0 1 12 -26 Z" fill="#e67e22"/><path d="M0 0 L12 -26 A28 28 0 0 1 26 -14 Z" fill="#f1c40f"/></g>' +
    '<ellipse cx="30" cy="36" rx="14" ry="14" fill="#7a4a24"/><circle cx="30" cy="20" r="7" fill="#8e5a2e"/>' +
    '<circle cx="27.5" cy="19" r="1.2" fill="#fff"/><circle cx="32.5" cy="19" r="1.2" fill="#fff"/><path d="M28 22 L32 22 L30 25 Z" fill="#f4c430"/><path d="M31 24 q2 3 0 5" stroke="#d33" stroke-width="2" fill="none"/>' +
    '<path d="M24 49 l-2 4 M36 49 l2 4" stroke="#f4c430" stroke-width="2"/>');
  var HEART = svg(48, 42, '<path d="M24 40 L5 21 A11 11 0 0 1 24 7 A11 11 0 0 1 43 21 Z" fill="#e84a6f"/><path d="M14 14 a6 6 0 0 1 7 -2" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>');
  var POT = svg(60, 50,
    '<circle cx="18" cy="14" r="6" fill="#f4c430"/><circle cx="30" cy="10" r="6" fill="#f7d354"/><circle cx="42" cy="14" r="6" fill="#f4c430"/><circle cx="24" cy="18" r="6" fill="#e6b422"/><circle cx="36" cy="18" r="6" fill="#e6b422"/>' +
    '<path d="M8 22 L52 22 Q 54 44 30 46 Q 6 44 8 22 Z" fill="#222"/><rect x="5" y="20" width="50" height="6" rx="3" fill="#333"/>' +
    '<g transform="translate(51 36)" fill="#2e9e4f"><circle cx="0" cy="-4" r="3.4"/><circle cx="-3.6" cy="1" r="3.4"/><circle cx="3.6" cy="1" r="3.4"/></g>');
  var EGGS = svg(66, 40,
    '<ellipse cx="16" cy="22" rx="10" ry="13" fill="#9ad1f5"/><path d="M7 20 Q 12 16 16 20 T 25 20" stroke="#fff" stroke-width="2" fill="none"/>' +
    '<ellipse cx="34" cy="20" rx="10" ry="14" fill="#f7b2c8"/><circle cx="30" cy="16" r="1.8" fill="#fff"/><circle cx="37" cy="22" r="1.8" fill="#fff"/><circle cx="32" cy="27" r="1.8" fill="#fff"/>' +
    '<ellipse cx="51" cy="23" rx="9" ry="12" fill="#fde28a"/><path d="M42 23 L60 23" stroke="#b6e3a8" stroke-width="3"/>' +
    '<path d="M0 40 L4 30 L8 40 L12 31 L16 40 L20 30 L24 40 L28 31 L32 40 L36 30 L40 40 L44 31 L48 40 L52 30 L56 40 L60 31 L64 40 Z" fill="#6cbf5a"/>');
  var STAR = svg(48, 46, '<path d="M24 2 l6.5 13.4 14.7 2.1-10.6 10.4 2.5 14.6L24 35.6l-13.1 6.9 2.5-14.6L2.8 17.5l14.7-2.1z" fill="#2b4c9b"/><circle cx="24" cy="24" r="5" fill="#fff"/>');
  var NY = svg(56, 50, '<path d="M14 44 L22 44 L22 30 Q 30 20 26 6 L10 6 Q 6 20 14 30 Z" fill="none" stroke="#c9a227" stroke-width="2"/><path d="M11 12 L25 12 Q 26 24 18 28 Q 10 24 11 12 Z" fill="#f4d35e"/><rect x="12" y="43" width="12" height="3" fill="#c9a227"/>' +
    '<path d="M44 4 l2 5 5 .6-3.8 3.4 1 5-4.2-2.6-4.2 2.6 1-5-3.8-3.4 5-.6z" fill="#f4c430"/><circle cx="36" cy="30" r="2" fill="#e84a6f"/><circle cx="48" cy="26" r="2" fill="#3a7bd5"/><circle cx="42" cy="40" r="2" fill="#2e9e4f"/>');

  var T = {
    christmas: { strip: bulbs(['#e53935', '#43a047', '#fbc02d', '#1e88e5']), corner: TREE, elf: true, fall: '❄', fallColor: '#9cc3e6' },
    newyear: { strip: pennants(['#c9a227', '#e84a6f', '#3a7bd5', '#2e9e4f', '#c9a227', '#9b59b6'], 'dot'), corner: NY, fall: '•', fallColor: '#c9a227' },
    valentine: { strip: pennants(['#e84a6f', '#f7a1b5', '#d81b60', '#f48fb1', '#e84a6f', '#f7a1b5'], 'heart'), corner: HEART },
    stpatrick: { strip: pennants(['#2e9e4f', '#5cbf6b', '#1f7a3a', '#2e9e4f', '#5cbf6b', '#1f7a3a'], 'shamrock'), corner: POT },
    easter: { strip: pennants(['#9ad1f5', '#f7b2c8', '#fde28a', '#b6e3a8', '#d7b8f3', '#9ad1f5']), corner: EGGS },
    july4: { strip: pennants(['#c62828', '#ffffff', '#1e3a8a', '#c62828', '#ffffff', '#1e3a8a']), corner: STAR },
    halloween: { strip: pennants(['#e67e22', '#2b2238', '#e67e22', '#6a3d9a', '#e67e22', '#2b2238']), corner: PUMPKIN, extra: [BAT, SPIDER] },
    thanksgiving: { strip: pennants(['#d35400', '#c0392b', '#f1c40f', '#8e5a2e', '#d35400', '#e67e22']), corner: TURKEY, extra: [LEAVES] },
  }[theme];
  if (!T) return;

  var still = level !== 'full' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = '.sz-d{position:fixed;pointer-events:none;z-index:2147483000;line-height:0}' +
    '.sz-strip{top:0;left:0;right:0;height:' + (level === 'minimal' ? 16 : 22) + 'px;background-repeat:repeat-x;background-size:auto 100%}' +
    '.sz-corner{bottom:' + (6 + lift) + 'px;left:6px;transform-origin:bottom left}' +
    '.sz-flake{top:-20px;font-size:14px;line-height:1;opacity:.75;animation:sz-fall linear infinite}' +
    '@keyframes sz-fall{to{transform:translate(30px,105vh) rotate(200deg)}}' +
    '.sz-tw{animation:sz-tw 2.4s ease-in-out infinite alternate}@keyframes sz-tw{from{filter:brightness(1)}to{filter:brightness(1.35) saturate(1.3)}}' +
    '@media (max-width:600px){.sz-corner{transform:scale(.72)}}' +
    '@media print{.sz-d{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function add(cls, html, style) {
    var el = document.createElement('div'); el.className = 'sz-d ' + cls; el.setAttribute('aria-hidden', 'true');
    if (html) el.innerHTML = html; if (style) el.style.cssText += style; document.body.appendChild(el); return el;
  }
  function go() {
    add('sz-strip' + (still ? '' : ' sz-tw'), '', 'background-image:' + uri(T.strip));
    add('sz-corner', T.corner, level === 'minimal' ? 'transform:scale(.6)' : '');
    if (level === 'minimal') return;
    if (T.elf) {
      // The elf moves to a new spot every day.
      var spots = [
        'bottom:' + (4 + lift) + 'px;right:12px',                                  // sitting bottom right
        'bottom:' + (4 + lift) + 'px;left:58px',                                   // sitting beside the tree
        'top:55%;right:-14px;transform:rotate(-90deg)',           // peeking in from the right edge
        'bottom:' + (lift - 34) + 'px;left:46%',                                  // popping up from the bottom
        'top:62%;left:-14px;transform:rotate(90deg)'              // peeking in from the left edge
      ];
      add('sz-x', ELF, spots[((day % spots.length) + spots.length) % spots.length]);
    }
    (T.extra || []).forEach(function (s, i) {
      add('sz-x', s, i === 0 ? 'top:30px;right:' + (theme === 'halloween' ? '70px' : '16px') : 'top:24px;right:18px');
    });
    if (!still && T.fall) {
      for (var i = 0; i < 16; i++) {
        var f = add('sz-flake', '', 'left:' + (Math.random() * 100) + 'vw;color:' + T.fallColor + ';animation-duration:' + (9 + Math.random() * 9) + 's;animation-delay:-' + (Math.random() * 18) + 's;font-size:' + (10 + Math.random() * 8) + 'px');
        f.textContent = T.fall;
      }
    }
  }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
