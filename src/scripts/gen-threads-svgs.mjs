// Generates 7 warm editorial SVG covers for the curated Threads Spaces
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '..', '..', 'public', 'assets', 'spaces');
fs.mkdirSync(OUT, { recursive: true });

const svgs = {
  'food-sticker-journal.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF7E6"/><stop offset="100%" stop-color="#FCEEE6"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#8A5A1A" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="86" y="76" width="548" height="440" rx="34" fill="#FFFDF9"/>
    <line x1="360" y1="76" x2="360" y2="516" stroke="#EFE8DC" stroke-width="4" stroke-dasharray="10 10"/>
    <circle cx="215" cy="230" r="68" fill="#FFF" stroke="#F4DFC0" stroke-width="6"/>
    <circle cx="215" cy="230" r="46" fill="#F2994A"/>
    <circle cx="200" cy="218" r="14" fill="#FFF"/>
    <rect x="136" y="348" width="160" height="90" rx="22" fill="#E6F2ED" transform="rotate(-6 216 393)"/>
    <circle cx="496" cy="212" r="56" fill="#FCE2EC"/>
    <circle cx="496" cy="204" r="30" fill="#E25437"/>
    <circle cx="496" cy="368" r="62" fill="#EDEBF9"/>
    <rect x="462" y="336" width="68" height="64" rx="18" fill="#C9A06C"/>
    <rect x="122" y="548" width="476" height="102" rx="30" fill="#FFFFFF"/>
    <circle cx="202" cy="599" r="30" fill="#F4B266"/>
    <circle cx="292" cy="599" r="30" fill="#E25437"/>
    <circle cx="382" cy="599" r="30" fill="#63B291"/>
    <circle cx="472" cy="599" r="30" fill="#E88DA8"/>
    <circle cx="548" cy="599" r="24" fill="#A69CEB"/>
  </g>
</svg>`,

  'pink-cat-nest.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCE4EE"/><stop offset="100%" stop-color="#FFF2F6"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#C85A82" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <ellipse cx="360" cy="495" rx="236" ry="118" fill="#FFFDF9" filter="url(#s)"/>
  <g filter="url(#s)">
    <circle cx="275" cy="390" r="96" fill="#FFD3E3"/>
    <circle cx="242" cy="382" r="9" fill="#3A2830"/><circle cx="308" cy="382" r="9" fill="#3A2830"/>
    <ellipse cx="222" cy="404" rx="14" ry="8" fill="#F29CB4"/><ellipse cx="328" cy="404" rx="14" ry="8" fill="#F29CB4"/>
    <path d="M262 404 q13 12 26 0" fill="none" stroke="#3A2830" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="465" cy="422" rx="84" ry="68" fill="#FFFDF9"/>
    <polygon points="402,382 414,334 446,368" fill="#FFFDF9"/>
    <polygon points="528,382 516,334 484,368" fill="#FFFDF9"/>
    <circle cx="440" cy="414" r="8" fill="#3A2830"/><circle cx="490" cy="414" r="8" fill="#3A2830"/>
    <ellipse cx="422" cy="430" rx="12" ry="7" fill="#FAD0DD"/><ellipse cx="508" cy="430" rx="12" ry="7" fill="#FAD0DD"/>
  </g>
  <path d="M366 210 c-14 -28 -54 -18 -54 16 0 30 54 58 54 58 s54 -28 54 -58 c0 -34 -40 -44 -54 -16z" fill="#E87A9F" filter="url(#s)"/>
  <circle cx="176" cy="210" r="16" fill="#FFFFFF" opacity="0.8"/>
  <circle cx="556" cy="240" r="22" fill="#FFFFFF" opacity="0.8"/>
</svg>`,

  'travel-log.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 960">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#DDEFF8"/><stop offset="100%" stop-color="#FAF4EA"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#25638A" flood-opacity="0.15"/></filter>
  </defs>
  <rect width="720" height="960" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="96" y="130" width="528" height="390" rx="28" fill="#FFFDF9" transform="rotate(-3 360 325)"/>
    <rect x="128" y="162" width="464" height="256" rx="20" fill="#BFE2F2" transform="rotate(-3 360 325)"/>
    <circle cx="480" cy="235" r="46" fill="#FFF3C4" transform="rotate(-3 360 325)"/>
    <path d="M128 360 Q280 290 420 355 T592 330 V418 H128 Z" fill="#5CA4A9" transform="rotate(-3 360 325)"/>
    <rect x="150" y="446" width="240" height="20" rx="10" fill="#D5CEC4" transform="rotate(-3 360 325)"/>
  </g>
  <g filter="url(#s)">
    <circle cx="240" cy="690" r="88" fill="#FFFDF9" stroke="#E25437" stroke-width="6" stroke-dasharray="12 8"/>
    <circle cx="240" cy="690" r="64" fill="none" stroke="#E25437" stroke-width="3"/>
    <circle cx="486" cy="708" r="78" fill="#FFFDF9" stroke="#25638A" stroke-width="6"/>
    <path d="M452 708 l24 -12 36 -24 -10 38 14 26 -30 -12 -28 16 10 -22z" fill="#25638A"/>
  </g>
</svg>`,

  'korean-thai-class.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EDEBF9"/><stop offset="100%" stop-color="#FCECE8"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#564AA8" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="78" y="128" width="268" height="310" rx="34" fill="#FFFFFF" transform="rotate(-4 212 283)"/>
    <text x="212" y="320" text-anchor="middle" font-family="-apple-system, 'Apple SD Gothic Neo', sans-serif" font-size="112" font-weight="800" fill="#564AA8" transform="rotate(-4 212 283)">안</text>
    <rect x="374" y="158" width="268" height="310" rx="34" fill="#FFFFFF" transform="rotate(5 508 313)"/>
    <text x="508" y="352" text-anchor="middle" font-family="-apple-system, 'Thonburi', sans-serif" font-size="112" font-weight="800" fill="#E25437" transform="rotate(5 508 313)">ก</text>
    <rect x="148" y="514" width="424" height="106" rx="30" fill="#FFFDF9"/>
    <circle cx="232" cy="567" r="24" fill="#63B291"/>
    <circle cx="316" cy="567" r="24" fill="#F4B266"/>
    <circle cx="400" cy="567" r="24" fill="#E88DA8"/>
    <circle cx="484" cy="567" r="24" fill="#A69CEB"/>
  </g>
</svg>`,

  'finals-review.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCE8EF"/><stop offset="100%" stop-color="#FFF8E2"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#B8426D" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="116" y="110" width="488" height="500" rx="38" fill="#FFFFFF"/>
    <rect x="160" y="156" width="400" height="68" rx="22" fill="#FCE8EF"/>
    <rect x="184" y="178" width="210" height="24" rx="12" fill="#B8426D" opacity="0.72"/>
    <circle cx="192" cy="288" r="20" fill="#63B291"/>
    <rect x="234" y="276" width="300" height="24" rx="12" fill="#EAE2D6"/>
    <circle cx="192" cy="364" r="20" fill="#63B291"/>
    <rect x="234" y="352" width="250" height="24" rx="12" fill="#EAE2D6"/>
    <circle cx="192" cy="440" r="20" fill="#F4B266"/>
    <rect x="234" y="428" width="280" height="24" rx="12" fill="#EAE2D6"/>
    <rect x="160" y="502" width="400" height="24" rx="12" fill="#EFEAE1"/>
    <rect x="160" y="502" width="290" height="24" rx="12" fill="#B8426D"/>
  </g>
</svg>`,

  'mini-phone-sim.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 960">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EDEBF9"/><stop offset="100%" stop-color="#FCEEF4"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="20" stdDeviation="22" flood-color="#564AA8" flood-opacity="0.18"/></filter>
  </defs>
  <rect width="720" height="960" fill="url(#bg)"/>
  <g filter="url(#s)" transform="rotate(-5 360 480)">
    <rect x="172" y="110" width="376" height="720" rx="64" fill="#FFFFFF" stroke="#D7CCF2" stroke-width="10"/>
    <rect x="296" y="140" width="128" height="22" rx="11" fill="#EAE4F5"/>
    <rect x="210" y="200" width="300" height="128" rx="28" fill="#FCE8EF"/>
    <rect x="216" y="362" width="84" height="84" rx="24" fill="#EDEBF9"/>
    <rect x="318" y="362" width="84" height="84" rx="24" fill="#E6F2ED"/>
    <rect x="420" y="362" width="84" height="84" rx="24" fill="#FCF2DE"/>
    <rect x="216" y="468" width="84" height="84" rx="24" fill="#FCECE8"/>
    <rect x="318" y="468" width="84" height="84" rx="24" fill="#E6F1F8"/>
    <rect x="420" y="468" width="84" height="84" rx="24" fill="#FAE8EF"/>
    <rect x="210" y="610" width="300" height="130" rx="30" fill="#FAF8F4"/>
    <circle cx="360" cy="784" r="24" fill="#EDEBF9"/>
  </g>
</svg>`,

  'muse-showcase.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCECE8"/><stop offset="100%" stop-color="#FAF8F4"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#1C1917" flood-opacity="0.12"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="108" y="138" width="504" height="444" rx="40" fill="#FFFFFF"/>
    <circle cx="192" cy="222" r="34" fill="#1C1917"/>
    <rect x="248" y="200" width="180" height="22" rx="11" fill="#1C1917" opacity="0.85"/>
    <rect x="248" y="234" width="120" height="16" rx="8" fill="#D5CEC4"/>
    <rect x="158" y="294" width="404" height="176" rx="26" fill="#FAF4EE"/>
    <circle cx="360" cy="382" r="46" fill="#E25437"/>
    <polygon points="346,358 346,406 388,382" fill="#FFF"/>
    <rect x="158" y="502" width="144" height="36" rx="18" fill="#FCECE8"/>
    <rect x="318" y="502" width="110" height="36" rx="18" fill="#E6F2ED"/>
  </g>
</svg>`,
};

for (const [name, content] of Object.entries(svgs)) {
  fs.writeFileSync(path.join(OUT, name), content, 'utf8');
}
console.log(`Generated ${Object.keys(svgs).length} Threads Space SVG covers.`);
