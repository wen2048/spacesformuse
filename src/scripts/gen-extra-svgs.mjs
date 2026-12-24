// Generates 13 cohesive editorial SVG covers for newly added GitHub Spaces & Originals
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '..', '..', 'public', 'assets', 'spaces');
fs.mkdirSync(OUT, { recursive: true });

const svgs = {
  'mina-room.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 960">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FDF0F4"/><stop offset="100%" stop-color="#F7EFE4"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#B8426D" flood-opacity="0.15"/></filter>
  </defs>
  <rect width="720" height="960" fill="url(#bg)"/>
  <rect x="90" y="130" width="540" height="690" rx="44" fill="#FFFDF9" filter="url(#s)"/>
  <rect x="135" y="185" width="230" height="310" rx="28" fill="#E8F3F8"/>
  <circle cx="290" cy="260" r="36" fill="#FFF3C4"/>
  <path d="M135 420 Q250 385 365 420 V495 H135 Z" fill="#C9E4D8"/>
  <rect x="400" y="185" width="185" height="400" rx="28" fill="#FBE5EC"/>
  <line x1="425" y1="245" x2="560" y2="245" stroke="#B8426D" stroke-width="6" stroke-linecap="round"/>
  <rect x="436" y="255" width="46" height="96" rx="16" fill="#E88DA8"/>
  <rect x="498" y="255" width="46" height="106" rx="16" fill="#A69CEB"/>
  <rect x="436" y="400" width="46" height="96" rx="16" fill="#63B291"/>
  <rect x="498" y="400" width="46" height="86" rx="16" fill="#F4B266"/>
  <circle cx="250" cy="650" r="88" fill="#FCE5EE"/>
  <rect x="180" y="615" width="140" height="120" rx="26" fill="#E88DA8" opacity="0.25"/>
  <rect x="400" y="625" width="185" height="125" rx="26" fill="#F2ECE2"/>
  <circle cx="458" cy="688" r="24" fill="#B8426D" opacity="0.75"/>
  <circle cx="525" cy="688" r="24" fill="#E25437" opacity="0.65"/>
</svg>`,

  'sokoban-99.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF5DE"/><stop offset="100%" stop-color="#F5EAD8"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#8A5A1A" flood-opacity="0.18"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <g filter="url(#s)" transform="translate(100,100)">
    <rect width="520" height="520" rx="40" fill="#6E5341"/>
    <rect x="40" y="40" width="440" height="440" rx="20" fill="#EAE0CE"/>
    <g fill="#D5C6AE">
      <rect x="40" y="40" width="110" height="110"/><rect x="260" y="40" width="110" height="110"/>
      <rect x="150" y="150" width="110" height="110"/><rect x="370" y="150" width="110" height="110"/>
      <rect x="40" y="260" width="110" height="110"/><rect x="260" y="260" width="110" height="110"/>
      <rect x="150" y="370" width="110" height="110"/><rect x="370" y="370" width="110" height="110"/>
    </g>
    <rect x="166" y="166" width="78" height="78" rx="14" fill="#D59B4E" stroke="#8C5D23" stroke-width="6"/>
    <line x1="176" y1="176" x2="234" y2="234" stroke="#8C5D23" stroke-width="5"/>
    <rect x="276" y="276" width="78" height="78" rx="14" fill="#E25437" stroke="#9C311B" stroke-width="6"/>
    <circle cx="425" cy="205" r="24" fill="#5CB797" opacity="0.8"/>
    <circle cx="95" cy="315" r="24" fill="#5CB797" opacity="0.8"/>
    <circle cx="205" cy="425" r="32" fill="#564AA8"/>
    <circle cx="195" cy="418" r="5" fill="#FFF"/><circle cx="215" cy="418" r="5" fill="#FFF"/>
  </g>
</svg>`,

  'xiangqi-chess.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D9EFE2"/><stop offset="100%" stop-color="#F6ECD6"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#5C3B22" flood-opacity="0.22"/></filter>
  </defs>
  <rect width="720" height="540" fill="url(#bg)"/>
  <rect x="64" y="48" width="592" height="444" rx="28" fill="#E8C99B" stroke="#8F5E34" stroke-width="10" filter="url(#s)"/>
  <rect x="88" y="238" width="544" height="64" fill="#77B8DE" opacity="0.55"/>
  <g stroke="#8F5E34" stroke-width="3" opacity="0.65">
    <line x1="120" y1="90" x2="600" y2="90"/><line x1="120" y1="164" x2="600" y2="164"/>
    <line x1="120" y1="238" x2="600" y2="238"/><line x1="120" y1="302" x2="600" y2="302"/>
    <line x1="120" y1="376" x2="600" y2="376"/><line x1="120" y1="450" x2="600" y2="450"/>
    <line x1="160" y1="90" x2="160" y2="450"/><line x1="260" y1="90" x2="260" y2="450"/>
    <line x1="360" y1="90" x2="360" y2="450"/><line x1="460" y1="90" x2="460" y2="450"/>
    <line x1="560" y1="90" x2="560" y2="450"/>
  </g>
  <g filter="url(#s)">
    <circle cx="260" cy="164" r="38" fill="#FFFDF9" stroke="#25638A" stroke-width="7"/>
    <circle cx="460" cy="164" r="38" fill="#FFFDF9" stroke="#25638A" stroke-width="7"/>
    <circle cx="360" cy="376" r="42" fill="#FFFDF9" stroke="#E25437" stroke-width="8"/>
    <circle cx="160" cy="376" r="36" fill="#FFFDF9" stroke="#E25437" stroke-width="7"/>
    <circle cx="560" cy="376" r="36" fill="#FFFDF9" stroke="#E25437" stroke-width="7"/>
    <ellipse cx="360" cy="164" rx="28" ry="12" fill="none" stroke="#E25437" stroke-width="5"/>
  </g>
  <path d="M352 248 l8 20 20 8 -20 8 -8 20 -8 -20 -20 -8 20 -8z" fill="#F4B23E"/>
</svg>`,

  'yt-dlp-space.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E6F1F8"/><stop offset="100%" stop-color="#FAF8F4"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#25638A" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="540" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="110" y="96" width="500" height="250" rx="34" fill="#FFFFFF"/>
    <rect x="148" y="132" width="220" height="178" rx="22" fill="#E8F1F7"/>
    <polygon points="240,188 240,254 294,221" fill="#E25437"/>
    <rect x="396" y="152" width="174" height="18" rx="9" fill="#25638A" opacity="0.75"/>
    <rect x="396" y="190" width="132" height="14" rx="7" fill="#D4DCE3"/>
    <rect x="396" y="232" width="84" height="40" rx="20" fill="#E6F2ED"/>
    <rect x="492" y="232" width="78" height="40" rx="20" fill="#FCECE8"/>
    <rect x="148" y="382" width="424" height="72" rx="36" fill="#FFFFFF"/>
    <rect x="176" y="408" width="280" height="20" rx="10" fill="#E6F1F8"/>
    <rect x="176" y="408" width="190" height="20" rx="10" fill="#25638A"/>
    <circle cx="516" cy="418" r="24" fill="#25638A"/>
    <path d="M516 406 v20 m-8 -8 l8 8 8 -8" stroke="#FFF" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`,

  'ffmpeg-space.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E6F2ED"/><stop offset="100%" stop-color="#FAF6EE"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#2D6A54" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="540" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="78" y="138" width="190" height="220" rx="28" fill="#FFFFFF"/>
    <rect x="108" y="172" width="130" height="96" rx="18" fill="#D5EBE1"/>
    <circle cx="173" cy="220" r="26" fill="#2D6A54" opacity="0.75"/>
    <rect x="114" y="294" width="118" height="22" rx="11" fill="#EFEAE1"/>
    <circle cx="360" cy="248" r="46" fill="#2D6A54"/>
    <path d="M342 248 h36 m-12 -12 l12 12 -12 12" fill="none" stroke="#FFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="452" y="138" width="190" height="220" rx="28" fill="#FFFFFF"/>
    <rect x="482" y="172" width="130" height="96" rx="18" fill="#FCECE8"/>
    <path d="M512 232 q15 -34 30 0 t30 0 t30 0" fill="none" stroke="#E25437" stroke-width="6" stroke-linecap="round"/>
    <rect x="488" y="294" width="118" height="22" rx="11" fill="#FDECE8"/>
  </g>
  <rect x="150" y="400" width="420" height="52" rx="26" fill="#FFFFFF" filter="url(#s)"/>
  <circle cx="206" cy="426" r="12" fill="#2D6A54"/><circle cx="268" cy="426" r="12" fill="#E25437"/>
  <circle cx="330" cy="426" r="12" fill="#564AA8"/><circle cx="392" cy="426" r="12" fill="#C47F16"/>
  <circle cx="454" cy="426" r="12" fill="#25638A"/><circle cx="516" cy="426" r="12" fill="#B8426D"/>
</svg>`,

  'muse-dashboard.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EDEBF9"/><stop offset="100%" stop-color="#FAF8F4"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#564AA8" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="540" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="76" y="78" width="568" height="384" rx="34" fill="#FFFFFF"/>
    <rect x="112" y="114" width="150" height="312" rx="22" fill="#F4F2FA"/>
    <circle cx="152" cy="156" r="16" fill="#564AA8"/><rect x="180" y="148" width="60" height="16" rx="8" fill="#D5CEF0"/>
    <rect x="132" y="200" width="110" height="18" rx="9" fill="#564AA8" opacity="0.22"/>
    <rect x="132" y="236" width="110" height="18" rx="9" fill="#E6E1F4"/>
    <rect x="132" y="272" width="110" height="18" rx="9" fill="#E6E1F4"/>
    <rect x="290" y="114" width="154" height="122" rx="22" fill="#FCECE8"/>
    <rect x="462" y="114" width="146" height="122" rx="22" fill="#E6F2ED"/>
    <rect x="290" y="256" width="318" height="170" rx="22" fill="#FAF8F4"/>
    <rect x="322" y="346" width="36" height="54" rx="8" fill="#564AA8"/>
    <rect x="374" y="318" width="36" height="82" rx="8" fill="#8D6CC9"/>
    <rect x="426" y="294" width="36" height="106" rx="8" fill="#E25437"/>
    <rect x="478" y="330" width="36" height="70" rx="8" fill="#63B291"/>
    <rect x="530" y="286" width="36" height="114" rx="8" fill="#C47F16"/>
  </g>
</svg>`,

  'recipe-book.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 960">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCECE8"/><stop offset="100%" stop-color="#FFF7E2"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#E25437" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="960" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="112" y="138" width="496" height="684" rx="38" fill="#FFFDF9"/>
    <rect x="156" y="184" width="408" height="270" rx="26" fill="#FBE5D8"/>
    <circle cx="360" cy="322" r="96" fill="#FFFDF9"/>
    <circle cx="360" cy="322" r="76" fill="#F7C97E"/>
    <circle cx="332" cy="304" r="22" fill="#E25437"/>
    <circle cx="394" cy="336" r="18" fill="#4E9676"/>
    <circle cx="352" cy="356" r="16" fill="#FFF"/>
    <rect x="156" y="492" width="236" height="26" rx="13" fill="#E25437" opacity="0.8"/>
    <rect x="156" y="544" width="408" height="16" rx="8" fill="#EAE2D6"/>
    <rect x="156" y="582" width="350" height="16" rx="8" fill="#EAE2D6"/>
    <rect x="156" y="620" width="380" height="16" rx="8" fill="#EAE2D6"/>
    <rect x="156" y="688" width="124" height="58" rx="18" fill="#E6F2ED"/>
    <rect x="298" y="688" width="124" height="58" rx="18" fill="#FCF2DE"/>
    <rect x="440" y="688" width="124" height="58" rx="18" fill="#EDEBF9"/>
  </g>
</svg>`,

  'async-jobs.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EDEBF9"/><stop offset="100%" stop-color="#E6F1F8"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#564AA8" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="540" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="64" y="160" width="150" height="220" rx="28" fill="#FFFFFF"/>
    <ellipse cx="139" cy="212" rx="46" ry="18" fill="#564AA8"/>
    <rect x="93" y="212" width="92" height="106" fill="#564AA8" opacity="0.22"/>
    <ellipse cx="139" cy="318" rx="46" ry="18" fill="#564AA8" opacity="0.4"/>
    <path d="M228 270 h48" stroke="#564AA8" stroke-width="6" stroke-dasharray="8 8" stroke-linecap="round"/>
    <rect x="288" y="130" width="144" height="80" rx="20" fill="#FFFDF9"/>
    <rect x="288" y="230" width="144" height="80" rx="20" fill="#FCF2DE"/>
    <rect x="288" y="330" width="144" height="80" rx="20" fill="#E6F2ED"/>
    <circle cx="326" cy="170" r="14" fill="#564AA8"/>
    <circle cx="326" cy="270" r="14" fill="#C47F16"/>
    <circle cx="326" cy="370" r="14" fill="#2D6A54"/>
    <path d="M446 270 h48" stroke="#2D6A54" stroke-width="6" stroke-linecap="round"/>
    <circle cx="574" cy="270" r="76" fill="#2D6A54"/>
    <path d="M542 270 l22 22 44 -48" fill="none" stroke="#FFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`,

  'video-replica.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCECE8"/><stop offset="100%" stop-color="#FCF2DE"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#E25437" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="540" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="92" y="96" width="536" height="310" rx="30" fill="#1C1917"/>
    <g stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2">
      <line x1="226" y1="96" x2="226" y2="406"/><line x1="360" y1="96" x2="360" y2="406"/><line x1="494" y1="96" x2="494" y2="406"/>
      <line x1="92" y1="199" x2="628" y2="199"/><line x1="92" y1="302" x2="628" y2="302"/>
    </g>
    <circle cx="360" cy="251" r="56" fill="#E25437"/>
    <polygon points="344,224 344,278 388,251" fill="#FFF"/>
    <rect x="92" y="428" width="536" height="44" rx="22" fill="#FFFFFF"/>
    <rect x="116" y="442" width="160" height="16" rx="8" fill="#E25437"/>
    <rect x="288" y="442" width="110" height="16" rx="8" fill="#C47F16"/>
    <rect x="410" y="442" width="194" height="16" rx="8" fill="#2D6A54"/>
  </g>
</svg>`,

  'space-blueprints.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E6F1F8"/><stop offset="100%" stop-color="#DCEBF5"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#25638A" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <g stroke="#25638A" stroke-opacity="0.12" stroke-width="2">
    <path d="M0 120 H720 M0 240 H720 M0 360 H720 M0 480 H720 M0 600 H720"/>
    <path d="M120 0 V720 M240 0 V720 M360 0 V720 M480 0 V720 M600 0 V720"/>
  </g>
  <g filter="url(#s)">
    <circle cx="360" cy="360" r="180" fill="#FFFFFF"/>
    <circle cx="360" cy="360" r="142" fill="#E6F1F8" stroke="#25638A" stroke-width="5" stroke-dasharray="10 8"/>
    <ellipse cx="360" cy="360" rx="68" ry="142" fill="none" stroke="#25638A" stroke-width="4"/>
    <line x1="218" y1="360" x2="502" y2="360" stroke="#25638A" stroke-width="4"/>
    <circle cx="152" cy="176" r="44" fill="#E25437"/>
    <circle cx="576" cy="196" r="38" fill="#C47F16"/>
    <circle cx="176" cy="548" r="38" fill="#2D6A54"/>
    <circle cx="560" cy="548" r="44" fill="#564AA8"/>
  </g>
</svg>`,

  'ops-skills.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E6F2ED"/><stop offset="100%" stop-color="#FAF8F4"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#2D6A54" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="540" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="76" y="88" width="176" height="164" rx="26" fill="#FFFFFF"/>
    <rect x="272" y="88" width="176" height="164" rx="26" fill="#FFFFFF"/>
    <rect x="468" y="88" width="176" height="164" rx="26" fill="#FFFFFF"/>
    <rect x="174" y="280" width="176" height="164" rx="26" fill="#FFFFFF"/>
    <rect x="370" y="280" width="176" height="164" rx="26" fill="#FFFFFF"/>
    <circle cx="164" cy="156" r="34" fill="#E25437" opacity="0.82"/>
    <circle cx="360" cy="156" r="34" fill="#2D6A54" opacity="0.82"/>
    <circle cx="556" cy="156" r="34" fill="#564AA8" opacity="0.82"/>
    <circle cx="262" cy="348" r="34" fill="#C47F16" opacity="0.82"/>
    <circle cx="458" cy="348" r="34" fill="#25638A" opacity="0.82"/>
    <rect x="116" y="208" width="96" height="14" rx="7" fill="#E8E3DC"/>
    <rect x="312" y="208" width="96" height="14" rx="7" fill="#E8E3DC"/>
    <rect x="508" y="208" width="96" height="14" rx="7" fill="#E8E3DC"/>
    <rect x="214" y="400" width="96" height="14" rx="7" fill="#E8E3DC"/>
    <rect x="410" y="400" width="96" height="14" rx="7" fill="#E8E3DC"/>
  </g>
</svg>`,

  'pomodoro-buddy.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCECE8"/><stop offset="100%" stop-color="#FFF8EA"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#E25437" flood-opacity="0.18"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <g filter="url(#s)">
    <circle cx="360" cy="360" r="218" fill="#FFFFFF"/>
    <circle cx="360" cy="360" r="184" fill="none" stroke="#F4DDD6" stroke-width="24"/>
    <circle cx="360" cy="360" r="184" fill="none" stroke="#E25437" stroke-width="24" stroke-linecap="round" stroke-dasharray="840 1200" transform="rotate(-90 360 360)"/>
    <circle cx="360" cy="356" r="96" fill="#FCECE8"/>
    <ellipse cx="360" cy="242" rx="46" ry="20" fill="#4E9676" transform="rotate(-18 360 242)"/>
    <circle cx="328" cy="346" r="11" fill="#2A221F"/>
    <circle cx="392" cy="346" r="11" fill="#2A221F"/>
    <ellipse cx="302" cy="374" rx="16" ry="9" fill="#F4A091"/>
    <ellipse cx="418" cy="374" rx="16" ry="9" fill="#F4A091"/>
    <path d="M338 386 q22 22 44 0" fill="none" stroke="#2A221F" stroke-width="6" stroke-linecap="round"/>
  </g>
</svg>`,

  'hangul-spark.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCE8EF"/><stop offset="100%" stop-color="#EDEBF9"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#B8426D" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="96" y="108" width="244" height="244" rx="40" fill="#FFFFFF" transform="rotate(-5 218 230)"/>
    <text x="218" y="266" text-anchor="middle" font-family="-apple-system, 'Apple SD Gothic Neo', sans-serif" font-size="112" font-weight="800" fill="#B8426D" transform="rotate(-5 218 230)">가</text>
    <rect x="382" y="138" width="240" height="240" rx="40" fill="#FFFFFF" transform="rotate(6 502 258)"/>
    <text x="502" y="294" text-anchor="middle" font-family="-apple-system, 'Apple SD Gothic Neo', sans-serif" font-size="112" font-weight="800" fill="#564AA8" transform="rotate(6 502 258)">나</text>
    <rect x="200" y="424" width="320" height="176" rx="34" fill="#FFFFFF"/>
    <circle cx="268" cy="512" r="24" fill="#F4B23E"/>
    <circle cx="332" cy="512" r="24" fill="#E88DA8"/>
    <circle cx="396" cy="512" r="24" fill="#63B291"/>
    <circle cx="460" cy="512" r="24" fill="#E8E3DC"/>
  </g>
</svg>`,
};

for (const [name, content] of Object.entries(svgs)) {
  fs.writeFileSync(path.join(OUT, name), content, 'utf8');
}
console.log(`Generated ${Object.keys(svgs).length} extra SVG covers.`);
