// ============================================================================
// MAIN ORCHESTRATOR — UI, Coverflow, Navigasi, Maskot SVG, & Animasi Scroll
// ============================================================================

(() => {
  function bootApp() {
  const ASSETS = window.ASSETS || {};
  const TOOLS_LIST = window.TOOLS_LIST || [];
  const PROJECTS_LIST = window.PROJECTS_LIST || [];

      const bgLayer = document.getElementById("parallax-bg-newspaper");
      if (bgLayer) bgLayer.style.backgroundImage = `url("${ASSETS.newspaper}")`;
      document.querySelectorAll("[data-asset]").forEach((img) => {
        const key = img.getAttribute("data-asset");
        if (ASSETS[key]) img.src = ASSETS[key];
      });
      const cvLink = document.getElementById("cv-download-link");
      if (cvLink) cvLink.href = ASSETS.cv;


      // 1. Render SplitText Hero Heading
      function initHeroHeading() {
        const el = document.getElementById("hero-split-heading");
        if (!el) return;
        const words = [
          { text: "Hi", hl: false },
          { text: "I'm", hl: false },
          { text: "Utsman", hl: true },
          { text: "Khuzaifi", hl: true },
          { text: "Abdillah", hl: true },
        ];
        el.innerHTML = words
          .map((w, i) => {
            const cls = w.hl
              ? "split-word bg-gradient-to-r from-white via-stone-200 to-stone-400 bg-clip-text text-transparent"
              : "split-word";
            return `<span class="${cls}" style="animation-delay:${i * 75}ms">${w.text}</span>`;
          })
          .join(" ");
      }


      // Classic 1919-1930 Rubber Hose Cast perched ON TOP of every Skill Card & Button
      // 8 Authentic 1920s-1930s Black & White Rubber Hose Inline SVG Characters
      // Bean/pear proportions, S-curve hose limbs, large closely-spaced pie-cut eyes,
      // 3-line stitched white gloves, oversized bulbous shoes with ink shine, 8 distinct animations
      function buildClassicPerchedChar(key, sizeClass) {
        const W = "#FFFFFF";
        const K = "#111";
        const ink = `stroke="${K}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"`;
        const inkThin = `stroke="${K}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"`;
        const cls = sizeClass || "h-[64px] w-[96px] sm:h-[72px] sm:w-[108px]";

        // Authentic closely-spaced large pie-cut eyes (facing right by default, or left if dir=-1)
        const pieEyes = (cx, cy, dir = 1) => {
          const lx = cx - 2.9, rx = cx + 2.9;
          const notch = (x) => dir >= 0
            ? `M${x + 0.3} ${cy - 2.1} A1.9 2.7 0 1 0 ${x + 1.8} ${cy + 0.5} L${x + 0.3} ${cy - 0.1} Z`
            : `M${x - 0.3} ${cy - 2.1} A1.9 2.7 0 1 1 ${x - 1.8} ${cy + 0.5} L${x - 0.3} ${cy - 0.1} Z`;
          return `<ellipse cx="${lx}" cy="${cy}" rx="2.9" ry="4.7" fill="${W}" ${inkThin}/>` +
            `<ellipse cx="${rx}" cy="${cy}" rx="2.9" ry="4.7" fill="${W}" ${inkThin}/>` +
            `<path d="${notch(lx)}" fill="${K}"/>` +
            `<path d="${notch(rx)}" fill="${K}"/>`;
        };

        // Puffy white rubber-hose glove with wrist cuff & 3 iconic black stitch lines
        const glove = (x, y, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot})">` +
          `<ellipse cx="0" cy="0" rx="4.7" ry="3.7" fill="${W}" ${inkThin}/>` +
          `<path d="M-2 -1.2 L-1.4 1.2 M0 -1.5 L0 1.4 M2 -1.2 L1.4 1.2" stroke="${K}" stroke-width="1" stroke-linecap="round"/>` +
          `</g>`;

        // Oversized bulbous 1920s shoe with curved white ink shine highlight
        const shoe = (x, y, rot = 0, dark = true) => `<g transform="translate(${x},${y}) rotate(${rot})">` +
          `<path d="M-6.5 1.5 C-7 -2.5 -2 -4 3.5 -3.2 C7 -2.5 8 1 6.5 2.8 C4 4 -4.5 4 -6.5 1.5 Z" fill="${dark ? K : W}" ${ink}/>` +
          `<path d="M-2.5 -1.4 Q1.5 -2.2 4.5 -0.8" stroke="${dark ? W : K}" stroke-width="1.2" stroke-linecap="round" fill="none"/>` +
          `</g>`;

        const chars = {
          // 1. Tikus Pelaut Klasik (Card 1): joran pancing menghentak + tali berayun + kaki goyang
          sailorMouse: () => `<svg viewBox="0 0 108 76" class="${cls}" fill="none" aria-hidden="true">
            <!-- Joran pancing & lengan menarik ikan -->
            <g class="rh-anim-fish-rod">
              <path d="M47 41 C54 43 58 41 61 38" stroke="${K}" stroke-width="4.2" stroke-linecap="round"/>
              <path d="M60 39 Q75 30 93 22" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/>
              <path d="M60 39 Q75 30 93 22" stroke="${W}" stroke-width="0.9" stroke-linecap="round"/>
              ${glove(61, 38, -20)}
              <g class="rh-anim-fish-line">
                <path d="M93 22 Q95 45 90 69" stroke="${W}" stroke-width="1.4" stroke-dasharray="2.6 2"/>
                <path d="M90 66 C90 71 95.5 71 95.5 67.2" stroke="${W}" stroke-width="1.9" stroke-linecap="round"/>
              </g>
            </g>
            <!-- Kaki selang karet menggantung bergantian -->
            <g class="rh-anim-leg-a">
              <path d="M35 52 C32 60 29 64 25 66" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/>
              ${shoe(22, 66.5, -10, true)}
            </g>
            <g class="rh-anim-leg-b">
              <path d="M46 52 C49 60 52 64 56 66" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/>
              ${shoe(58, 66.5, 10, true)}
            </g>
            <!-- Badan bentuk buah pir (pear) condong & celana pendek berkancing dua -->
            <path d="M32 37 C30 44 29 53 33 55 H48 C52 53 51 44 48 37 C46 33 34 33 32 37 Z" fill="${K}" ${ink}/>
            <path d="M30.5 46 H50 V53.5 C50 55.5 46 56.5 40.5 56.5 C34.5 56.5 30.5 55.5 30.5 53.5 Z" fill="${W}" ${ink}/>
            <ellipse cx="36.5" cy="51.2" rx="2.1" ry="2.9" fill="${K}"/>
            <ellipse cx="44.2" cy="51.2" rx="2.1" ry="2.9" fill="${K}"/>
            <!-- Lengan kiri bertumpu di tepi card -->
            <path d="M32 41 C25 44 24 50 29 52" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
            ${glove(29, 52.5, 12)}
            <!-- Kepala besar, pipi membulat, telinga bulat, topi pelaut putih kecil -->
            <circle cx="28" cy="14" r="7" fill="${K}" ${ink}/>
            <circle cx="51" cy="14" r="7" fill="${K}" ${ink}/>
            <circle cx="39.5" cy="25.5" r="11.2" fill="${K}" ${ink}/>
            <!-- Masker wajah putih dengan pipi membulat ke samping -->
            <path d="M30 27 C27.5 30 29 35.5 35 35.5 C37.5 35.5 38.5 36.5 39.5 36.5 C40.5 36.5 41.5 35.5 44 35.5 C50 35.5 51.5 30 49 27 C49 21.5 45 19 42.2 21 C40.8 22 38.2 22 36.8 21 C34 19 30 21.5 30 27 Z" fill="${W}" ${inkThin}/>
            <!-- Topi pelaut putih klasik -->
            <path d="M31.5 16 L34 8.5 L45 8.5 L47.5 16 Z" fill="${W}" ${ink}/>
            <path d="M30.5 16 Q39.5 19 48.5 16" stroke="${K}" stroke-width="2.2"/>
            ${pieEyes(39.5, 24.5, 1)}
            <ellipse cx="39.5" cy="29.2" rx="2.9" ry="1.9" fill="${K}"/>
            <path d="M38.3 28.4 Q39.5 27.9 40.7 28.4" stroke="${W}" stroke-width="0.9" stroke-linecap="round"/>
            <path d="M34 31.8 Q39.5 35.8 45 31.8" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/>
          </svg>`,

          // 2. Tikus Betina Vintage (Card 2): goyang jazz + kaki menyilang mengayun + bunga topi goyang
          vintageMouse: () => `<svg viewBox="0 0 104 76" class="${cls}" fill="none" aria-hidden="true">
            <g class="rh-anim-jazz-sway">
              <!-- Kaki bawah menyilang dengan sepatu hak besar -->
              <path d="M51 52 C47 60 42 64 36 65" stroke="${K}" stroke-width="3.9" stroke-linecap="round"/>
              <path d="M28 66.5 C28 62.5 34 61 39 63.8 L40 68 H36.8 V65.5 L30 68 Z" fill="${W}" ${ink}/>
              <!-- Kaki atas menyilang mengayun berirama jazz -->
              <g class="rh-anim-crossed">
                <path d="M44 51 C50 56 58 58 65 59" stroke="${K}" stroke-width="3.9" stroke-linecap="round"/>
                <path d="M62 56.5 C67 55.2 73 58.2 73 61.8 C71 63.8 65 63.2 62 61.5 L60.2 65.5 H57.8 L59.5 59.5 Z" fill="${W}" ${ink}/>
                <path d="M65.5 58.3 Q68.5 58.4 70.5 60" stroke="${K}" stroke-width="1.1" stroke-linecap="round"/>
              </g>
              <!-- Gaun lonceng klasik polkadot -->
              <path d="M47 36 L60 53.5 Q47 56.5 34 53.5 Z" fill="${W}" ${ink}/>
              <circle cx="42" cy="48.5" r="1.8" fill="${K}"/><circle cx="52" cy="48.5" r="1.8" fill="${K}"/><circle cx="47" cy="44" r="1.7" fill="${K}"/>
              <!-- Lengan selang karet & sarung tangan putih -->
              <path d="M40 41 C32 43 30 50 35 53" stroke="${K}" stroke-width="3.8" stroke-linecap="round"/>
              ${glove(35, 53.5, 10)}
              <path d="M54 41 C62 43 64 50 59 53" stroke="${K}" stroke-width="3.8" stroke-linecap="round"/>
              ${glove(59, 53.5, -10)}
              <!-- Kepala, telinga bulat, topi kecil + 1 bunga bergoyang -->
              <circle cx="35.5" cy="14" r="6.8" fill="${K}" ${ink}/>
              <circle cx="58.5" cy="14" r="6.8" fill="${K}" ${ink}/>
              <circle cx="47" cy="25" r="11" fill="${K}" ${ink}/>
              <path d="M37.5 26.5 C35 29.5 36.5 35 42.5 35 C45 35 46 36 47 36 C48 36 49 35 51.5 35 C57.5 35 59 29.5 56.5 26.5 C56.5 21 52.5 18.8 49.5 20.8 C48.2 21.6 45.8 21.6 44.5 20.8 C41.5 18.8 37.5 21 37.5 26.5 Z" fill="${W}" ${inkThin}/>
              <!-- Topi kecil + bunga -->
              <path d="M39.5 15.5 L41.5 9.5 L52.5 9.5 L54.5 15.5 Z" fill="${W}" ${ink}/>
              <g class="rh-anim-flower">
                <line x1="50.5" y1="9.5" x2="53.5" y2="5" stroke="${K}" stroke-width="2"/>
                <circle cx="54" cy="4.5" r="4.2" fill="${W}" ${inkThin}/>
                <circle cx="54" cy="4.5" r="1.6" fill="${K}"/>
              </g>
              ${pieEyes(47, 24.2, 1)}
              <!-- Bulu mata lentik -->
              <path d="M40.5 20.8 L38 18.6 M53.5 20.8 L56 18.6" stroke="${W}" stroke-width="1.4" stroke-linecap="round"/>
              <ellipse cx="47" cy="29" rx="2.4" ry="1.6" fill="${K}"/>
              <path d="M42.2 31.6 Q47 35.4 51.8 31.6" stroke="${K}" stroke-width="1.7" stroke-linecap="round"/>
            </g>
          </svg>`,

          // 3. Kelinci Telinga Panjang (Card 3): telinga panjang berkedut bergantian + tendangan kaki belakang bergantian
          longEarRabbit: () => `<svg viewBox="0 0 108 72" class="${cls}" fill="none" aria-hidden="true">
            <!-- Dua kaki belakang menendang bergantian ceria -->
            <g class="rh-anim-kick-a">
              <path d="M68 51 C79 49 85 40 86 31" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/>
              ${shoe(87.5, 29, -30, true)}
            </g>
            <g class="rh-anim-kick-b">
              <path d="M71 54 C83 54 91 49 94 41" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/>
              ${shoe(95.5, 39.5, -18, true)}
            </g>
            <!-- Ekor kapas bulat -->
            <circle cx="72" cy="47" r="4.2" fill="${W}" ${inkThin}/>
            <!-- Tubuh kacang/pear tengkurap santai di atas card -->
            <path d="M36 53 C36 44 50 42 63 44 C72 45.5 74 52 70 57 C66 60 40 60 36 53 Z" fill="${K}" ${ink}/>
            <path d="M55 43.8 C64 44.5 70 48 70 52.5 C70 56.5 64 58.8 55 59 Z" fill="${W}" ${inkThin}/>
            <!-- Siku bertumpu di bibir atas card -->
            <path d="M37 55 C28 57 24 53 26 46" stroke="${K}" stroke-width="4.2" stroke-linecap="round"/>
            <path d="M44 55 C46 57 49 53 46 46" stroke="${K}" stroke-width="4.2" stroke-linecap="round"/>
            <!-- Telinga hitam sangat panjang yang berkedut asinkron -->
            <g class="rh-anim-ear-l">
              <ellipse cx="26" cy="14.5" rx="4.2" ry="14.2" transform="rotate(-17 26 14.5)" fill="${K}" ${ink}/>
              <path d="M24 9 Q26 15 27.5 21" stroke="${W}" stroke-width="1" stroke-linecap="round"/>
            </g>
            <g class="rh-anim-ear-r">
              <ellipse cx="40" cy="14.5" rx="4.2" ry="14.2" transform="rotate(15 40 14.5)" fill="${K}" ${ink}/>
              <path d="M41.5 9 Q39.5 15 38 21" stroke="${W}" stroke-width="1" stroke-linecap="round"/>
            </g>
            <!-- Kepala & wajah putih chubby -->
            <ellipse cx="34.5" cy="34" rx="11.8" ry="10.8" fill="${K}" ${ink}/>
            <path d="M24.5 35.5 C22.5 38.5 24.5 43.5 30 43.5 C32.5 43.5 33.5 44.5 34.5 44.5 C35.5 44.5 36.5 43.5 39 43.5 C44.5 43.5 46.5 38.5 44.5 35.5 C44.5 30.5 40.5 28.5 37.5 30.2 C36 31 33 31 31.5 30.2 C28.5 28.5 24.5 30.5 24.5 35.5 Z" fill="${W}" ${inkThin}/>
            ${pieEyes(34.5, 33, 1)}
            <ellipse cx="34.5" cy="37.2" rx="2.7" ry="1.8" fill="${K}"/>
            <path d="M29.5 40 Q34.5 43.5 39.5 40" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/>
            <!-- Kedua sarung tangan putih bertumpu menopang dagu -->
            ${glove(26.5, 45.5, -12)}
            ${glove(43.5, 45.5, 12)}
          </svg>`,

          // 4. Kucing Hitam Klasik (Card 4): mengisap pipa + 3 cincin asap retro bertahap + ekor melenggok
          classicCat: () => `<svg viewBox="0 0 108 74" class="${cls}" fill="none" aria-hidden="true">
            <!-- 3 cincin asap kartun retro naik & memudar bertahap -->
            <circle class="rh-anim-smoke-1" cx="76" cy="24" r="3.2" fill="none" stroke="${W}" stroke-width="1.6"/>
            <circle class="rh-anim-smoke-2" cx="80" cy="20" r="4.4" fill="none" stroke="${W}" stroke-width="1.5"/>
            <circle class="rh-anim-smoke-3" cx="85" cy="16" r="3" fill="none" stroke="${W}" stroke-width="1.3"/>
            <!-- Ekor hitam panjang melengkung bergoyang -->
            <g class="rh-anim-tail">
              <path d="M32 52 C17 51 12 36 20 27 C24.5 22 19 17 15 21" stroke="${K}" stroke-width="4.2" stroke-linecap="round"/>
            </g>
            <!-- Kaki kiri menggantung -->
            <g class="rh-anim-leg-a">
              <path d="M37 54 C35 61 33 65 29 66" stroke="${K}" stroke-width="4.2" stroke-linecap="round"/>
              ${shoe(26.5, 66.5, -10, true)}
            </g>
            <!-- Kaki kanan mengangkat satu lutut santai di atas card -->
            <path d="M48 52 C56 43 62 45 61 54" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/>
            ${shoe(64, 54.5, 6, true)}
            <!-- Badan pear kucing hitam -->
            <path d="M35 37 C32 45 32 54 37 56 H49 C54 54 53 45 50 37 C48 33 37 33 35 37 Z" fill="${K}" ${ink}/>
            <!-- Lengan + pipa/rokok bergerak mengisap santai -->
            <g class="rh-anim-pipe">
              <path d="M51 42 C58 41 62 37 63 32" stroke="${K}" stroke-width="3.9" stroke-linecap="round"/>
              <path d="M53 32.5 L72 28.5" stroke="${W}" stroke-width="2.8" stroke-linecap="round"/>
              <path d="M53 32.5 L72 28.5" stroke="${K}" stroke-width="1.1" stroke-linecap="round"/>
              <path d="M70.5 26 H76 V30.5 C76 32.5 70.5 32.5 70.5 30.5 Z" fill="${K}" stroke="${W}" stroke-width="1.3"/>
              ${glove(63, 32, -18)}
            </g>
            <!-- Kepala bulat kucing + telinga runcing + senyum lebar jahil -->
            <polygon points="33,22 31,8 41,16" fill="${K}" ${ink}/>
            <polygon points="53,22 55,8 45,16" fill="${K}" ${ink}/>
            <ellipse cx="43" cy="26" rx="12" ry="10.5" fill="${K}" ${ink}/>
            <path d="M32.5 28 C31 31.5 34 35.8 43 35.8 C52 35.8 55 31.5 53.5 28 C53 23 48 21.2 45.5 23 C44 24 42 24 40.5 23 C38 21.2 33 23 32.5 28 Z" fill="${W}" ${inkThin}/>
            ${pieEyes(43, 24.5, 1)}
            <polygon points="41,28 45,28 43,30.2" fill="${K}"/>
            <path d="M35.5 30.8 Q43 36.2 50.5 30.8" stroke="${K}" stroke-width="1.9" stroke-linecap="round"/>
            <path d="M34.2 30 L36.5 31.8 M51.8 30 L49.5 31.8" stroke="${K}" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M31 28.5 L25 27.5 M31 31.2 L25 32 M55 28.5 L61 27.5 M55 31.2 L61 32" stroke="${W}" stroke-width="1.2" stroke-linecap="round"/>
          </svg>`,

          // 5. Gadis Era Jazz 1930-an (Card 5): kedipan mata + lambaian tangan aktif + anting ayun
          jazzGirl: () => `<svg viewBox="0 0 104 76" class="${cls}" fill="none" aria-hidden="true">
            <!-- Kaki duduk menyamping -->
            <g class="rh-anim-leg-a">
              <path d="M43 53 C37 60 32 63 27 64.5" stroke="${K}" stroke-width="3.7" stroke-linecap="round"/>
              ${shoe(24.5, 65, -14, false)}
            </g>
            <path d="M49 53 C44 61 39 65 34 66.5" stroke="${K}" stroke-width="3.7" stroke-linecap="round"/>
            ${shoe(31.5, 67, -14, false)}
            <!-- Gaun flapper klasik -->
            <path d="M46 37 L58 54 H37 Z" fill="${K}" ${ink}/>
            <path d="M40 47.5 H55" stroke="${W}" stroke-width="2" stroke-dasharray="2.8 2.2"/>
            <!-- Tangan kiri bertumpu -->
            <path d="M41 43 C33 45 32 51 36 53.5" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/>
            ${glove(36, 54, 10)}
            <!-- Tangan kanan melambai ceria aktif -->
            <g class="rh-anim-wave">
              <path d="M53 41 C63 38 69 27 67 20" stroke="${K}" stroke-width="3.8" stroke-linecap="round"/>
              ${glove(67, 18.5, -24)}
            </g>
            <!-- Rambut bob keriting scalloped 1930-an -->
            <circle cx="35" cy="19" r="5.8" fill="${K}" ${ink}/>
            <circle cx="57" cy="19" r="5.8" fill="${K}" ${ink}/>
            <circle cx="34" cy="27" r="5.3" fill="${K}" ${ink}/>
            <circle cx="58" cy="27" r="5.3" fill="${K}" ${ink}/>
            <circle cx="46" cy="13.5" r="6.6" fill="${K}" ${ink}/>
            <!-- Anting bulat putih bergoyang -->
            <circle class="rh-anim-earring" cx="34" cy="33" r="3" fill="${W}" ${inkThin}/>
            <circle class="rh-anim-earring" cx="58" cy="33" r="3" fill="${W}" ${inkThin}/>
            <!-- Wajah putih bulat -->
            <circle cx="46" cy="25.5" r="11.2" fill="${W}" ${ink}/>
            <!-- Poni keriting -->
            <path d="M35 22.5 Q40.5 14.5 46 19 Q51.5 14.5 57 22.5 Q52.5 12.5 46 13.5 Q39.5 12.5 35 22.5 Z" fill="${K}"/>
            <!-- Mata kiri besar berbulu mata lentik -->
            <ellipse cx="41.5" cy="25.2" rx="3.4" ry="4.4" fill="${W}" ${inkThin}/>
            <circle cx="42.1" cy="25.5" r="1.9" fill="${K}"/>
            <path d="M38.2 22 L36 20 M40.2 20.8 L39 18.6" stroke="${K}" stroke-width="1.4" stroke-linecap="round"/>
            <!-- Mata kanan mengedip berkala! -->
            <g class="rh-anim-wink">
              <ellipse cx="50.5" cy="25.2" rx="3.4" ry="4.4" fill="${W}" ${inkThin}/>
              <circle cx="50" cy="25.5" r="1.9" fill="${K}"/>
              <path d="M53.8 22 L56 20 M51.8 20.8 L53 18.6" stroke="${K}" stroke-width="1.4" stroke-linecap="round"/>
            </g>
            <!-- Bibir mungil klasik -->
            <path d="M43.5 31.2 Q46 33.6 48.5 31.2 Q46 29.8 43.5 31.2 Z" fill="${K}"/>
          </svg>`,

          // 6. Anjing Telinga Terkulai (Card 6): mengintip naik-turun + kedua telinga terkulai mengepak
          floppyDog: () => `<svg viewBox="0 0 104 70" class="${cls}" fill="none" aria-hidden="true">
            <!-- Bahu di balik tepi atas card -->
            <path d="M32 54 C32 42 72 42 72 54 Z" fill="${K}" ${ink}/>
            <!-- Kepala mengintip naik-turun dengan telinga terkulai mengepak -->
            <g class="rh-anim-peek">
              <g class="rh-anim-flap-l">
                <ellipse cx="35" cy="33" rx="5.6" ry="11.8" transform="rotate(16 35 33)" fill="${K}" ${ink}/>
                <path d="M33 27 Q32 34 34 40" stroke="${W}" stroke-width="1.1" stroke-linecap="round"/>
              </g>
              <g class="rh-anim-flap-r">
                <ellipse cx="69" cy="33" rx="5.6" ry="11.8" transform="rotate(-16 69 33)" fill="${K}" ${ink}/>
                <path d="M71 27 Q72 34 70 40" stroke="${W}" stroke-width="1.1" stroke-linecap="round"/>
              </g>
              <circle cx="52" cy="28" r="12.2" fill="${K}" ${ink}/>
              <ellipse cx="52" cy="33" rx="10.8" ry="7" fill="${W}" ${inkThin}/>
              ${pieEyes(52, 25.5, 1)}
              <ellipse cx="52" cy="30.8" rx="3.4" ry="2.4" fill="${K}"/>
              <path d="M50.6 29.8 Q52 29.2 53.4 29.8" stroke="${W}" stroke-width="1" stroke-linecap="round"/>
              <path d="M46 34.8 Q52 39.5 58 34.8" stroke="${K}" stroke-width="1.9" stroke-linecap="round"/>
            </g>
            <!-- Kedua siku & sarung tangan putih bertumpu tepat di bibir atas card -->
            <path d="M33 53 C26 51 25 45 31 45" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/>
            <path d="M71 53 C78 51 79 45 73 45" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/>
            ${glove(36, 54.5, 6)}
            ${glove(68, 54.5, -6)}
          </svg>`,

          // 7. Badut Tinta Klasik (Button 1): napas squash-stretch + ujung kaki mengetuk + topi kerucut goyang
          inkClown: () => `<svg viewBox="0 0 110 70" class="${cls}" fill="none" aria-hidden="true">
            <g class="rh-anim-clown">
              <!-- Kaki bawah tiduran santai -->
              <path d="M72 52 L92 53.5" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/>
              ${shoe(95, 52, -16, false)}
              <!-- Kaki atas mengetuk santai berirama jazz -->
              <g class="rh-anim-toe">
                <path d="M69 48 C78 40 86 40 90 47" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/>
                ${shoe(92.5, 45, -28, false)}
              </g>
              <!-- Baju badut putih longgar berkancing pom-pom hitam -->
              <path d="M40 44 C46 39 68 40 74 48 C76 54 68 59 54 59 C43 59 38 52 40 44 Z" fill="${W}" ${ink}/>
              <circle cx="51" cy="50.5" r="2.7" fill="${K}"/>
              <circle cx="60" cy="50.5" r="2.7" fill="${K}"/>
              <circle cx="68.5" cy="50.5" r="2.3" fill="${K}"/>
              <!-- Kerah badut bergelombang -->
              <path d="M40 43 Q34 50 40 57" stroke="${K}" stroke-width="2.4" fill="${W}"/>
              <!-- Satu siku bertumpu di tombol menopang kepala -->
              <path d="M40 53 C26 57 21 52 25 43" stroke="${K}" stroke-width="4.2" stroke-linecap="round"/>
              ${glove(26, 41.5, -18)}
              <!-- Topi kerucut putih + pom-pom hitam bergoyang -->
              <g class="rh-anim-hat">
                <polygon points="22,25 15,6 37,19" fill="${W}" ${ink}/>
                <circle cx="14.5" cy="5.8" r="3.4" fill="${K}" stroke="${W}" stroke-width="1.1"/>
              </g>
              <!-- Kepala badut ceria -->
              <circle cx="32" cy="31.5" r="11.2" fill="${W}" ${ink}/>
              ${pieEyes(32.5, 29.8, 1)}
              <circle cx="33" cy="34" r="2.5" fill="${K}"/>
              <path d="M27.5 36.8 Q33 40.8 38.5 36.8" stroke="${K}" stroke-width="1.9" stroke-linecap="round"/>
            </g>
          </svg>`,

          // 8. Karakter Topi Bowler (Button 2): 120 BPM rubber-hose idle bounce + petikan banjo cepat + 2 not musik melayang
          bowlerChar: () => `<svg viewBox="0 0 108 76" class="${cls}" fill="none" aria-hidden="true">
            <!-- Dua not musik retro naik bertahap -->
            <g class="rh-anim-note-1">
              <path d="M77 25 V14 L86 12 V23" stroke="${W}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="75.2" cy="25.2" r="2.4" fill="${W}"/>
              <circle cx="84.2" cy="23.2" r="2.4" fill="${W}"/>
            </g>
            <g class="rh-anim-note-2">
              <path d="M90 29 V19 L96 17.5" stroke="${W}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="88.5" cy="29.2" r="2.2" fill="${W}"/>
            </g>
            <!-- Seluruh karakter memantul 120 BPM ala kartun 1930-an! -->
            <g class="rh-anim-bounce">
              <!-- Kaki selang karet menggantung -->
              <g class="rh-anim-leg-a">
                <path d="M40 53 C37 61 34 65 30 66.5" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/>
                ${shoe(27.5, 67, -10, true)}
              </g>
              <g class="rh-anim-leg-b">
                <path d="M51 53 C54 61 57 65 61 66.5" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/>
                ${shoe(63.5, 67, 10, true)}
              </g>
              <!-- Badan pear -->
              <path d="M36 37 C34 45 34 54 39 56 H52 C57 54 56 45 53 37 C51 33 38 33 36 37 Z" fill="${K}" ${ink}/>
              <!-- Banjo kecil klasik -->
              <line x1="51" y1="46" x2="73" y2="36" stroke="${W}" stroke-width="3.8" stroke-linecap="round"/>
              <line x1="51" y1="46" x2="73" y2="36" stroke="${K}" stroke-width="1.6" stroke-linecap="round"/>
              <circle cx="48" cy="48.5" r="7.8" fill="${W}" ${ink}/>
              <circle cx="48" cy="48.5" r="2.6" fill="${K}"/>
              <!-- Tangan kiri memegang leher banjo -->
              <path d="M55 42 C61 42 66 40 68 38" stroke="${K}" stroke-width="3.6" stroke-linecap="round"/>
              ${glove(68.5, 38, -22)}
              <!-- Tangan kanan memetik banjo cepat -->
              <g class="rh-anim-strum">
                <path d="M35 43 C33 48 38 51 44 48.5" stroke="${K}" stroke-width="3.6" stroke-linecap="round"/>
                ${glove(45, 48.5, 10)}
              </g>
              <!-- Kepala + topi bowler klasik + mata pie-cut besar -->
              <ellipse cx="33.5" cy="26" rx="3.4" ry="4.6" fill="${K}" ${inkThin}/>
              <ellipse cx="57.5" cy="26" rx="3.4" ry="4.6" fill="${K}" ${inkThin}/>
              <circle cx="45.5" cy="26" r="11.2" fill="${K}" ${ink}/>
              <path d="M36 27.8 C34 31 36 35.8 45.5 35.8 C55 35.8 57 31 55 27.8 C54.5 23 50 21 47.8 22.8 C46.5 23.6 44.5 23.6 43.2 22.8 C41 21 36.5 23 36 27.8 Z" fill="${W}" ${inkThin}/>
              <!-- Topi bowler hitam + pita putih + kilap tinta -->
              <path d="M32 17.5 H59" stroke="${K}" stroke-width="3.6" stroke-linecap="round"/>
              <path d="M36.5 17.5 C36.5 8.5 54.5 8.5 54.5 17.5 Z" fill="${K}" ${ink}/>
              <rect x="37" y="14.5" width="17" height="2.6" fill="${W}"/>
              <path d="M40 12 Q44 10 49 11.2" stroke="${W}" stroke-width="1.2" stroke-linecap="round"/>
              ${pieEyes(45.5, 24.5, 1)}
              <path d="M40 31.2 Q45.5 35.5 51 31.2" stroke="${K}" stroke-width="1.9" stroke-linecap="round"/>
            </g>
          </svg>`,
        };

        const map = {
          // 16 Skill Cards (Card 1..6 = Karakter 1..6, Card 7..16 siklus penuh 8 karakter)
          "vscode":        { char: "sailorMouse",   label: "Tikus Pelaut Klasik — Memancing", pos: "right-1 sm:right-2" },
          "nextjs":        { char: "vintageMouse",  label: "Tikus Betina Vintage — Mengayun Kaki", pos: "right-1 sm:right-2" },
          "react":         { char: "longEarRabbit", label: "Kelinci Telinga Panjang — Tengkurap Santai", pos: "right-1 sm:right-2" },
          "typescript":    { char: "classicCat",    label: "Kucing Hitam Klasik — Menghisap Pipa", pos: "right-1 sm:right-2" },
          "javascript":    { char: "jazzGirl",      label: "Gadis Era Jazz 1930-an — Mengedip & Melambai", pos: "right-1 sm:right-2" },
          "tailwind":      { char: "floppyDog",     label: "Anjing Telinga Terkulai — Mengintip", pos: "right-1 sm:right-2" },
          "threejs":       { char: "inkClown",      label: "Badut Tinta Klasik — Tiduran Santai", pos: "right-1 sm:right-2" },
          "framer":        { char: "bowlerChar",    label: "Karakter Topi Bowler — Bermain Banjo", pos: "right-1 sm:right-2" },
          "gsap":          { char: "sailorMouse",   label: "Tikus Pelaut Klasik — Memancing", pos: "right-1 sm:right-2" },
          "github":        { char: "vintageMouse",  label: "Tikus Betina Vintage — Mengayun Kaki", pos: "right-1 sm:right-2" },
          "security":      { char: "longEarRabbit", label: "Kelinci Telinga Panjang — Tengkurap Santai", pos: "right-1 sm:right-2" },
          "vercel":        { char: "classicCat",    label: "Kucing Hitam Klasik — Menghisap Pipa", pos: "right-1 sm:right-2" },
          "custom-rom":    { char: "jazzGirl",      label: "Gadis Era Jazz 1930-an — Mengedip & Melambai", pos: "right-1 sm:right-2" },
          "root-android":  { char: "floppyDog",     label: "Anjing Telinga Terkulai — Mengintip", pos: "right-1 sm:right-2" },
          "osint":         { char: "inkClown",      label: "Badut Tinta Klasik — Tiduran Santai", pos: "right-1 sm:right-2" },
          "pentest":       { char: "bowlerChar",    label: "Karakter Topi Bowler — Bermain Banjo", pos: "right-1 sm:right-2" },
          // Buttons: Button 1 = Badut Tinta Klasik (Karakter 7), Button 2 = Karakter Topi Bowler (Karakter 8)
          "btn-cv":           { char: "inkClown",   label: "Badut Tinta Klasik — Tiduran Santai", pos: "left-4" },
          "btn-projects":     { char: "bowlerChar", label: "Karakter Topi Bowler — Bermain Banjo", pos: "right-4" },
          "btn-contact-card": { char: "jazzGirl",   label: "Gadis Era Jazz 1930-an — Mengedip & Melambai", pos: "right-1.5" },
          "btn-send":         { char: "classicCat", label: "Kucing Hitam Klasik — Menghisap Pipa", pos: "right-4 sm:right-6" },
        };

        const spec = map[key] || map.vscode;
        return { svg: chars[spec.char](), label: spec.label, pos: spec.pos };
      }

      function initButtonCharacters() {
        document.querySelectorAll("[data-btn-char]").forEach((slot) => {
          const key = slot.getAttribute("data-btn-char");
          const size = key === "btn-contact-card"
            ? "h-[50px] w-[72px]"
            : "h-[58px] w-[86px] sm:h-[64px] sm:w-[96px]";
          const item = buildClassicPerchedChar(key, size);
          slot.innerHTML = item.svg;
          slot.setAttribute("title", item.label);
        });
      }

      // 2. Render Tools Grid (with exact-height Skeleton Shimmer -> Smooth Content Transition, Zero CLS)
      function initToolsGrid() {
        const grid = document.getElementById("tools-grid");
        if (!grid) return;

        // Render matching skeleton cards immediately (zero CLS)
        grid.innerHTML = TOOLS_LIST.map(
          () => `
          <div class="relative flex items-center gap-3.5 rounded-xl border border-white/10 bg-zinc-900/60 p-3.5 sm:p-4">
            <div class="skeleton-block h-11 w-11 shrink-0 rounded-lg"></div>
            <div class="min-w-0 flex-1 space-y-2">
              <div class="skeleton-block h-3.5 w-24 rounded"></div>
              <div class="skeleton-block h-2.5 w-16 rounded"></div>
            </div>
          </div>`
        ).join("");

        const mountRealTools = () => {
          grid.innerHTML = TOOLS_LIST.map((tool, idx) => {
            const ch = buildClassicPerchedChar(tool.id, "h-[64px] w-[96px] sm:h-[72px] sm:w-[108px]");
            return `<div class="reveal-item reveal-scale group relative flex items-center gap-3.5 overflow-visible rounded-xl border border-white/10 bg-[#0d1018]/94 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-800/70 hover:bg-[#141012] hover:shadow-[0_0_26px_-6px_rgba(153,27,27,0.38)] sm:p-4" style="transition-delay:${Math.min(idx * 45, 420)}ms">
              <div class="rh-perch ${ch.pos}" title="${ch.label}">${ch.svg}</div>
              <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                <div class="absolute -left-10 -top-10 h-32 w-32 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100" style="background: radial-gradient(circle, rgba(153, 27, 27, 0.22) 0%, rgba(153, 27, 27, 0) 70%);"></div>
              </div>
              <div class="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-950/90 shadow-inner transition-all duration-300 group-hover:border-red-800/60 group-hover:bg-stone-900">
                ${tool.svg}
              </div>
              <div class="relative z-10 min-w-0 flex-1">
                <h3 class="truncate text-sm font-bold text-white transition-colors group-hover:text-white sm:text-[0.95rem]">${tool.name}</h3>
                <p class="mt-0.5 truncate text-xs text-zinc-400 transition-colors group-hover:text-stone-300/85">${tool.category}</p>
              </div>
            </div>`;
          }).join("");
          if (window.__observeReveals) window.__observeReveals(grid);
        };

        setTimeout(mountRealTools, 320);
      }

      // 3. Render Projects Grid + Modal
      function renderProjectVisual(p) {
        if (p.thumbnailUrl) {
          return `
            <div class="relative aspect-[16/10] w-full overflow-hidden bg-[#0d0d0f]">
              <div data-img-skel class="skeleton-block skeleton-overlay absolute inset-0 z-[1]"></div>
              <img src="${p.thumbnailUrl}" alt="Preview ${p.title}" loading="lazy" decoding="async" class="img-fade relative z-[2] h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#111113] via-[#111113]/25 to-transparent"></div>
              <div class="absolute inset-0 flex items-center justify-center">
                <span class="flex h-12 w-12 items-center justify-center rounded-full border border-stone-200/50 bg-stone-100/90 text-zinc-950 text-white shadow-[0_0_24px_rgba(245,242,235,0.35)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                  <i data-lucide="play" class="ml-0.5 h-5 w-5 fill-zinc-950"></i>
                </span>
              </div>
              <span class="absolute left-3.5 top-3.5 z-[3] rounded-full border border-stone-300/35 bg-[#0c0c0e]/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-stone-200 uppercase">${p.platform}</span>
              <span class="absolute right-3.5 top-3.5 z-[3] rounded-full border border-white/15 bg-[#0c0c0e]/80 px-2 py-0.5 font-mono text-[10px] font-bold text-stone-300">#${p.number}</span>
            </div>`;
        }
        const centerVisual = p.emblemUrl
          ? `<div class="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-stone-300/40 bg-[#0d0d10]/88 p-1.5 shadow-[0_0_24px_rgba(231,226,213,0.2)] transition-transform duration-300 group-hover:scale-105"><img src="${p.emblemUrl}" alt="${p.title}" loading="lazy" class="h-full w-full rounded-xl object-cover" /></div>`
          : `<div class="flex h-16 w-16 items-center justify-center rounded-2xl border border-stone-300/35 bg-gradient-to-br from-stone-700/55 via-zinc-800/65 to-stone-600/45 text-white shadow-[0_0_24px_rgba(231,226,213,0.2)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
              <i data-lucide="${p.platform === "Instagram Reel" ? "film" : p.platform === "Web App" ? "code-2" : "shield-check"}" class="h-7 w-7 text-stone-100"></i>
             </div>`;
        return `
          <div class="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden p-4" style="background: radial-gradient(circle at 75% 22%, ${p.accentColor}66 0%, transparent 56%), radial-gradient(circle at 18% 82%, rgba(231, 226, 213, 0.12) 0%, transparent 55%), linear-gradient(150deg, #1a1917 0%, #0c0c0e 100%);">
            <div aria-hidden="true" class="pointer-events-none absolute inset-0 opacity-30" style="background-image: linear-gradient(rgba(231,226,213,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(231,226,213,0.08) 1px, transparent 1px); background-size: 22px 22px;"></div>
            <div class="relative z-10 flex items-center justify-between">
              <span class="rounded-full border border-stone-300/30 bg-[#0c0c0e]/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-stone-200 uppercase backdrop-blur-md">${p.platform}</span>
              <span class="font-mono text-[11px] font-bold text-stone-400">#${p.number}</span>
            </div>
            <div class="relative z-10 my-auto flex items-center justify-center py-2">${centerVisual}</div>
            <div class="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-wider text-stone-100/80 uppercase">
              <span>${p.category}</span>
              <span>Inspect ↗</span>
            </div>
          </div>`;
      }

      function bindImageFade(container) {
        (container || document).querySelectorAll("img.img-fade").forEach((img) => {
          const reveal = () => {
            img.classList.add("is-loaded");
            const skel = img.parentElement && img.parentElement.querySelector("[data-img-skel], [data-skeleton-for]");
            if (skel) skel.classList.add("is-hidden");
          };
          if (img.complete && img.naturalWidth > 0) {
            reveal();
          } else {
            img.addEventListener("load", reveal, { once: true });
            img.addEventListener("error", reveal, { once: true });
          }
        });
      }

      function initProjectsGrid() {
        const grid = document.getElementById("projects-grid");
        const stage = document.getElementById("project-carousel-stage");
        const prevBtn = document.getElementById("project-prev-btn");
        const nextBtn = document.getElementById("project-next-btn");
        const counterEl = document.getElementById("project-carousel-counter");
        const dotsEl = document.getElementById("project-carousel-dots");
        if (!grid || !PROJECTS_LIST.length) return;

        let activeIndex = 0;
        const total = PROJECTS_LIST.length;

        // Initial Skeleton matching centered coverflow card
        grid.innerHTML = `
          <div class="w-[290px] sm:w-[340px] flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0f0f12]/90 shadow-2xl">
            <div class="skeleton-block aspect-[16/10] w-full"></div>
            <div class="space-y-3 p-5">
              <div class="skeleton-block h-3 w-1/3 rounded"></div>
              <div class="skeleton-block h-5 w-3/4 rounded"></div>
              <div class="skeleton-block h-3 w-full rounded"></div>
              <div class="skeleton-block h-3 w-5/6 rounded"></div>
            </div>
          </div>`;

        function getCircularDiff(idx, current) {
          let diff = idx - current;
          const half = total / 2;
          if (diff > half) diff -= total;
          if (diff < -half) diff += total;
          return diff;
        }

        function updateCarousel(dragOffsetPx = 0, animate = true) {
          const cards = grid.querySelectorAll(".coverflow-card");
          const isMobile = window.innerWidth < 640;
          const stepX = isMobile ? 168 : 265;

          cards.forEach((card, idx) => {
            const diff = getCircularDiff(idx, activeIndex);
            const absDiff = Math.abs(diff);

            card.style.transition = animate
              ? "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, filter 420ms ease, border-color 300ms ease"
              : "none";

            if (absDiff === 0) {
              const dragRot = Math.max(-8, Math.min(8, dragOffsetPx * 0.03));
              card.style.visibility = "visible";
              card.style.transform = `translate3d(${dragOffsetPx}px, 0, 0) scale(1) rotateY(${dragRot}deg)`;
              card.style.opacity = "1";
              card.style.filter = "brightness(1)";
              card.style.zIndex = "30";
              card.style.pointerEvents = "auto";
              card.dataset.active = "true";
            } else if (absDiff === 1) {
              const baseX = diff * stepX + dragOffsetPx * 0.45;
              const rotY = diff * -11;
              card.style.visibility = "visible";
              card.style.transform = `translate3d(${baseX}px, 10px, -90px) scale(0.84) rotateY(${rotY}deg)`;
              card.style.opacity = "0.46";
              card.style.filter = "brightness(0.62)";
              card.style.zIndex = "20";
              card.style.pointerEvents = "auto";
              card.dataset.active = "false";
            } else {
              const dir = diff > 0 ? 1 : -1;
              card.style.visibility = absDiff === 2 ? "visible" : "hidden";
              card.style.transform = `translate3d(${dir * stepX * 1.45}px, 18px, -180px) scale(0.72) rotateY(${dir * -16}deg)`;
              card.style.opacity = "0";
              card.style.filter = "brightness(0.4)";
              card.style.zIndex = "10";
              card.style.pointerEvents = "none";
              card.dataset.active = "false";
            }
          });

          if (counterEl) {
            counterEl.textContent = `${activeIndex + 1} / ${total}`;
          }

          if (dotsEl) {
            dotsEl.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
              const isAct = idx === activeIndex;
              dot.setAttribute("aria-current", isAct ? "true" : "false");
              dot.className = isAct
                ? "carousel-dot h-2 w-7 rounded-full bg-red-500 transition-all duration-300"
                : "carousel-dot h-2 w-2 rounded-full bg-stone-600 transition-all duration-300 hover:bg-stone-400";
            });
          }
        }

        function goTo(index) {
          activeIndex = ((index % total) + total) % total;
          updateCarousel(0, true);
        }

        const mountRealProjects = () => {
          grid.innerHTML = PROJECTS_LIST.map(
            (p, idx) => `
            <article
              data-slide-index="${idx}"
              class="coverflow-card project-card-article group absolute flex h-[455px] w-[290px] flex-col overflow-hidden rounded-2xl border shadow-[0_24px_60px_rgba(0,0,0,0.82)] sm:h-[490px] sm:w-[360px]"
              style="background:${p.gradient}; border-color:${p.accentColor}77;"
            >
              <div class="w-full shrink-0 overflow-hidden">${renderProjectVisual(p)}</div>
              <div class="flex flex-1 flex-col justify-between bg-zinc-950/90 p-5">
                <div>
                  <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-red-300/90">${p.subtitle}</p>
                  <h3 class="mt-1.5 text-lg font-extrabold leading-snug text-white sm:text-xl">${p.title}</h3>
                  <p class="mt-2.5 line-clamp-3 text-xs leading-relaxed text-stone-300 sm:text-sm">${p.description}</p>
                  <div class="mt-4 flex flex-wrap gap-1.5">
                    ${p.techStack.map((t) => `<span class="rounded-full border border-stone-500/35 bg-stone-200/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-stone-100">${t}</span>`).join("")}
                  </div>
                </div>
                <button
                  type="button"
                  data-project-id="${p.id}"
                  class="project-card-btn mt-4 flex w-full cursor-pointer items-center justify-between border-t border-stone-700/70 pt-3.5 text-left text-xs font-semibold text-stone-200 transition hover:text-white focus-visible:outline-none sm:text-sm"
                >
                  <span>Detail project</span>
                  <span class="flex h-6 w-6 items-center justify-center rounded-full border border-stone-600/70 bg-black/60 text-stone-200 transition group-hover:border-red-500 group-hover:text-white">+</span>
                </button>
              </div>
            </article>`
          ).join("");

          if (dotsEl) {
            dotsEl.innerHTML = PROJECTS_LIST.map(
              (p, idx) =>
                `<button type="button" data-dot-index="${idx}" aria-label="Lihat project ${idx + 1}: ${p.title}" class="carousel-dot h-2 w-2 rounded-full bg-stone-600 transition-all duration-300"></button>`
            ).join("");
          }

          bindImageFade(grid);
          if (window.lucide) window.lucide.createIcons();
          updateCarousel(0, false);
        };

        setTimeout(mountRealProjects, 280);

        // Arrow buttons
        if (prevBtn) prevBtn.addEventListener("click", () => goTo(activeIndex - 1));
        if (nextBtn) nextBtn.addEventListener("click", () => goTo(activeIndex + 1));

        // Dot navigation
        if (dotsEl) {
          dotsEl.addEventListener("click", (e) => {
            const dot = e.target.closest("[data-dot-index]");
            if (!dot) return;
            goTo(Number(dot.dataset.dotIndex));
          });
        }

        // Keyboard navigation when focused
        if (stage) {
          stage.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              goTo(activeIndex - 1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              goTo(activeIndex + 1);
            }
          });
        }

        // Pointer / Touch Swipe & Drag
        let pointerDown = false;
        let startX = 0;
        let startY = 0;
        let currentDragX = 0;
        let wasDragged = false;

        if (stage) {
          stage.addEventListener("pointerdown", (e) => {
            if (e.target.closest("button")) return;
            pointerDown = true;
            wasDragged = false;
            startX = e.clientX;
            startY = e.clientY;
            currentDragX = 0;
            try {
              stage.setPointerCapture(e.pointerId);
            } catch (_) {}
          });

          stage.addEventListener("pointermove", (e) => {
            if (!pointerDown) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (!wasDragged && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
              pointerDown = false;
              updateCarousel(0, true);
              return;
            }
            if (Math.abs(dx) > 6) wasDragged = true;
            currentDragX = Math.max(-180, Math.min(180, dx));
            updateCarousel(currentDragX, false);
          });

          const finishSwipe = () => {
            if (!pointerDown) return;
            pointerDown = false;
            if (currentDragX < -46) {
              goTo(activeIndex + 1);
            } else if (currentDragX > 46) {
              goTo(activeIndex - 1);
            } else {
              updateCarousel(0, true);
            }
            currentDragX = 0;
            setTimeout(() => {
              wasDragged = false;
            }, 60);
          };

          stage.addEventListener("pointerup", finishSwipe);
          stage.addEventListener("pointercancel", finishSwipe);
        }

        window.addEventListener("resize", () => updateCarousel(0, false), { passive: true });

        // Click on Detail button OR click on side peeking card to focus it
        grid.addEventListener("click", (e) => {
          if (wasDragged) return;
          const card = e.target.closest(".coverflow-card");
          if (!card) return;
          const slideIdx = Number(card.dataset.slideIndex);
          if (slideIdx !== activeIndex) {
            goTo(slideIdx);
            return;
          }
          const btn = e.target.closest(".project-card-btn");
          if (btn) {
            const project = PROJECTS_LIST.find((item) => item.id === btn.dataset.projectId);
            if (project) openProjectModal(project);
          }
        });
      }

      // Modal logic
      const modalBackdrop = document.getElementById("project-modal-backdrop");
      const modalDialog = document.getElementById("project-modal-dialog");
      const modalYtWrap = document.getElementById("modal-youtube-wrap");

      function openProjectModal(project) {
        document.getElementById("modal-number").textContent = "PROJECT " + project.number;
        document.getElementById("modal-platform").textContent = project.platform;
        document.getElementById("project-modal-title").textContent = project.title;
        document.getElementById("modal-subtitle").textContent = project.subtitle;
        document.getElementById("modal-details").textContent = project.details;
        document.getElementById("modal-cta-label").textContent = project.ctaLabel;
        document.getElementById("modal-cta-link").href = project.url;

        if (project.youtubeId) {
          modalYtWrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0" title="${project.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="h-full w-full border-0"></iframe>`;
          modalYtWrap.classList.remove("hidden");
        } else {
          modalYtWrap.innerHTML = "";
          modalYtWrap.classList.add("hidden");
        }

        const stepsBox = document.getElementById("modal-build-steps");
        const stepsList = document.getElementById("modal-build-list");
        if (project.buildSteps && project.buildSteps.length) {
          stepsList.innerHTML = project.buildSteps
            .map(
              (s) => `<li class="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm"><i data-lucide="check-circle-2" class="mt-0.5 h-4 w-4 shrink-0 text-stone-300"></i><span>${s}</span></li>`
            )
            .join("");
          stepsBox.classList.remove("hidden");
        } else {
          stepsBox.classList.add("hidden");
        }

        document.getElementById("modal-tech-stack").innerHTML = project.techStack
          .map((t) => `<span class="rounded-lg border border-stone-300/20 bg-stone-200/10 px-3 py-1 font-mono text-xs text-stone-100">${t}</span>`)
          .join("");

        modalBackdrop.classList.remove("hidden");
        modalBackdrop.classList.add("flex");
        document.body.style.overflow = "hidden";
        if (window.lucide) window.lucide.createIcons();
      }

      function closeProjectModal() {
        modalBackdrop.classList.add("hidden");
        modalBackdrop.classList.remove("flex");
        modalYtWrap.innerHTML = "";
        document.body.style.overflow = "";
      }

      document.getElementById("modal-close-x").addEventListener("click", closeProjectModal);
      document.getElementById("modal-close-btn").addEventListener("click", closeProjectModal);
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeProjectModal();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modalBackdrop.classList.contains("hidden")) closeProjectModal();
      });

      // 4. ChromaGrid Spotlight Tracking (GPU-lightweight)
      function initChromaGrid() {
        if (window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches) return;
        const root = document.getElementById("chroma-grid-root");
        const l3 = document.getElementById("chroma-layer-3");
        if (!root || !l3) return;
        if (window.matchMedia("(pointer: coarse)").matches) return;

        let curX = 200, curY = 200, tgtX = 200, tgtY = 200, active = false, raf = 0;
        function step() {
          curX += (tgtX - curX) * 0.18;
          curY += (tgtY - curY) * 0.18;
          root.style.setProperty("--x", curX.toFixed(1) + "px");
          root.style.setProperty("--y", curY.toFixed(1) + "px");
          if (Math.abs(tgtX - curX) > 0.5 || Math.abs(tgtY - curY) > 0.5) {
            raf = requestAnimationFrame(step);
          } else {
            raf = 0;
          }
        }
        root.addEventListener("pointermove", (e) => {
          const rect = root.getBoundingClientRect();
          tgtX = e.clientX - rect.left;
          tgtY = e.clientY - rect.top;
          if (!active) {
            active = true;
            l3.style.opacity = "1";
          }
          if (!raf) raf = requestAnimationFrame(step);
        });
        root.addEventListener("pointerleave", () => {
          active = false;
          l3.style.opacity = "0";
        });
      }

      // 5. Holographic 3D Tilt Profile Card
      function initProfileCard() {
        const wrap = document.getElementById("profile-card-wrap");
        const shell = document.getElementById("profile-card-shell");
        if (!wrap || !shell) return;
        if (window.matchMedia("(pointer: coarse)").matches) return;

        let targetX = 50, targetY = 50, currentX = 50, currentY = 50;
        let targetOpacity = 0, currentOpacity = 0, rafId = 0, lastTime = performance.now();

        function applyVars() {
          const cx = currentX - 50;
          const cy = currentY - 50;
          const dist = Math.min(Math.hypot(cx, cy) / 50, 1);
          const bgX = 35 + (currentX / 100) * 30;
          const bgY = 35 + (currentY / 100) * 30;
          wrap.style.setProperty("--pointer-x", currentX.toFixed(2) + "%");
          wrap.style.setProperty("--pointer-y", currentY.toFixed(2) + "%");
          wrap.style.setProperty("--background-x", bgX.toFixed(2) + "%");
          wrap.style.setProperty("--background-y", bgY.toFixed(2) + "%");
          wrap.style.setProperty("--pointer-from-center", dist.toFixed(3));
          wrap.style.setProperty("--rotate-x", (-(cx / 3.8)).toFixed(2) + "deg");
          wrap.style.setProperty("--rotate-y", (cy / 3.8).toFixed(2) + "deg");
          wrap.style.setProperty("--card-opacity", currentOpacity.toFixed(3));
        }

        function tick(now) {
          const dt = Math.min((now - lastTime) / 1000, 0.05);
          lastTime = now;
          const k = 1 - Math.exp(-dt / 0.14);
          currentX += (targetX - currentX) * k;
          currentY += (targetY - currentY) * k;
          currentOpacity += (targetOpacity - currentOpacity) * k;
          applyVars();
          if (Math.abs(targetX - currentX) < 0.04 && Math.abs(targetY - currentY) < 0.04 && Math.abs(targetOpacity - currentOpacity) < 0.005) {
            rafId = 0;
          } else {
            rafId = requestAnimationFrame(tick);
          }
        }

        function startLoop() {
          if (!rafId) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(tick);
          }
        }

        function update(e) {
          const rect = shell.getBoundingClientRect();
          const x = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
          const y = Math.min(Math.max(e.clientY - rect.top, 0), rect.height);
          targetX = (x / (rect.width || 1)) * 100;
          targetY = (y / (rect.height || 1)) * 100;
          targetOpacity = 1;
          startLoop();
        }

        shell.addEventListener("pointerenter", update);
        shell.addEventListener("pointermove", update);
        shell.addEventListener("pointerleave", () => {
          targetX = 50; targetY = 50; targetOpacity = 0;
          startLoop();
        });
      }


      // 7. Navbar Scroll + Mobile Drawer + Smooth Navigation + ScrollSpy
      function initNavigation() {
        const navbar = document.getElementById("main-navbar");
        const bottomBlur = document.getElementById("bottom-blur");
        const footerWrap = document.getElementById("footer-wrap");
        const mobileBtn = document.getElementById("mobile-menu-btn");
        const mobileDrawer = document.getElementById("mobile-nav-drawer");
        const iconOpen = document.getElementById("menu-icon-open");
        const iconClose = document.getElementById("menu-icon-close");

        function setMobileOpen(open) {
          mobileBtn.setAttribute("aria-expanded", String(open));
          mobileDrawer.classList.toggle("hidden", !open);
          iconOpen.classList.toggle("hidden", open);
          iconClose.classList.toggle("hidden", !open);
        }

        mobileBtn.addEventListener("click", () => {
          setMobileOpen(mobileDrawer.classList.contains("hidden"));
        });

        document.addEventListener("click", (e) => {
          const trigger = e.target.closest("[data-nav-link]");
          if (!trigger) return;
          e.preventDefault();
          const href = trigger.getAttribute("data-nav-link");
          const target = document.querySelector(href);
          setMobileOpen(false);
          if (target) { if (window.__lenis) { window.__lenis.scrollTo(target, { offset: -64, duration: 1.15 }); } else { target.scrollIntoView({ behavior: "smooth", block: "start" }); } }
        });

        window.addEventListener("scroll", () => {
          const scrolled = window.scrollY > 24;
          navbar.className = scrolled
            ? "fixed inset-x-0 top-0 z-50 transition-all duration-300 border-b border-white/[0.08] bg-[#09090b]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.55)]"
            : "fixed inset-x-0 top-0 z-50 transition-all duration-300 bg-transparent";

          if (bottomBlur && footerWrap) {
            const footerTop = footerWrap.getBoundingClientRect().top;
            const vh = window.innerHeight;
            bottomBlur.style.opacity = String(footerTop >= vh ? 1 : Math.max(0, footerTop / vh));
          }
        }, { passive: true });

        // ScrollSpy
        const sections = ["home", "about", "project", "contact"]
          .map((id) => document.getElementById(id))
          .filter(Boolean);

        function setActive(id) {
          document.querySelectorAll(".nav-pill").forEach((el) => {
            const active = el.dataset.section === id;
            el.className = active
              ? "nav-pill relative inline-flex min-h-10 items-center rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 text-white border border-red-700/55 bg-red-950/35 shadow-[0_0_18px_rgba(153,27,27,0.28)]"
              : "nav-pill relative inline-flex min-h-10 items-center rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 text-zinc-300 hover:text-white";
          });
          document.querySelectorAll(".mobile-nav-pill").forEach((el) => {
            const active = el.dataset.section === id;
            el.className = active
              ? "mobile-nav-pill flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium border border-stone-300/30 bg-stone-200/10 text-white"
              : "mobile-nav-pill flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white";
            const dot = el.querySelector(".mobile-dot");
            if (dot) dot.classList.toggle("hidden", !active);
          });
          document.querySelectorAll("[data-dock-section]").forEach((el) => {
            const active = el.dataset.dockSection === id;
            el.className = active
              ? "dock-btn relative flex cursor-pointer items-center justify-center rounded-xl border border-red-700/65 bg-gradient-to-b from-red-900/45 to-red-950/35 text-white shadow-[0_0_18px_rgba(153,27,27,0.38)]"
              : "dock-btn relative flex cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-zinc-900/90 text-zinc-300 hover:border-stone-300/40 hover:bg-stone-800/60 hover:text-white";
          });
          document.querySelectorAll("[data-dock-dot]").forEach((el) => {
            const active = el.dataset.dockDot === id;
            el.className = active
              ? "mt-1 h-1 w-1 rounded-full bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.85)] transition-all duration-300 scale-100"
              : "mt-1 h-1 w-1 rounded-full bg-transparent transition-all duration-300 scale-0";
          });
        }

        const spy = new IntersectionObserver(
          (entries) => {
            const visible = entries.filter((en) => en.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
            if (visible.length > 0) setActive(visible[0].target.id);
          },
          { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
        );
        sections.forEach((s) => spy.observe(s));
      }

      // 8. macOS Dock Magnification
      function initMacOSDock() {
        const dock = document.getElementById("macos-dock");
        if (!dock || window.matchMedia("(pointer: coarse)").matches) return;
        const buttons = Array.from(dock.querySelectorAll(".dock-btn"));

        dock.addEventListener("mousemove", (e) => {
          buttons.forEach((btn) => {
            const rect = btn.getBoundingClientRect();
            const dist = Math.abs(e.clientX - (rect.left + rect.width / 2));
            const factor = Math.max(0, 1 - dist / 135);
            const size = 44 + factor * 18;
            btn.style.width = size.toFixed(1) + "px";
            btn.style.height = size.toFixed(1) + "px";
          });
        });

        dock.addEventListener("mouseleave", () => {
          buttons.forEach((btn) => {
            btn.style.width = "44px";
            btn.style.height = "44px";
          });
        });
      }


      // 10 & 11. GSAP ScrollTrigger + Lenis Smooth Scroll Engine
      function initScrollReveals() {
        const isMobileDevice = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
        const wordContainer = document.getElementById("about-scroll-words");
        if (!isMobileDevice && wordContainer && !wordContainer.dataset.wordsSplit) {
          wordContainer.dataset.wordsSplit = "1";
          const walk = document.createTreeWalker(wordContainer, NodeFilter.SHOW_TEXT);
          const textNodes = [];
          while (walk.nextNode()) {
            if (walk.currentNode.nodeValue && walk.currentNode.nodeValue.trim()) {
              textNodes.push(walk.currentNode);
            }
          }
          textNodes.forEach((node) => {
            const frag = document.createDocumentFragment();
            const parts = node.nodeValue.split(/(\s+)/);
            parts.forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(part));
              } else {
                const span = document.createElement("span");
                span.className = "scroll-word";
                span.textContent = part;
                frag.appendChild(span);
              }
            });
            node.parentNode.replaceChild(frag, node);
          });
        }

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

        if (hasGSAP && !prefersReduced) {
          window.gsap.registerPlugin(window.ScrollTrigger);

          window.__observeReveals = (root = document) => {
            // Batch staggered reveals for dynamic grids (Tools & Projects)
            const toolCards = Array.from(root.querySelectorAll("#tools-grid > .reveal-item:not([data-gsap-bound])"));
            if (toolCards.length) {
              toolCards.forEach((el) => { el.dataset.gsapBound = "1"; el.style.transition = "none"; });
              window.gsap.set(toolCards, { opacity: 0, y: 26, scale: 0.94 });
              window.ScrollTrigger.batch(toolCards, {
                start: "top 88%",
                once: true,
                onEnter: (batch) => {
                  window.gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.7,
                    stagger: 0.055,
                    ease: "power3.out",
                    clearProps: "transform",
                    onStart: () => batch.forEach((el) => el.classList.add("is-visible")),
                  });
                },
              });
            }

            const projCards = Array.from(root.querySelectorAll("#projects-grid > .reveal-item:not([data-gsap-bound])"));
            if (projCards.length) {
              projCards.forEach((el) => { el.dataset.gsapBound = "1"; el.style.transition = "none"; });
              window.gsap.set(projCards, { opacity: 0, y: 34, scale: 0.96 });
              window.ScrollTrigger.batch(projCards, {
                start: "top 86%",
                once: true,
                onEnter: (batch) => {
                  window.gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out",
                    clearProps: "transform",
                    onStart: () => batch.forEach((el) => el.classList.add("is-visible")),
                  });
                },
              });
            }

            // Directional Fade & Slide for sections & panels
            const items = Array.from(root.querySelectorAll(".reveal-item:not([data-gsap-bound])"));
            items.forEach((el) => {
              el.dataset.gsapBound = "1";
              el.style.transition = "none";
              const fromVars = { opacity: 0, y: 30, x: 0 };
              if (el.classList.contains("reveal-slide-left")) { fromVars.x = -38; fromVars.y = 0; }
              else if (el.classList.contains("reveal-slide-right")) { fromVars.x = 38; fromVars.y = 0; }
              window.gsap.fromTo(
                el,
                fromVars,
                {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  duration: 0.82,
                  ease: "power3.out",
                  clearProps: "transform",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    once: true,
                    onEnter: () => el.classList.add("is-visible"),
                  },
                }
              );
            });
            window.ScrollTrigger.refresh();
          };
          window.__observeReveals(document);
        } else {
          // Graceful fallback if reduced motion or GSAP unavailable
          const revealObs = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                  revealObs.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.08 }
          );
          window.__observeReveals = (root = document) => {
            root.querySelectorAll(".reveal-item:not(.is-visible)").forEach((el) => revealObs.observe(el));
          };
          window.__observeReveals(document);
        }

        // CountUp Stats (Scroll-triggered)
        const countObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const el = entry.target;
              const target = parseInt(el.dataset.target || "0", 10);
              const start = performance.now();
              const dur = 1200;
              function tick(now) {
                const p = Math.min((now - start) / dur, 1);
                const eased = 1 - Math.pow(1 - p, 3);
                el.textContent = String(Math.round(eased * target));
                if (p < 1) requestAnimationFrame(tick);
              }
              requestAnimationFrame(tick);
              countObs.unobserve(el);
            });
          },
          { threshold: 0.4 }
        );
        document.querySelectorAll(".countup-val").forEach((el) => countObs.observe(el));
      }

      function initParallaxAndProgress() {
        const progressBar = document.getElementById("scroll-progress-bar");
        const bgLayer = document.getElementById("parallax-bg-newspaper");
        const orbLayer = document.getElementById("parallax-depth-orbs");
        const depthNodes = Array.from(document.querySelectorAll("[data-parallax-depth]"));
        const marqueeNodes = Array.from(document.querySelectorAll("[data-scroll-marquee]"));
        const wordContainer = document.getElementById("about-scroll-words");
        const scrollWords = wordContainer ? Array.from(wordContainer.querySelectorAll(".scroll-word")) : [];
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const isCoarse = window.matchMedia("(pointer: coarse)").matches;
        const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
        const hasLenis = typeof window.Lenis !== "undefined";

        // Native compositor-thread scrolling (zero JS scroll hijacking / zero frame drops)
        window.__lenis = null;

        // Lightweight GPU progress bar on passive scroll
        if (progressBar) {
          let progTicking = false;
          const updateProgress = () => {
            progTicking = false;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
            progressBar.style.transform = `scaleX(${ratio})`;
          };
          window.addEventListener("scroll", () => {
            if (!progTicking) {
              progTicking = true;
              requestAnimationFrame(updateProgress);
            }
          }, { passive: true });
          updateProgress();
        }

        // Make About words crisp immediately without 80-span per-frame scrub
        scrollWords.forEach((w) => w.classList.add("word-lit"));

        if (hasGSAP && !prefersReduced) {
          window.gsap.registerPlugin(window.ScrollTrigger);
          marqueeNodes.forEach((m) => {
            window.gsap.fromTo(
              m,
              { x: 0 },
              {
                x: -240,
                ease: "none",
                scrollTrigger: {
                  trigger: m.parentElement || m,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                  fastScrollEnd: true,
                },
              }
            );
          });
        }
      }

      // 12. Subtle Custom Cursor (Desktop Fine-Pointer Only)
      function initCustomCursor() {
        const ring = document.getElementById("cursor-ring");
        const dot = document.getElementById("cursor-dot");
        if (!ring || !dot) return;
        if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let mx = -100, my = -100, rx = -100, ry = -100, visible = false, raf = 0;
        const interactiveSelector = "a, button, input, textarea, [role='button'], .project-card-btn";

        function tick() {
          rx += (mx - rx) * 0.18;
          ry += (my - ry) * 0.18;
          ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
          dot.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
          if (Math.abs(mx - rx) > 0.2 || Math.abs(my - ry) > 0.2) {
            raf = requestAnimationFrame(tick);
          } else {
            raf = 0;
          }
        }

        window.addEventListener("pointermove", (e) => {
          mx = e.clientX;
          my = e.clientY;
          if (!visible) {
            visible = true;
            rx = mx; ry = my;
            ring.style.opacity = "1";
            dot.style.opacity = "1";
          }
          const hoverEl = e.target && e.target.closest ? e.target.closest(interactiveSelector) : null;
          ring.classList.toggle("is-hovering", Boolean(hoverEl));
          if (!raf) raf = requestAnimationFrame(tick);
        }, { passive: true });

        window.addEventListener("pointerdown", () => ring.classList.add("is-pressed"));
        window.addEventListener("pointerup", () => ring.classList.remove("is-pressed"));
        document.addEventListener("mouseleave", () => {
          visible = false;
          ring.style.opacity = "0";
          dot.style.opacity = "0";
        });
      }

      // 13. Minimal Thanks-To Footer Dynamic Year & Credits Drawer
      function initMinimalFooter() {
        const yearEl = document.getElementById("footer-year");
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());

        const btn = document.getElementById("thanks-toggle-btn");
        const drawer = document.getElementById("special-thanks-drawer");
        const chevron = document.getElementById("thanks-toggle-chevron");
        if (!btn || !drawer) return;

        btn.addEventListener("click", () => {
          const isOpen = drawer.classList.toggle("is-open");
          btn.setAttribute("aria-expanded", String(isOpen));
          if (chevron) chevron.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
        });
      }

      // Initialize Everything
      initHeroHeading();
      function initOffscreenCharPauser() {
        if (!("IntersectionObserver" in window)) return;
        const rhObs = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              entry.target.classList.toggle("rh-paused", !entry.isIntersecting);
            }
          },
          { rootMargin: "120px 0px" }
        );
        const observeAllChars = () => {
          document.querySelectorAll(".rh-perch, .rh-perch-btn").forEach((el) => {
            if (!el.dataset.rhObserved) {
              el.dataset.rhObserved = "1";
              rhObs.observe(el);
            }
          });
        };
        observeAllChars();
        setTimeout(observeAllChars, 460);
      }

      initButtonCharacters();
      initOffscreenCharPauser();
      bindImageFade(document);
      initToolsGrid();
      initProjectsGrid();
      initChromaGrid();
      initProfileCard();

      if (window.initLanyard3D) window.initLanyard3D();
      if (window.initClown3D) window.initClown3D();
      initNavigation();
      initMacOSDock();
      if (window.initContact) window.initContact();
      initScrollReveals();
      initParallaxAndProgress();
      initCustomCursor();
      function initLoveEasterEgg() {
        const trigger = document.getElementById("love-easter-egg-trigger");
        const overlay = document.getElementById("love-easter-egg");
        const particlesLayer = document.getElementById("love-particles-layer");
        const closeBtn = document.getElementById("love-easter-close");
        if (!trigger || !overlay || !particlesLayer) return;

        let spawned = false;
        const spawnHearts = () => {
          if (spawned) return;
          spawned = true;
          const isMob = window.innerWidth < 768;
          const count = isMob ? 14 : 24;
          const frag = document.createDocumentFragment();
          for (let i = 0; i < count; i++) {
            const span = document.createElement("span");
            span.className = "love-float-particle text-rose-400 select-none";
            span.textContent = "❤";
            const size = 16 + Math.floor(Math.random() * 24);
            const left = Math.floor(Math.random() * 96) + 2;
            const dur = (3.4 + Math.random() * 2.8).toFixed(2);
            const delay = (Math.random() * 2.6).toFixed(2);
            const drift = Math.floor((Math.random() - 0.5) * 90);
            const rot = Math.floor((Math.random() - 0.5) * 40);
            const op = (0.45 + Math.random() * 0.45).toFixed(2);
            span.style.left = left + "%";
            span.style.fontSize = size + "px";
            span.style.setProperty("--dur", dur + "s");
            span.style.setProperty("--delay", "-" + delay + "s");
            span.style.setProperty("--drift", drift + "px");
            span.style.setProperty("--rot", rot + "deg");
            span.style.setProperty("--op", op);
            frag.appendChild(span);
          }
          particlesLayer.appendChild(frag);
        };

        const openLove = () => {
          spawnHearts();
          overlay.classList.remove("hidden");
          overlay.setAttribute("aria-hidden", "false");
          requestAnimationFrame(() => overlay.classList.add("is-open"));
        };
        const closeLove = () => {
          overlay.classList.remove("is-open");
          overlay.setAttribute("aria-hidden", "true");
          setTimeout(() => {
            if (!overlay.classList.contains("is-open")) overlay.classList.add("hidden");
          }, 340);
        };

        trigger.addEventListener("click", openLove);
        if (closeBtn) closeBtn.addEventListener("click", closeLove);
        overlay.addEventListener("click", (e) => {
          if (e.target === overlay) closeLove();
        });
        window.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && overlay.classList.contains("is-open")) closeLove();
        });
      }

      initMinimalFooter();
      initLoveEasterEgg();
      if (window.lucide) window.lucide.createIcons();
      }
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootApp, { once: true });
      } else {
        bootApp();
      }
    })();
