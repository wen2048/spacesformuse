// Generates 13 warm editorial SVG covers matching the site's pastel gallery aesthetic
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '..', '..', 'public', 'assets', 'spaces');
fs.mkdirSync(OUT, { recursive: true });

const svgs = {
  'idol-voice.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 960">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F7F1FC"/><stop offset="100%" stop-color="#FCECE8"/></linearGradient>
    <radialGradient id="halo" cx="50%" cy="42%" r="44%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/><stop offset="100%" stop-color="#E4D9F7" stop-opacity="0"/></radialGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#564AA8" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="960" fill="url(#bg)"/>
  <circle cx="360" cy="400" r="300" fill="url(#halo)"/>
  <circle cx="360" cy="400" r="215" fill="none" stroke="#8D6CC9" stroke-opacity="0.18" stroke-width="2" stroke-dasharray="6 10"/>
  <circle cx="360" cy="400" r="165" fill="none" stroke="#E25437" stroke-opacity="0.2" stroke-width="2"/>
  <g filter="url(#s)">
    <rect x="290" y="255" width="140" height="225" rx="70" fill="#FFFDF9"/>
    <rect x="308" y="275" width="104" height="122" rx="52" fill="#E8DFF8"/>
    <path d="M320 315 h80 M320 335 h80 M320 355 h80" stroke="#8D6CC9" stroke-width="5" stroke-linecap="round" stroke-opacity="0.55"/>
    <rect x="348" y="480" width="24" height="92" rx="12" fill="#C9B8EB"/>
    <rect x="275" y="562" width="170" height="26" rx="13" fill="#8D6CC9"/>
  </g>
  <g filter="url(#s)">
    <rect x="118" y="640" width="230" height="150" rx="22" fill="#FFFFFF" transform="rotate(-7 233 715)"/>
    <rect x="148" y="672" width="130" height="16" rx="8" fill="#F4C7D8" transform="rotate(-7 233 715)"/>
    <rect x="148" y="704" width="168" height="12" rx="6" fill="#EAE4F5" transform="rotate(-7 233 715)"/>
    <rect x="148" y="728" width="120" height="12" rx="6" fill="#EAE4F5" transform="rotate(-7 233 715)"/>
  </g>
  <g filter="url(#s)">
    <rect x="372" y="660" width="230" height="145" rx="22" fill="#FFF8F3" transform="rotate(6 487 732)"/>
    <path d="M415 735 q20 -35 40 0 t40 0 t40 0" fill="none" stroke="#E25437" stroke-width="6" stroke-linecap="round" transform="rotate(6 487 732)"/>
  </g>
  <path d="M560 220 l10 24 24 10 -24 10 -10 24 -10 -24 -24 -10 24 -10z" fill="#E25437" opacity="0.65"/>
  <path d="M165 280 l8 18 18 8 -18 8 -8 18 -8 -18 -18 -8 18 -8z" fill="#8D6CC9" opacity="0.6"/>
  <circle cx="520" cy="510" r="14" fill="#F4B6C2"/>
  <circle cx="195" cy="480" r="10" fill="#B8E0D2"/>
</svg>`,

  'kawaii-korean.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF5D8"/><stop offset="100%" stop-color="#FDE9F0"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#B8426D" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <rect x="74" y="96" width="572" height="528" rx="44" fill="#FFFDF9" opacity="0.92" filter="url(#s)"/>
  <rect x="118" y="150" width="210" height="250" rx="28" fill="#FCE2EC"/>
  <circle cx="223" cy="245" r="56" fill="#FFFDF9"/>
  <ellipse cx="196" cy="182" rx="18" ry="42" fill="#FFFDF9" transform="rotate(-10 196 182)"/>
  <ellipse cx="250" cy="182" rx="18" ry="42" fill="#FFFDF9" transform="rotate(10 250 182)"/>
  <circle cx="204" cy="242" r="6" fill="#3D312E"/><circle cx="242" cy="242" r="6" fill="#3D312E"/>
  <ellipse cx="192" cy="260" rx="11" ry="6" fill="#F6AEC6"/><ellipse cx="254" cy="260" rx="11" ry="6" fill="#F6AEC6"/>
  <path d="M214 258 q9 8 18 0" fill="none" stroke="#3D312E" stroke-width="4" stroke-linecap="round"/>
  <rect x="366" y="150" width="236" height="114" rx="24" fill="#E8F4EE"/>
  <rect x="394" y="182" width="128" height="16" rx="8" fill="#63B291" opacity="0.7"/>
  <rect x="394" y="212" width="176" height="12" rx="6" fill="#A6D5C0"/>
  <rect x="366" y="286" width="236" height="114" rx="24" fill="#EDEBF9"/>
  <rect x="394" y="318" width="142" height="16" rx="8" fill="#8D6CC9" opacity="0.7"/>
  <rect x="394" y="348" width="160" height="12" rx="6" fill="#C4B9E8"/>
  <rect x="118" y="430" width="484" height="134" rx="28" fill="#FFF7E0"/>
  <circle cx="176" cy="497" r="24" fill="#F6C453"/>
  <circle cx="244" cy="497" r="24" fill="#F29CB4"/>
  <circle cx="312" cy="497" r="24" fill="#8CCEB4"/>
  <circle cx="380" cy="497" r="24" fill="#A89EE8"/>
  <circle cx="448" cy="497" r="24" fill="#F6C453" opacity="0.5"/>
  <circle cx="516" cy="497" r="24" fill="#EFEAE1"/>
  <path d="M580 118 l10 20 20 10 -20 10 -10 20 -10 -20 -20 -10 20 -10z" fill="#F6A2BA"/>
</svg>`,

  'guitar-studio.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 960">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FAF3E8"/><stop offset="100%" stop-color="#EFE4D2"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#5C442C" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="960" fill="url(#bg)"/>
  <circle cx="540" cy="210" r="145" fill="#FFF8DC" opacity="0.9"/>
  <rect x="0" y="720" width="720" height="240" fill="#E3D3BA"/>
  <g transform="rotate(-14 360 520)" filter="url(#s)">
    <rect x="336" y="120" width="48" height="310" rx="14" fill="#8A5A36"/>
    <rect x="322" y="88" width="76" height="62" rx="14" fill="#6F4426"/>
    <circle cx="360" cy="510" r="115" fill="#D59B62"/>
    <circle cx="360" cy="675" r="158" fill="#C9884F"/>
    <circle cx="360" cy="542" r="46" fill="#4A2D18"/>
    <circle cx="360" cy="542" r="56" fill="none" stroke="#F6E5C6" stroke-width="5"/>
    <rect x="298" y="695" width="124" height="22" rx="8" fill="#5A371E"/>
    <path d="M342 110 V705 M351 110 V705 M360 110 V705 M369 110 V705 M378 110 V705" stroke="#FFF4DC" stroke-width="2" stroke-opacity="0.8"/>
  </g>
  <ellipse cx="185" cy="785" rx="95" ry="42" fill="#87B09C" filter="url(#s)"/>
  <circle cx="565" cy="755" r="46" fill="#2D6A54" opacity="0.22"/>
  <path d="M565 770 q-35 -60 0 -120 q35 60 0 120z" fill="#3D7A64" opacity="0.72"/>
  <path d="M565 770 q-55 -40 -48 -100 q55 24 48 100z" fill="#53997E" opacity="0.72"/>
  <path d="M565 770 q55 -40 48 -100 q-55 24 -48 100z" fill="#2D6A54" opacity="0.7"/>
</svg>`,

  'braces-diary.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E7F6F1"/><stop offset="100%" stop-color="#FFF9F0"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#2D6A54" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <circle cx="170" cy="180" r="34" fill="#FFFFFF" opacity="0.85"/>
  <circle cx="220" cy="130" r="18" fill="#BFE7D8"/>
  <circle cx="560" cy="210" r="44" fill="#FFFFFF" opacity="0.8"/>
  <circle cx="520" cy="145" r="15" fill="#FDE1D8"/>
  <circle cx="575" cy="490" r="26" fill="#D4F0E5"/>
  <g filter="url(#s)">
    <path d="M220 390 C220 270 300 225 360 225 C420 225 500 270 500 390 C500 495 438 545 360 545 C282 545 220 495 220 390 Z" fill="#FFFDF9"/>
    <circle cx="315" cy="360" r="12" fill="#2A2624"/>
    <circle cx="405" cy="360" r="12" fill="#2A2624"/>
    <ellipse cx="282" cy="396" rx="22" ry="12" fill="#FAD2CE"/>
    <ellipse cx="438" cy="396" rx="22" ry="12" fill="#FAD2CE"/>
    <path d="M318 415 Q360 458 402 415" fill="none" stroke="#2A2624" stroke-width="7" stroke-linecap="round"/>
  </g>
  <g transform="rotate(-32 515 390)" filter="url(#s)">
    <rect x="465" y="260" width="24" height="250" rx="12" fill="#5CB797"/>
    <rect x="444" y="248" width="44" height="58" rx="10" fill="#FFFFFF"/>
  </g>
  <path d="M165 460 l10 24 24 10 -24 10 -10 24 -10 -24 -24 -10 24 -10z" fill="#5CB797"/>
  <path d="M560 320 l8 18 18 8 -18 8 -8 18 -8 -18 -18 -8 18 -8z" fill="#F2B84B"/>
</svg>`,

  'prompt-studio.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F6F2EC"/><stop offset="100%" stop-color="#EFE8FC"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#3E355C" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="540" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="64" y="56" width="190" height="220" rx="14" fill="#FFFFFF" transform="rotate(-5 159 166)"/>
    <rect x="82" y="74" width="154" height="148" rx="8" fill="#FADCD4" transform="rotate(-5 159 166)"/>
    <circle cx="158" cy="142" r="42" fill="#E87A64" opacity="0.7" transform="rotate(-5 159 166)"/>
    <circle cx="159" cy="64" r="9" fill="#C49B63"/>
  </g>
  <g filter="url(#s)">
    <rect x="274" y="70" width="186" height="218" rx="14" fill="#FFFFFF" transform="rotate(3 367 179)"/>
    <rect x="292" y="88" width="150" height="146" rx="8" fill="#D9ECE4" transform="rotate(3 367 179)"/>
    <path d="M300 220 L352 140 L404 196 L434 156 L440 230 H300 Z" fill="#3D7A64" opacity="0.7" transform="rotate(3 367 179)"/>
    <circle cx="367" cy="76" r="9" fill="#C49B63"/>
  </g>
  <g filter="url(#s)">
    <rect x="478" y="64" width="184" height="214" rx="14" fill="#FFFFFF" transform="rotate(-4 570 171)"/>
    <rect x="496" y="82" width="148" height="144" rx="8" fill="#E3DDF9" transform="rotate(-4 570 171)"/>
    <circle cx="570" cy="150" r="44" fill="#7D6EC9" opacity="0.6" transform="rotate(-4 570 171)"/>
    <circle cx="570" cy="70" r="9" fill="#C49B63"/>
  </g>
  <g filter="url(#s)">
    <rect x="92" y="316" width="536" height="160" rx="26" fill="#FFFFFF"/>
    <rect x="128" y="352" width="190" height="18" rx="9" fill="#564AA8" opacity="0.75"/>
    <rect x="128" y="388" width="380" height="14" rx="7" fill="#E8E3DC"/>
    <rect x="128" y="418" width="310" height="14" rx="7" fill="#E8E3DC"/>
    <rect x="526" y="366" width="68" height="62" rx="16" fill="#E25437"/>
  </g>
</svg>`,

  'doujin-sales.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF7E8"/><stop offset="100%" stop-color="#FDEEE8"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#8A5A1A" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="540" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="78" y="92" width="150" height="205" rx="14" fill="#F8C8D4" transform="rotate(-10 153 194)"/>
    <rect x="130" y="82" width="156" height="210" rx="14" fill="#BFE2D2" transform="rotate(4 208 187)"/>
    <rect x="180" y="100" width="150" height="200" rx="14" fill="#D9D2F6" transform="rotate(12 255 200)"/>
  </g>
  <g filter="url(#s)">
    <rect x="338" y="138" width="316" height="278" rx="28" fill="#FFFFFF"/>
    <rect x="380" y="294" width="44" height="84" rx="10" fill="#F4B266"/>
    <rect x="444" y="246" width="44" height="132" rx="10" fill="#E25437"/>
    <rect x="508" y="274" width="44" height="104" rx="10" fill="#63B291"/>
    <rect x="572" y="198" width="44" height="180" rx="10" fill="#6D5FC7"/>
  </g>
  <circle cx="136" cy="402" r="28" fill="#F6C453" filter="url(#s)"/>
  <circle cx="206" cy="422" r="22" fill="#E25437" filter="url(#s)"/>
  <circle cx="268" cy="396" r="26" fill="#63B291" filter="url(#s)"/>
</svg>`,

  'apartment-hunter.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 960">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E7F1F8"/><stop offset="100%" stop-color="#FAF8F4"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#25638A" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="960" fill="url(#bg)"/>
  <g filter="url(#s)">
    <path d="M360 140 C300 140 258 184 258 242 C258 318 360 400 360 400 C360 400 462 318 462 242 C462 184 420 140 360 140 Z" fill="#E25437"/>
    <circle cx="360" cy="242" r="38" fill="#FFFDF9"/>
  </g>
  <g filter="url(#s)">
    <rect x="130" y="450" width="460" height="350" rx="28" fill="#FFFDF9"/>
    <path d="M110 470 L360 328 L610 470 Z" fill="#5D92B2" opacity="0.22"/>
    <rect x="176" y="502" width="160" height="175" rx="18" fill="#D4EAF6"/>
    <line x1="256" y1="502" x2="256" y2="677" stroke="#FFFDF9" stroke-width="8"/>
    <line x1="176" y1="590" x2="336" y2="590" stroke="#FFFDF9" stroke-width="8"/>
    <rect x="378" y="610" width="164" height="82" rx="18" fill="#D4E8DF"/>
    <rect x="378" y="514" width="164" height="62" rx="14" fill="#F8E2C8"/>
    <rect x="176" y="710" width="366" height="24" rx="12" fill="#E8E3DC"/>
    <circle cx="496" cy="488" r="28" fill="#4E9676"/>
  </g>
</svg>`,

  'shopping-hub.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 960">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FDF2F5"/><stop offset="100%" stop-color="#FAF5EC"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#B8426D" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="960" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="120" y="130" width="220" height="260" rx="28" fill="#FFFFFF"/>
    <rect x="150" y="160" width="160" height="150" rx="20" fill="#F9DCE5"/>
    <path d="M198 242 a32 32 0 1 1 64 0" fill="none" stroke="#B8426D" stroke-width="10" stroke-linecap="round"/>
    <rect x="180" y="236" width="100" height="66" rx="16" fill="#E89CB4"/>
    <rect x="380" y="180" width="220" height="250" rx="28" fill="#FFFFFF"/>
    <rect x="410" y="210" width="160" height="140" rx="20" fill="#E6F2ED"/>
    <circle cx="490" cy="280" r="42" fill="#D59B62" opacity="0.7"/>
    <rect x="150" y="450" width="420" height="330" rx="34" fill="#FFFFFF"/>
    <circle cx="290" cy="605" r="78" fill="#FCE5D8"/>
    <circle cx="450" cy="585" r="62" fill="#EAE4F8"/>
    <circle cx="445" cy="692" r="44" fill="#D4F0E5"/>
  </g>
  <path d="M542 132 c-10 -20 -40 -14 -40 12 0 22 40 44 40 44 s40 -22 40 -44 c0 -26 -30 -32 -40 -12z" fill="#E25437" filter="url(#s)"/>
</svg>`,

  'inspiration-vault.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EDF5F1"/><stop offset="100%" stop-color="#FAF6EE"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#2D6A54" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="96" y="106" width="275" height="310" rx="18" fill="#FFFFFF" transform="rotate(-7 233 261)"/>
    <rect x="122" y="132" width="223" height="205" rx="12" fill="#D6ECF5" transform="rotate(-7 233 261)"/>
    <circle cx="234" cy="212" r="48" fill="#FFF3C4" transform="rotate(-7 233 261)"/>
    <rect x="150" y="96" width="90" height="28" rx="6" fill="#F6C8D3" opacity="0.85" transform="rotate(-12 195 110)"/>
  </g>
  <g filter="url(#s)">
    <rect x="330" y="210" width="290" height="330" rx="18" fill="#FFFFFF" transform="rotate(6 475 375)"/>
    <rect x="356" y="236" width="238" height="222" rx="12" fill="#DFF0E8" transform="rotate(6 475 375)"/>
    <path d="M405 420 q60 -130 140 -120 q-20 110 -140 120z" fill="#3D7A64" opacity="0.75" transform="rotate(6 475 375)"/>
    <rect x="425" y="196" width="92" height="28" rx="6" fill="#E8D8A4" opacity="0.9" transform="rotate(14 471 210)"/>
  </g>
  <rect x="130" y="510" width="210" height="100" rx="18" fill="#FFFDF9" filter="url(#s)"/>
  <circle cx="176" cy="560" r="20" fill="#E25437" opacity="0.75"/>
  <circle cx="234" cy="560" r="20" fill="#63B291" opacity="0.75"/>
  <circle cx="292" cy="560" r="20" fill="#7D6EC9" opacity="0.75"/>
</svg>`,

  'social-assistant.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EBF3F9"/><stop offset="100%" stop-color="#FAF8F4"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#25638A" flood-opacity="0.14"/></filter>
  </defs>
  <rect width="720" height="540" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="92" y="110" width="320" height="118" rx="44" fill="#FFFFFF"/>
    <circle cx="152" cy="169" r="24" fill="#E25437" opacity="0.82"/>
    <rect x="196" y="150" width="160" height="14" rx="7" fill="#D5CEC4"/>
    <rect x="196" y="176" width="110" height="12" rx="6" fill="#E8E3DC"/>
  </g>
  <g filter="url(#s)">
    <rect x="308" y="218" width="322" height="118" rx="44" fill="#E6F2ED"/>
    <circle cx="368" cy="277" r="24" fill="#2D6A54" opacity="0.85"/>
    <rect x="412" y="258" width="160" height="14" rx="7" fill="#8DC3AE"/>
    <rect x="412" y="284" width="125" height="12" rx="6" fill="#B5D8C9"/>
  </g>
  <g filter="url(#s)">
    <rect x="128" y="330" width="340" height="118" rx="44" fill="#EDEBF9"/>
    <circle cx="188" cy="389" r="24" fill="#564AA8" opacity="0.85"/>
    <rect x="232" y="370" width="176" height="14" rx="7" fill="#B4A9E2"/>
    <rect x="232" y="396" width="130" height="12" rx="6" fill="#CEC6EC"/>
  </g>
</svg>`,

  'racing-world.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BEE3F2"/><stop offset="65%" stop-color="#FCE8CE"/><stop offset="100%" stop-color="#F9C5A8"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#8A3E2A" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="540" fill="url(#sky)"/>
  <circle cx="520" cy="180" r="74" fill="#FFF3D4" opacity="0.9"/>
  <path d="M0 320 Q180 230 360 310 T720 290 V540 H0 Z" fill="#6BB3C4"/>
  <path d="M0 365 Q240 270 460 365 T720 350 V540 H0 Z" fill="#82C49A"/>
  <path d="M80 540 C160 400 320 385 520 540 Z" fill="#F2ECE2"/>
  <path d="M235 540 C285 450 365 445 435 540" fill="none" stroke="#E2B272" stroke-width="5" stroke-dasharray="16 14"/>
  <g filter="url(#s)">
    <rect x="260" y="370" width="160" height="62" rx="22" fill="#E25437"/>
    <path d="M294 374 L318 332 H374 L394 374 Z" fill="#FDECE8"/>
    <circle cx="298" cy="434" r="24" fill="#2A2624"/><circle cx="386" cy="434" r="24" fill="#2A2624"/>
    <circle cx="298" cy="434" r="9" fill="#FAF8F4"/><circle cx="386" cy="434" r="9" fill="#FAF8F4"/>
  </g>
  <rect x="115" y="190" width="32" height="120" rx="8" fill="#FFFDF9"/>
  <rect x="115" y="218" width="32" height="22" fill="#E25437"/>
  <polygon points="109,192 131,158 153,192" fill="#E25437"/>
</svg>`,

  'slot-mascot.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCE8EF"/><stop offset="100%" stop-color="#FFF6D8"/></linearGradient>
    <filter id="s" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#B8426D" flood-opacity="0.16"/></filter>
  </defs>
  <rect width="720" height="720" fill="url(#bg)"/>
  <g filter="url(#s)">
    <rect x="130" y="160" width="440" height="410" rx="58" fill="#FFFDF9"/>
    <rect x="174" y="232" width="352" height="190" rx="28" fill="#FDECF1"/>
    <rect x="196" y="254" width="94" height="146" rx="18" fill="#FFFFFF"/>
    <rect x="303" y="254" width="94" height="146" rx="18" fill="#FFFFFF"/>
    <rect x="410" y="254" width="94" height="146" rx="18" fill="#FFFFFF"/>
    <path d="M243 292 l11 24 25 4 -18 18 4 25 -22 -12 -22 12 4 -25 -18 -18 25 -4z" fill="#F4B23E"/>
    <circle cx="350" cy="330" r="28" fill="#E25437"/>
    <path d="M350 296 l-8 -12 h16z" fill="#4E9676"/>
    <circle cx="445" cy="316" r="14" fill="#5CB797"/><circle cx="469" cy="316" r="14" fill="#5CB797"/>
    <circle cx="445" cy="340" r="14" fill="#5CB797"/><circle cx="469" cy="340" r="14" fill="#5CB797"/>
    <rect x="260" y="472" width="180" height="44" rx="22" fill="#E892B0"/>
    <rect x="568" y="280" width="22" height="150" rx="11" fill="#E8C9CE"/>
    <circle cx="579" cy="264" r="32" fill="#E25437"/>
  </g>
</svg>`,

  'interactive-muse.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 960">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCECE8"/><stop offset="55%" stop-color="#FAF8F4"/><stop offset="100%" stop-color="#E6F2ED"/></linearGradient>
    <radialGradient id="orb" cx="38%" cy="32%" r="60%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="55%" stop-color="#FFDCD2"/><stop offset="100%" stop-color="#EE9C8A"/></radialGradient>
    <filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="22" stdDeviation="24" flood-color="#E25437" flood-opacity="0.18"/></filter>
  </defs>
  <rect width="720" height="960" fill="url(#bg)"/>
  <circle cx="360" cy="400" r="240" fill="#FFFFFF" opacity="0.5"/>
  <circle cx="360" cy="400" r="190" fill="none" stroke="#E25437" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="8 12"/>
  <g filter="url(#s)">
    <circle cx="360" cy="400" r="138" fill="url(#orb)"/>
    <circle cx="318" cy="390" r="11" fill="#3D2B27"/>
    <path d="M388 390 q14 -16 28 0" fill="none" stroke="#3D2B27" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="292" cy="422" rx="18" ry="10" fill="#F48B80" opacity="0.45"/>
    <ellipse cx="428" cy="422" rx="18" ry="10" fill="#F48B80" opacity="0.45"/>
    <path d="M342 430 q18 16 36 0" fill="none" stroke="#3D2B27" stroke-width="6" stroke-linecap="round"/>
  </g>
  <rect x="260" y="640" width="200" height="140" rx="28" fill="#D59B62" opacity="0.85" filter="url(#s)"/>
  <path d="M360 640 q-65 -70 -50 -140 q70 30 50 140z" fill="#3D7A64" opacity="0.85"/>
  <path d="M360 640 q65 -70 50 -140 q-70 30 -50 140z" fill="#5CB797" opacity="0.85"/>
</svg>`,
};

for (const [name, content] of Object.entries(svgs)) {
  fs.writeFileSync(path.join(OUT, name), content, 'utf8');
}
console.log(`Generated ${Object.keys(svgs).length} editorial SVG covers in ${OUT}`);
