// Labelled drawings based on the board drawings of the anatomy classes, redrawn for this site: simplified and not to scale.
// Which topic shows which drawing is written in the topic files ("~ drawingid"), see tools/mini.py.
import { DRAWKIT } from './drawings.js';

(() => {
  const { L, T, A, many, add } = DRAWKIT;
  const line = (d, c = '') => `<path class="line ${c}" d="${d}"/>`;
  const dot = (x, y, n, c = 'r') => `<circle class="${c}" cx="${x}" cy="${y}" r="11"/>${T(n, x, y + 5, 'small')}`;

  /* ---------- Abdominal wall ---------- */
  const sheath = (y, up) => `<rect class="r" x="170" y="${y - 26}" width="150" height="50" rx="24"/><rect class="w" x="134" y="${y - 48}" width="18" height="92"/>
     ${[['External oblique', -54, 'g'], ['Internal oblique', -16, 'v'], ['Transversus', 22, 'y']].map(([t, d, c]) => `<rect class="${c}" x="440" y="${y + d}" width="180" height="28" rx="12"/>${T(t, 530, y + d + 20, 'small')}`).join('')}
     ${line(`M440 ${y - 40}Q380 ${y - 46} 330 ${y - 46}H152`, 'gs')}${line(`M440 ${y - 2}Q376 ${y - 6} 352 ${y - 22}Q336 ${y - 39} 306 ${y - 39}H152`, 'vs')}
     ${up ? line(`M440 ${y - 2}Q376 ${y + 4} 352 ${y + 18}Q336 ${y + 32} 306 ${y + 32}H152`, 'vs') + line(`M440 ${y + 36}Q380 ${y + 41} 320 ${y + 41}H152`, 'ys') : line(`M440 ${y + 36}Q380 ${y + 30} 348 ${y - 10}Q334 ${y - 32} 304 ${y - 32}H152`, 'ys')}
     ${line(`M60 ${y + 56}H620`, 'bs')}${line(`M60 ${y + 66}H620`, 'rs dash')}${T('Rectus', 245, y + 5)}`;
  add('rectussheath', 'Rectus sheath, cut across: above and below the arcuate line', 420,
    `${T('Above the arcuate line: the internal oblique splits', 12, 30, '', 'start')}${sheath(104, true)}${T('Below: all three aponeuroses pass in front', 12, 220, '', 'start')}${sheath(296, false)}
     ${L('Linea alba', 12, 300, 140, 290)}${L('Transversalis fascia', 12, 404, 200, 352)}${L('Peritoneum', 420, 404, 400, 362)}`);

  add('inguinalback', 'Back wall of the inguinal canal and its ligaments (right side, from the front)', 420,
    `<path class="s soft" d="M60 330Q90 230 40 160L500 100L560 330z"/>${line('M116 214L480 330', 'thick')}${line('M280 50L300 270', 'ys xthick')}${line('M284 274Q276 180 250 40', 'rs thick')}
     ${many(6, i => line(`M${306 + i * 20} ${276 + i * 6}Q${370 + i * 12} ${210 + i * 4} ${440 + i * 8} ${180 - i * 14}`, 'vs'))}
     ${many(6, i => line(`M${392 + i * 14} ${304 + i * 4}L${402 + i * 14} 120`, 'bs'))}${many(5, i => line(`M${440 + i * 9} ${318 + i * 3}Q520 ${280 - i * 12} 590 ${270 - i * 22}`, 'gs dash'))}
     <ellipse class="w" cx="236" cy="236" rx="28" ry="20"/><circle class="w" cx="480" cy="330" r="13"/><circle class="w" cx="110" cy="212" r="15"/>
     ${L('Anterior superior iliac spine', 12, 180, 108, 206)}${L('Deep inguinal ring', 12, 90, 226, 226)}${L('Inferior epigastric artery', 12, 40, 254, 60)}${L('Interfoveolar ligament', 628, 40, 282, 74, 'e')}${L('Henle’s ligament', 628, 80, 444, 134, 'e')}${L('Conjoint tendon', 628, 120, 470, 126, 'e')}${L('Reflex ligament', 628, 200, 584, 228, 'e')}${L('Inguinal ligament', 12, 340, 214, 246)}${L('Pubic tubercle', 628, 396, 482, 342, 'e')}`);

  add('umbilicalfolds', 'Anterior wall seen from behind: folds, fossae and hernias', 450,
    `<circle class="w" cx="320" cy="34" r="14"/><path class="b soft" d="M286 330Q320 306 354 330Q366 392 320 398Q274 392 286 330z"/>
     ${line('M320 48V318', 'thick')}${line('M312 46Q270 210 190 380M328 46Q370 210 450 380', 'ys thick')}${line('M122 200Q106 300 70 390M518 200Q534 300 570 390', 'rs thick')}${line('M132 200Q116 300 80 390M508 200Q524 300 560 390', 'bs')}
     ${[['3', 288, 280], ['3', 352, 280], ['2', 190, 280], ['2', 450, 280], ['1', 64, 280], ['1', 576, 280]].map(([n, x, y]) => dot(x, y, n)).join('')}
     ${L('Umbilicus', 380, 34, 334, 34)}${L('Median fold: urachus', 628, 100, 322, 118, 'e')}${L('Medial fold: closed umbilical artery', 628, 150, 352, 152, 'e')}${L('Lateral fold: epigastric vessels', 12, 160, 122, 216)}${L('Bladder', 320, 364, null, null, 'm')}
     ${T('1 lateral fossa: indirect hernia · 2 medial fossa: direct hernia', 320, 418, 'small')}${T('3 supravesical fossa: rare internal oblique hernia', 320, 440, 'small')}`);

  add('cordsection', 'Spermatic cord, cut across', 340,
    `<circle class="s" cx="320" cy="170" r="136"/><circle class="w" cx="320" cy="170" r="120"/><path class="line thick" d="M250 160H390"/>
     <circle class="r" cx="320" cy="100" r="16"/>${many(10, i => { const a = i / 10 * 6.283; return `<circle class="b" cx="${(320 + 52 * Math.cos(a)).toFixed(1)}" cy="${(100 + 34 * Math.sin(a)).toFixed(1)}" r="7"/>`; })}
     <circle class="y" cx="300" cy="222" r="22"/><circle class="w" cx="300" cy="222" r="7"/><circle class="r" cx="340" cy="244" r="8"/><circle class="r" cx="380" cy="216" r="9"/>${many(5, i => `<circle class="b" cx="${268 + i * 24}" cy="${268 - Math.abs(i - 2) * 6}" r="6"/>`)}
     ${L('Testicular artery', 12, 60, 310, 96)}${L('Pampiniform plexus', 628, 60, 374, 92, 'e')}${T('Closed peritoneo-', 12, 146, '', 'start')}${L('vaginal canal', 12, 166, 252, 160)}${L('Vas deferens', 12, 230, 280, 222)}${L('Artery of the vas', 628, 290, 346, 248, 'e')}${L('Cremasteric artery', 628, 200, 388, 214, 'e')}${L('Three fasciae', 12, 316, 224, 262)}${T('Front', 320, 24, 'dim')}${T('Back', 320, 330, 'dim')}`);

  /* ---------- Peritoneum and digestive organs ---------- */
  add('peritcross', 'Peritoneum, cut across: above and below the transverse mesocolon', 400,
    `${T('Above', 165, 24)}${T('Below', 475, 24)}
     <ellipse class="s" cx="165" cy="180" rx="146" ry="136"/><ellipse class="w" cx="165" cy="180" rx="134" ry="124"/><path class="r" d="M150 70Q50 80 38 190Q60 226 104 210Q130 150 172 118z"/><ellipse class="b soft" cx="196" cy="172" rx="60" ry="16"/><circle class="y" cx="208" cy="124" r="34"/><path class="v" d="M288 130Q300 190 268 206Q250 170 262 140z"/><path class="y" d="M140 206Q200 180 262 186Q262 204 200 208Q160 222 140 206z"/>
     ${line('M158 58L152 82', 'gs thick')}${line('M172 124L178 128M240 138L260 152M262 196L268 200', 'gs thick')}<ellipse class="s" cx="96" cy="246" rx="20" ry="26"/><ellipse class="s" cx="238" cy="246" rx="20" ry="26"/><circle class="w" cx="166" cy="266" r="26"/><circle class="b" cx="146" cy="230" r="10"/><circle class="r" cx="182" cy="228" r="10"/>
     <ellipse class="s" cx="475" cy="180" rx="146" ry="136"/><ellipse class="w" cx="475" cy="180" rx="134" ry="124"/>${line('M486 218L456 112M486 218L506 104', 'gs thick')}<circle class="r" cx="452" cy="96" r="20"/><circle class="r" cx="506" cy="90" r="20"/><circle class="y" cx="378" cy="206" r="24"/><circle class="y" cx="572" cy="206" r="24"/><circle class="w" cx="476" cy="268" r="26"/><ellipse class="s" cx="410" cy="254" rx="18" ry="24"/><ellipse class="s" cx="542" cy="254" rx="18" ry="24"/><circle class="b" cx="456" cy="232" r="10"/><circle class="r" cx="492" cy="230" r="10"/>
     ${T('Liver', 92, 160)}${T('Stomach', 208, 128, 'small')}${T('right', 428, 172, 'small')}${T('space', 428, 188, 'small')}${T('left', 536, 172, 'small')}${T('space', 536, 188, 'small')}
     ${L('Falciform', 12, 48, 156, 66)}${L('Lesser sac', 12, 340, 170, 172)}${L('Pancreas', 12, 366, 200, 198)}${L('Spleen', 240, 340, 274, 186)}${L('Mesentery', 628, 48, 498, 144, 'e')}${L('Paracolic gutter', 628, 366, 602, 214, 'e')}${T('Colon', 378, 211, 'small')}${T('Colon', 572, 211, 'small')}${T('Seen from below: the patient’s right is on the left', 320, 392, 'dim')}`);

  add('gastriclig', 'Ligaments of the stomach', 420,
    `<path class="s" d="M30 60Q150 30 214 66Q186 140 84 190Q34 140 30 60z"/>${line('M370 22Q500 40 560 96', 'thick')}
     ${[286, 287, 287, 285, 279, 266].map((x, i) => line(`M${196 - i * 14} ${98 + i * 12}L${x} ${112 + i * 18}`, 'gs')).join('')}${many(4, i => line(`M${372 + i * 14} ${66 + i * 14}L${412 + i * 24} ${32 + i * 10}`, 'rs'))}${many(5, i => line(`M${424 + i * 2} ${128 + i * 14}L516 ${142 + i * 5}`, 'vs'))}${many(8, i => line(`M${216 + i * 26} ${262 + Math.sin(i / 7 * 3.14) * 26 - i * 3}V318`, 'bs'))}${many(13, i => line(`M${130 + i * 32} 356V${388 - (i % 2) * 10}`, 'bs'))}
     <path class="r" d="M272 24L304 24Q302 70 322 66Q396 40 424 116Q446 226 354 268Q290 292 232 254Q206 240 190 276L160 262Q176 204 232 212Q290 214 286 152Q282 106 272 90z"/><path class="s" d="M88 322Q104 306 128 318Q150 304 174 316Q198 302 222 314Q246 300 270 312Q294 300 318 312Q342 300 366 312Q390 302 414 314Q438 304 462 316Q486 306 510 318Q548 306 556 336Q548 368 510 358H120Q80 360 88 322z"/><path class="v" d="M516 130Q560 110 580 146Q570 186 520 172z"/>
     ${T('Liver', 100, 100)}${T('Stomach', 352, 170)}${T('Transverse colon', 320, 342)}${T('Spleen', 550, 152, 'small')}${T('D1', 178, 256, 'small')}
     ${L('Diaphragm', 628, 60, 520, 66, 'e')}${L('Gastrophrenic', 628, 26, 408, 44, 'e')}${L('Hepatogastric', 12, 230, 204, 142)}${L('Gastrosplenic', 628, 214, 470, 158, 'e')}${L('Gastrocolic', 628, 280, 398, 290, 'e')}${L('Free portion of the greater omentum', 12, 410, 194, 384)}`);

  const gut = (x, wall, rows, v, y0) => `<rect class="s" x="${x}" y="50" width="240" height="${wall}" rx="8"/>${many(13, i => line(`M${x + 12 + i * 18} ${50 + wall}V${50 + wall + v}`, 'rs'))}${many(rows, r => many(4 - (r % 2), i => line(`M${x + 12 + i * 54 + (r % 2) * 27} ${y0 + r * 22}q27 34 54 0`, 'rs')))}${line(`M${x + 120} ${y0 + rows * 22 + 4}V${y0 + rows * 22 + 44}`, 'rs thick')}`;
  add('jejil', 'Jejunum and ileum: wall and arteries', 340,
    `${gut(40, 42, 1, 108, 200)}${gut(360, 22, 4, 34, 106)}${T('Jejunum', 160, 34)}${T('Ileum', 480, 34)}${T('Thick wall, tall folds', 160, 292, 'small')}${T('1–2 arcades, long straight arteries', 160, 314, 'small')}${T('Thin wall, Peyer patches', 480, 292, 'small')}${T('4–5 arcades, short straight arteries', 480, 314, 'small')}`);

  add('caecumart', 'Caecum and appendix: arteries (from the front)', 420,
    `<path class="g soft" d="M430 90Q560 60 590 150Q560 210 470 206Q440 150 430 90z"/><path class="s" d="M176 16V130Q130 160 140 230Q152 312 220 320Q290 320 298 252V226L470 236V184L298 156V16z"/><path class="y soft" d="M262 306L420 238L382 392z"/>${line('M244 314Q290 340 372 396', 'ys')}<path class="line ys" style="stroke-width:16" d="M244 314Q290 340 366 392"/>
     ${line('M600 30Q500 40 420 92', 'rs xthick')}${line('M600 30Q640 160 520 200L470 208', 'rs thick')}${line('M420 92Q340 90 318 24', 'rs')}${line('M420 92Q330 120 214 206', 'rs')}${line('M420 92Q340 170 238 276', 'rs dash')}${line('M420 92Q440 130 442 184', 'rs')}${line('M420 92Q500 200 430 262Q404 320 386 384', 'rs')}<circle class="r" cx="420" cy="92" r="8"/>
     ${L('Ascending colon', 12, 60, 196, 70)}${L('Ascending colic', 330, 20, 322, 40)}${L('Superior mesenteric', 628, 20, 590, 32, 'e')}${T('Treves area', 518, 124, 'small')}${L('Anterior caecal artery', 12, 150, 236, 190)}${L('Posterior caecal artery', 12, 380, 246, 266)}${L('Caecum', 12, 270, 176, 262)}${L('Recurrent ileal artery', 628, 260, 442, 172, 'e')}${T('Last ileal loop', 366, 216, 'small')}${L('Appendicular artery', 628, 310, 414, 298, 'e')}${L('Mesoappendix', 628, 350, 392, 350, 'e')}${L('Appendix', 628, 396, 352, 384, 'e')}`);

  add('appendpoints', 'Tender points of the appendix', 420,
    `<path class="s soft" d="M130 10Q150 120 90 240Q80 330 130 410H510Q560 330 550 240Q490 120 510 10z"/><path class="r soft" d="M110 320L282 132V320z"/>${line('M110 320L320 90', 'bs')}${line('M110 320H530', 'gs')}${line('M282 30V400', 'dash')}
     <circle class="w" cx="320" cy="90" r="9"/><circle class="w" cx="110" cy="320" r="10"/><circle class="w" cx="530" cy="320" r="10"/>
     ${dot(180, 243, 1)}${dot(215, 205, 2, 'b')}${dot(250, 167, 3)}${dot(282, 132, 4, 'v')}${dot(250, 320, 5, 'g')}${dot(282, 320, 6, 'y')}
     ${['1 McBurney 1', '2 McBurney 2', '3 Monro', '4 Morris', '5 Lanz', '6 Sonnenburg'].map((t, i) => T(t, 400, 130 + i * 26, '', 'start')).join('')}
     ${L('Umbilicus', 400, 60, 330, 86)}${L('Right pararectal line', 12, 40, 282, 48)}${L('Iacobovici triangle', 126, 364, 220, 296)}${L('Right iliac spine', 12, 402, 108, 332)}${L('Bispinous line', 628, 380, 440, 322, 'e')}`);

  add('colonsurface', 'Colon: surface and the three taeniae', 390,
    `<path class="s" d="M90 20Q70 60 90 110Q50 160 90 220Q50 280 90 330Q80 350 90 370H190Q200 350 190 330Q230 280 190 220Q230 160 190 110Q210 60 190 20z"/>${line('M90 110Q140 128 190 110M90 220Q140 238 190 220M90 330Q140 348 190 330', 'dash')}<rect class="r" x="132" y="20" width="16" height="350"/>${[60, 150, 180, 262, 296].map(y => `<ellipse class="y" cx="164" cy="${y}" rx="14" ry="10"/>`).join('')}
     ${L('Taenia', 12, 40, 134, 50)}${L('Notch', 12, 104, 86, 110)}${L('Haustrum', 8, 226, 82, 186)}${L('Omental appendix', 230, 60, 176, 62)}${L('Semilunar fold', 230, 262, 176, 226)}
     <circle class="s" cx="470" cy="190" r="56"/><circle class="w" cx="470" cy="190" r="40"/><circle class="b" cx="432" cy="150" r="10"/><circle class="y" cx="526" cy="190" r="10"/><circle class="r" cx="440" cy="238" r="10"/>${line('M426 144L340 104M436 138L346 92', 'bs')}${line('M526 180V70M526 200V340', 'ys thick')}
     ${T('Transverse colon, cut', 470, 372, 'dim')}${T('Front', 592, 230, 'dim')}${T('Back', 372, 196, 'dim')}${L('Mesocolic taenia', 350, 30, 432, 140)}${T('Omental', 592, 146)}${L('taenia', 592, 166, 536, 188, 'm')}${L('Free taenia', 330, 310, 436, 246)}${L('Omentum', 628, 60, 528, 90, 'e')}`);

  add('analcanal', 'Rectum and anal canal, cut from side to side', 430,
    `<path class="s" d="M250 14V60Q210 90 222 140Q200 190 236 250L262 300V400H284V306Q262 250 250 210Q270 150 246 130Q246 96 270 70V14zM390 14V60Q430 90 402 126Q440 180 404 250L378 300V400H356V306Q378 250 390 210Q376 170 374 126Q398 96 370 70V14z"/>
     ${line('M60 60Q180 110 236 76M580 60Q460 110 404 76', 'gs thick')}${many(4, i => line(`M250 ${292 - i * 4}L${90 + i * 10} ${240 - i * 22}M390 ${292 - i * 4}L${550 - i * 10} ${240 - i * 22}`, 'rs'))}
     ${many(4, i => `<rect class="r" x="${288 + i * 17}" y="250" width="11" height="58"/>`)}${line('M284 312l8 8l9 -8l8 8l9 -8l8 8l9 -8l8 8l12 -8', 'bs')}<rect class="g" x="262" y="306" width="22" height="50"/><rect class="g" x="356" y="306" width="22" height="50"/><path class="v" d="M258 300Q220 320 226 360Q240 394 262 398L284 398V362H258zM382 300Q420 320 414 360Q400 394 378 398L356 398V362H382z"/>${line('M284 360H356', 'rs dash')}
     ${L('Peritoneum', 12, 50, 110, 80)}${L('Kohlrausch fold', 12, 140, 260, 146)}${L('Houston valve', 628, 120, 382, 128, 'e')}${L('Levator ani', 12, 220, 140, 232)}${L('Anal columns', 628, 220, 344, 262, 'e')}${L('Pectinate line', 628, 290, 350, 314, 'e')}${L('Internal sphincter', 12, 290, 266, 318)}${L('External sphincter', 12, 360, 236, 350)}${L('Hilton’s line', 628, 384, 340, 361, 'e')}${T('Ischioanal fossa', 520, 330, 'small')}${T('Skin', 320, 384, 'small')}${T('Subperitoneal space', 520, 154, 'small')}`);

  add('rectalvessels', 'Vessels of the rectum: arteries on the left, veins on the right', 430,
    `<path class="s" d="M286 14V100Q226 146 238 220Q248 270 286 292V390H354V292Q392 270 402 220Q414 146 354 100V14z"/>${many(3, i => line(`M284 ${290 - i * 5}L216 ${262 - i * 14}M356 ${290 - i * 5}L424 ${262 - i * 14}`, 'ys'))}${line('M286 330H354', 'dash')}
     ${line('M308 14V90Q268 140 262 230M308 90Q316 140 310 220', 'rs thick')}${line('M200 60V336L286 356', 'rs thick')}${line('M200 180L244 214', 'rs thick')}${line('M332 14V90Q372 140 378 230', 'bs thick')}${line('M440 60V336L354 356', 'bs thick')}${line('M440 180L396 214', 'bs thick')}
     ${L('Superior rectal artery (IMA)', 12, 28, 306, 44)}${L('Internal iliac artery', 12, 100, 198, 110)}${L('Middle rectal artery', 12, 210, 216, 192)}${L('Internal pudendal artery', 12, 310, 198, 318)}${L('Inferior rectal artery', 12, 390, 240, 346)}
     ${L('Superior rectal vein (portal)', 628, 28, 334, 44, 'e')}${L('Internal iliac vein (caval)', 628, 60, 442, 96, 'e')}${L('Middle rectal vein', 628, 210, 424, 192, 'e')}${L('Internal pudendal vein', 628, 310, 442, 318, 'e')}${L('Inferior rectal vein', 628, 390, 400, 346, 'e')}${L('Levator ani', 12, 260, 220, 250)}${L('Pectinate line', 320, 420, 320, 332, 'm')}`);

  add('liversegments', 'Liver segments, from the front', 390,
    `<path class="r" d="M320 60Q180 20 90 120Q40 230 110 300Q190 350 290 300Q330 330 420 280Q560 240 590 150Q560 60 420 50Q360 40 320 60z"/><path class="b" d="M302 14H342V64H302z"/>
     ${line('M316 62L176 326', 'bs thick')}${line('M320 62L312 312', 'bs thick')}${line('M326 62L474 262', 'bs thick')}${line('M62 190Q190 200 316 184M416 184Q500 160 582 130', 'gs dash')}
     ${[['VII', 150, 140], ['VI', 120, 250], ['VIII', 298, 152], ['V', 256, 256], ['IV', 364, 220], ['II', 460, 116], ['III', 504, 206]].map(([t, x, y]) => T(t, x, y)).join('')}
     ${L('Inferior vena cava', 12, 30, 306, 34)}${L('Right hepatic vein', 12, 366, 184, 312)}${L('Middle hepatic vein', 320, 352, 313, 296, 'm')}${L('Left hepatic vein', 628, 340, 464, 250, 'e')}${L('Level of the portal branches', 628, 28, 540, 146, 'e')}${T('Segment I (caudate) is behind, on the vena cava.', 320, 382, 'small')}`);

  const plate = (x, y, a, n) => `<g transform="translate(${x} ${y}) rotate(${a})">${many(n, i => `<rect class="s" x="-15" y="${i * 34}" width="30" height="34"/><circle class="rf" cx="0" cy="${i * 34 + 17}" r="4"/>`)}</g>`;
  add('liverlobule', 'A slice of the hepatic lobule', 440,
    `<path class="b soft" d="M300 70L334 70V346H206z"/>${plate(286, 74, 24, 8)}${plate(350, 78, 0, 8)}${plate(396, 74, -14, 8)}${line('M374 110L410 360L430 396', 'gs thick')}<circle class="b" cx="330" cy="44" r="28"/>
     ${A('M262 350L304 160', 'bs')}${A('M384 180L402 300', 'gs')}<path class="v" d="M252 214l14 -10l14 10l-4 16l-18 2z"/>${line('M266 204v-16M280 214l12 -6M252 214l-12 -4', 'vs')}
     <circle class="b" cx="256" cy="398" r="24"/><circle class="r" cx="196" cy="402" r="14"/><circle class="g" cx="432" cy="404" r="17"/>
     ${L('Central vein', 12, 50, 304, 46)}${L('Hepatocyte plate', 12, 130, 238, 160)}${L('Space of Disse', 12, 190, 246, 192)}${L('Kupffer cell', 12, 250, 256, 226)}${L('Sinusoid: blood to the centre', 628, 40, 310, 130, 'e')}${L('Bile, the other way', 628, 200, 392, 230, 'e')}${L('Hepatic artery', 12, 370, 188, 394)}${L('Portal vein', 280, 430, 268, 414)}${L('Interlobular bile duct', 628, 370, 444, 394, 'e')}`);

  add('spleenface', 'Visceral surface of the spleen', 340,
    `<path class="v" d="M250 40Q300 10 360 40Q376 46 380 62Q396 60 404 82Q422 84 426 108Q470 200 400 290Q340 330 270 280Q190 170 250 40z"/><ellipse class="w" cx="322" cy="176" rx="18" ry="54" transform="rotate(-10 322 176)"/>${line('M268 60Q300 120 306 126M338 228Q360 250 420 250M306 220Q290 240 268 270', 'dash')}
     ${T('Stomach', 372, 130)}${T('Kidney', 264, 170)}${T('Colon', 340, 282)}
     ${L('Superior border, notched', 628, 60, 404, 82, 'e')}${L('Hilum', 628, 180, 334, 176, 'e')}${L('Gastrosplenic ligament', 628, 220, 334, 206, 'e')}${L('Splenorenal ligament', 12, 110, 308, 150)}${L('Tail of the pancreas', 12, 230, 314, 196)}${L('Left colic flexure', 628, 310, 366, 296, 'e')}`);

  add('pancarteries', 'Coeliac trunk and arteries of the pancreas', 440,
    `${line('M300 60V20', 'rs xthick')}${line('M300 60Q260 10 236 60Q220 100 184 92', 'bs')}${line('M300 60Q300 176 150 176', 'vs thick')}${line('M150 176V80L96 34M150 80L190 34M118 52L60 78', 'vs')}${line('M150 130Q180 130 184 92', 'dash')}${line('M150 176V230Q210 250 260 230', 'vs')}${line('M150 230Q90 240 90 290V340M150 230Q186 260 186 300V340', 'vs')}${line('M330 400V380Q330 420 240 420Q186 420 186 340M240 420Q90 420 90 340', 'rs')}
     ${line('M300 60Q330 180 370 130Q400 60 430 120Q450 180 480 130Q510 70 540 130L590 110M540 130L596 140M540 130L584 170', 'gs thick')}${line('M508 96V40M516 100V40', 'gs')}${line('M360 144V250M456 154V250M536 128V230Q530 250 456 250H360Q344 280 340 330', 'gs')}
     ${L('Left gastric', 210, 20, 262, 34)}${T('Coeliac trunk', 316, 54, 'small', 'start')}${L('Right gastric', 12, 134, 172, 128)}${L('Proper hepatic', 12, 106, 150, 108)}${L('Common hepatic', 174, 206, 230, 168)}${L('Gastroduodenal', 12, 204, 150, 206)}${L('Right gastro-omental', 172, 276, 238, 238)}${L('Short gastric', 628, 30, 516, 50, 'e')}${T('Dorsal', 356, 206, 'small', 'end')}${T('Great', 450, 206, 'small', 'end')}${T('Tail', 532, 206, 'small', 'end')}${T('Inferior pancreatic artery', 410, 272, 'small')}${L('Uncinate branch', 420, 330, 341, 316)}${L('Superior mesenteric artery', 628, 390, 334, 392, 'e')}${T('Posterior', 84, 326, 'small', 'end')}${T('Anterior', 194, 326, 'small', 'start')}${T('Splenic branches', 628, 90, 'small', 'end')}${T('arches', 140, 360, 'small')}`);

  /* ---------- Kidney and urinary tract ---------- */
  add('renalfascia', 'Renal fascia and fat, cut across (left side, seen from below)', 390,
    `<path class="s" d="M30 30Q400 0 590 90Q630 200 560 330H60V310H530Q590 200 560 110Q400 30 30 52z"/><circle class="w" cx="96" cy="240" r="54"/><circle class="r" cx="120" cy="156" r="20"/><path class="r" d="M160 220Q210 210 214 270Q190 310 156 300z"/><path class="r" d="M236 284Q320 272 410 290Q400 312 240 308z"/><path class="y soft" d="M180 180Q260 110 380 124Q490 140 500 200Q470 262 340 256Q220 254 180 180z"/><path class="v" d="M270 184Q290 130 370 146Q440 166 420 210Q380 244 320 226Q340 200 310 196Q276 204 270 184z"/>
     ${line('M140 180Q250 96 380 108Q500 120 516 200', 'bs thick')}${line('M190 236Q260 272 380 268Q480 262 516 200', 'gs thick')}${line('M516 200Q540 150 556 130', 'vs thick')}${line('M150 120Q300 60 470 84Q540 100 552 120', 'rs dash')}<circle class="y" cx="492" cy="112" r="17"/>
     ${T('Kidney', 366, 194)}${T('Vertebra', 96, 246, 'small')}${T('Psoas', 186, 262, 'small')}${T('Quadratus lumborum', 324, 301, 'small')}
     ${L('Prerenal fascia (Gerota)', 12, 86, 260, 122)}${L('Peritoneum', 628, 24, 400, 74, 'e')}${L('Colon', 628, 56, 500, 106, 'e')}${L('Lateroconal fascia', 628, 290, 526, 182, 'e')}${L('Perirenal fat', 628, 220, 470, 208, 'e')}${L('Retrorenal fascia (Zuckerkandl)', 628, 366, 440, 264, 'e')}${L('Pararenal fat', 12, 366, 226, 276)}${L('Aorta', 12, 150, 104, 152)}`);

  const kid = (x, s) => `<path class="s" d="M${x} 50C${x - 70 * s} 20 ${x - 160 * s} 60 ${x - 160 * s} 190C${x - 160 * s} 320 ${x - 70 * s} 360 ${x} 330C${x + 40 * s} 290 ${x - 20 * s} 250 ${x - 20 * s} 190C${x - 20 * s} 130 ${x + 40 * s} 90 ${x} 50z"/>`;
  add('kidneyfront', 'What touches the front of each kidney', 400,
    `${kid(240, 1)}${kid(400, -1)}${line('M172 48Q190 90 254 100M216 104Q180 180 190 250M96 256Q160 260 226 268M170 262Q170 306 180 334', 'dash')}${line('M468 48Q450 90 386 100M412 160Q484 136 506 78M416 196Q480 210 556 216M484 124Q504 170 502 212M480 212Q470 290 470 336', 'dash')}
     ${line('M30 270Q320 230 610 150', 'gs thick')}
     ${T('Adrenal', 224, 74, 'small')}${T('Liver', 134, 170)}${T('D2', 206, 200, 'small')}${T('Colon', 128, 296, 'small')}${T('Bowel', 212, 306, 'small')}
     ${T('Adrenal', 416, 74, 'small')}${T('Stomach', 450, 116, 'small')}${T('Spleen', 530, 150, 'small')}${T('Pancreas', 454, 184, 'small')}${T('Jejunum', 432, 270, 'small')}${T('Colon', 512, 270, 'small')}
     ${T('Right kidney', 160, 24)}${T('Left kidney', 480, 24)}${L('Root of the transverse mesocolon', 320, 384, 320, 224, 'm')}`);

  add('kidneysegments', 'Five segments of the kidney (right kidney)', 390,
    `<path class="s" d="M230 50C150 20 60 70 60 190C60 310 150 370 230 330C270 290 220 250 220 190C220 130 270 90 230 50z"/>${line('M88 104Q160 110 226 128M62 180H220M84 270Q150 250 222 238', 'dash')}
     <path class="s" d="M410 50C490 20 580 70 580 190C580 310 490 370 410 330C370 290 420 250 420 190C420 130 370 90 410 50z"/><path class="b soft" d="M420 130Q490 100 540 120V270Q490 270 422 240z"/>${line('M396 110Q460 92 556 108M398 270Q470 266 560 272', 'dash')}${line('M540 112V272', 'bs thick')}
     ${line('M320 186H280', 'rs xthick')}${line('M280 186L170 90M280 186L140 146M280 186L140 214M280 186L160 300', 'rs')}${line('M320 186H380Q440 200 490 190', 'rs thick')}
     ${T('Superior', 160, 80)}${T('Anterior superior', 132, 136, 'small')}${T('Anterior inferior', 130, 236, 'small')}${T('Inferior', 150, 316)}${T('Superior', 478, 80)}${T('Posterior', 480, 172)}${T('Inferior', 478, 310)}${T('Front', 150, 24, 'dim')}${T('Back', 490, 24, 'dim')}
     ${L('Renal artery', 320, 130, 320, 180, 'm')}${L('Retropyelic artery', 320, 384, 398, 194, 'm')}${L('Brödel line', 628, 370, 542, 262, 'e')}`);

  add('nephronmap', 'Long and short nephrons and their vessels', 450,
    `<path class="s soft" d="M20 20H620V214H20z"/>${line('M20 214H620', 'dash')}
     ${line('M50 220H400', 'rs thick')}${line('M110 220V40', 'rs thick')}${line('M110 104H166', 'rs')}${line('M176 132Q150 160 164 214q14 14 0 28q-14 14 0 28q14 14 0 28q-14 14 0 28q14 14 0 28', 'rs')}${line('M206 220V372', 'rs')}${A('M206 330V376', 'rs')}
     <circle class="w" cx="196" cy="106" r="34"/><circle class="r" cx="196" cy="106" r="23"/><circle class="w" cx="560" cy="80" r="26"/><circle class="r" cx="560" cy="80" r="17"/>
     ${line('M208 138C180 152 260 160 236 174C214 188 260 184 252 204V376Q252 404 270 404Q288 404 288 376V160C288 130 236 130 234 104C234 60 290 90 286 56C320 30 340 80 372 60L426 100', 'ys thick')}${line('M552 106C520 116 580 130 546 142V282Q546 300 532 300Q518 300 518 282V120C516 96 500 70 480 92L426 140', 'ys thick')}${line('M426 60V432', 'gs xthick')}
     ${T('Cortex', 612, 44, 'dim', 'end')}${T('Medulla', 612, 240, 'dim', 'end')}
     ${L('Interlobular artery', 12, 34, 108, 50)}${L('Glomerulus', 12, 160, 180, 112)}${L('Arcuate artery', 12, 260, 60, 222)}${L('Vasa recta', 12, 340, 158, 330)}${T('spuria', 146, 392, 'small')}${T('vera', 214, 392, 'small')}${L('Loop of Henle, long', 12, 436, 262, 400)}${L('Distal tubule', 300, 20, 290, 56)}${L('Proximal tubule', 300, 190, 246, 170)}${L('Collecting tube', 628, 370, 432, 352, 'e')}${L('Papillary duct', 628, 436, 432, 424, 'e')}${L('Loop of Henle, short', 628, 326, 536, 298, 'e')}`);

  add('ureterpoints', 'Tender points of the ureter', 410,
    `<path class="s soft" d="M130 10Q150 120 90 240Q80 330 130 400H510Q560 330 550 240Q490 120 510 10z"/>${line('M250 16V390M390 16V390', 'dash')}${line('M110 130H530', 'bs')}${line('M124 280H516', 'gs')}${line('M236 70Q262 170 250 280Q250 340 296 356M404 70Q378 170 390 280Q390 340 344 356', 'ys')}<path class="r soft" d="M190 30Q150 60 176 110Q210 116 216 80Q230 40 190 30zM450 30Q490 60 464 110Q430 116 424 80Q410 40 450 30z"/><path class="b soft" d="M286 346Q320 330 354 346Q362 392 320 394Q278 392 286 346z"/><circle class="w" cx="320" cy="130" r="9"/><circle class="w" cx="124" cy="280" r="9"/><circle class="w" cx="516" cy="280" r="9"/>
     ${dot(250, 130, 1)}${dot(390, 130, 1)}${dot(250, 280, 2)}${dot(390, 280, 2)}${dot(298, 356, 3, 'y')}${dot(342, 356, 3, 'y')}
     ${L('Umbilicus', 320, 100, 320, 122, 'm')}${L('1 Superior', 12, 110, 240, 128)}${L('2 Middle', 12, 240, 240, 276)}${L('3 Inferior: only by rectal or vaginal exam', 628, 404, 350, 366, 'e')}${L('Pararectal line', 628, 60, 390, 50, 'e')}${L('Bispinous line', 628, 250, 470, 280, 'e')}`);

  add('bladderback', 'Male bladder from behind, with the vesical triangle', 430,
    `<path class="b" d="M320 24Q340 60 420 90Q480 150 440 220Q400 280 346 312H294Q240 280 200 220Q160 150 220 90Q300 60 320 24z"/>${line('M180 20Q200 80 232 134M460 20Q440 80 408 134', 'ys xthick')}<path class="v" d="M218 160Q180 210 230 260Q270 300 300 316L290 280Q276 240 262 200Q246 150 218 160zM422 160Q460 210 410 260Q370 300 340 316L350 280Q364 240 378 200Q394 150 422 160z"/>${line('M120 90Q250 110 280 190Q296 260 312 326M520 90Q390 110 360 190Q344 260 328 326', 'gs thick')}
     <path class="s" d="M264 314Q320 290 376 314Q380 366 320 374Q260 366 264 314z"/>${line('M312 324L316 346M328 324L324 346', 'gs thick')}<ellipse class="r" cx="320" cy="388" rx="34" ry="13"/>${line('M320 312V420', 'bs thick')}${line('M232 136H408L320 308z', 'rs dash')}
     ${T('Vesical triangle', 320, 166, 'small')}${L('Ureter', 12, 40, 184, 36)}${L('Vas deferens', 12, 110, 144, 94)}${L('Ampulla of the vas', 628, 110, 366, 176, 'e')}${L('Seminal vesicle', 12, 250, 212, 220)}${L('Ejaculatory duct', 628, 290, 330, 330, 'e')}${L('Prostate', 12, 340, 270, 340)}${L('External sphincter', 628, 380, 350, 388, 'e')}${L('Urethra', 12, 416, 318, 414)}`);

  /* ---------- Female organs ---------- */
  add('adnexa', 'Uterus, tube and ovary with their ligaments (from behind)', 390,
    `<path class="g soft" d="M250 90Q420 60 560 110L470 190L250 120z"/><path class="r" d="M140 80Q200 40 260 80L256 210L230 250V320H170V250L144 210z"/>${line('M258 86Q400 40 520 70Q590 90 580 150', 'rs')}${line('M258 100Q400 66 500 92Q540 104 536 150', 'rs')}${line('M580 150l-6 16l-8 -12l-6 18l-8 -14l-6 14l-10 -22', 'rs')}
     <ellipse class="v" cx="420" cy="196" rx="60" ry="30"/><path class="y soft" d="M366 180Q420 140 474 180L470 150H370z"/>${line('M258 110L362 194', 'bs thick')}${line('M478 186L536 160', 'ys thick')}${line('M614 48Q570 70 548 112Q520 150 480 190', 'rs thick')}${line('M256 118Q290 260 400 360', 'gs thick')}
     ${T('Uterus', 200, 150)}${T('Cervix', 200, 300, 'small')}${T('Ovary', 420, 202)}${T('Mesosalpinx', 390, 130, 'small')}
     ${L('Fundus', 12, 40, 190, 62)}${L('Isthmus', 270, 40, 300, 76)}${L('Ampulla', 400, 30, 470, 66)}${L('Suspensory ligament', 628, 26, 604, 52, 'e')}${L('Fimbriae', 628, 210, 562, 166, 'e')}${L('Mesovarium', 628, 250, 446, 172, 'e')}${L('Tubo-ovarian ligament', 628, 290, 500, 176, 'e')}${L('Proper ligament of the ovary', 628, 330, 300, 146, 'e')}${L('Round ligament', 628, 370, 372, 334, 'e')}`);

  add('fundalheight', 'Height of the uterus during pregnancy', 440,
    `<path class="s soft" d="M180 10Q200 120 150 230Q120 340 190 430H450Q520 340 490 230Q440 120 460 10z"/><path class="line" d="M250 14Q300 40 320 60Q340 40 390 14"/>${line('M320 34V60', 'thick')}<ellipse class="w" cx="320" cy="404" rx="28" ry="14"/><circle class="w" cx="320" cy="226" r="7"/>
     ${[[12, 384], [16, 306], [20, 226], [24, 196], [28, 176], [32, 142], [36, 76], [40, 112]].map(([w, y], i) => { const h = 404 - y, rx = 40 + h * .3; return `<path class="line ${w === 36 ? 'rs thick' : w === 40 ? 'bs dash' : 'thin'}" d="M${320 - rx} ${y + h * .32}Q${320 - rx * .8} ${y} 320 ${y}T${320 + rx} ${y + h * .32}"/>${T(w, i % 2 ? 336 + rx * .2 : 304 - rx * .2, y - 4, 'small')}`; }).join('')}
     ${L('Xiphoid process', 628, 40, 326, 54, 'e')}${L('36 weeks: highest', 12, 90, 272, 88)}${L('40 weeks: head engaged', 628, 130, 376, 122, 'e')}${L('Umbilicus: 20 weeks', 12, 240, 312, 228)}${L('Pubic symphysis: 12 weeks', 628, 410, 344, 404, 'e')}`);

  /* ---------- Year 1: axilla ---------- */
  add('axillaryart', 'Axillary artery and its branches (right side, from the front)', 420,
    `${line('M600 60Q420 90 320 150Q210 220 180 390', 'rs')}<path class="line rs" style="stroke-width:16" d="M600 60Q420 90 320 150Q210 220 180 390"/><path class="y soft" d="M250 40L470 250L380 310L230 50z"/>${line('M250 40L470 250L380 310L230 50z', 'ys')}${line('M540 24V110M130 380H240', 'dash')}
     ${line('M490 82Q490 140 530 170', 'rs')}${line('M372 122V60M372 122L300 40M372 122L210 110M372 122Q440 220 500 220', 'rs')}${line('M330 146Q360 260 420 360', 'rs')}${line('M242 220Q270 280 300 390M262 280Q250 310 220 300', 'rs')}${line('M198 300H120M194 322Q240 330 250 350', 'rs')}
     ${T('1', 470, 74)}${T('2', 356, 176)}${T('3', 194, 246)}
     ${L('First rib', 628, 30, 540, 36, 'e')}${L('Superior thoracic', 628, 200, 526, 168, 'e')}${L('Pectoral branch', 628, 250, 478, 218, 'e')}${L('Lateral thoracic', 628, 350, 410, 340, 'e')}${L('Thoracoacromial', 390, 30, 374, 92)}${L('Pectoralis minor', 12, 30, 240, 54)}${L('Acromial, deltoid', 12, 100, 220, 110)}${L('Circumflex scapular', 12, 270, 226, 300)}${L('Posterior', 12, 330, 126, 302)}${T('circumflex humeral', 12, 350, '', 'start')}${L('Anterior circumflex humeral', 12, 414, 246, 348)}${L('Thoracodorsal', 628, 400, 298, 382, 'e')}${L('Subscapular', 12, 200, 244, 226)}`);
})();
