/* ========== Content data ========== */
/* Texts and image paths for the people cards, Ori, Maya, Noam and the practice quiz. */
const people = [
  {
    name: 'אורי',
    image: 'images/ori-image-card.webp',
    quote: 'כשמסבירים לי הרבה דברים בבת אחת, קשה לי לזכור מה לעשות.',
    need: 'צורך בהוראות קצרות, ברורות ומדורגות.'
  },
  {
    name: 'מאיה',
    image: 'images/maya-image-card.webp',
    quote: 'רעש מקשה עליי להתרכז. כשיש הרבה קולות מסביב, קשה לי להתמקד בפעילות.',
    need: 'רגישות לרעש וצורך בסביבת פעילות מותאמת.'
  },
  {
    name: 'נועם',
    image: 'images/noam-image-card.webp',
    quote: 'קשה לי להצטרף ישר לפעילות, בלי לראות קודם מה עושים.',
    need: 'צורך בזמן הסתגלות ובאפשרויות השתתפות הדרגתיות.'
  }
];
const principles = [
  {
    title: 'מחלקים לשלבים',
    text: 'במקום לתת את כל ההוראות בבת אחת, מחלקים את הפעילות לפעולות קטנות וברורות. כך קל להתמקד בכל פעם במשימה אחת.',
    example: '1. בוחרים כרטיסייה.<br>2. מחפשים לה מקום בתמונה.<br>3. מניחים אותה במקום המתאים.'
  },
  {
    title: 'משתמשים בשפה פשוטה',
    text: 'משתמשים במשפטים קצרים, ברורים וממוקדים, ואומרים בדיוק מה מצופה מהמשתתף.',
    example: 'במקום לומר: "תנסה למצוא את הכרטיסייה שמתאימה לתמונה", נאמר: "חפש כרטיסייה עם צבע אדום."'
  },
  {
    title: 'ממחישים את ההוראות',
    text: 'נעזרים בתמונות, בכרטיסיות, באמצעים חזותיים או בהדגמה קצרה כדי להראות מה צריך לעשות.',
    example: 'נדגים כיצד לבחור כרטיסייה ולהניח אותה במקום המתאים, ונשתמש בתמונה של ילד מחפש כרטיסייה כדי להמחיש לו את פעולת החיפוש.'
  },
  {
    title: 'מתקדמים בקצב המשתתף',
    text: 'נותנים זמן להבין ולבצע כל פעולה. בודקים אם המשתתף מוכן להמשיך ומציעים עזרה במידת הצורך.',
    example: 'אחרי שאורי בחר כרטיסייה, נמתין עד שימצא לה מקום ורק אז ניתן את ההוראה הבאה.'
  }
];
const maya = [
  {
    title: 'בוחרים סביבה שקטה',
    text: 'כדאי לבחור מקום שבו יש כמה שפחות רעשי רקע והפרעות, כדי לאפשר למאיה להתרכז בפעילות.',
    examples:
      'נתרחק מהכניסה לחדר או ממסדרון שבו עוברים אנשים.<br>נמנע מקיום הפעילות ליד קבוצה אחרת שמדברת בקול רם.<br>נבחר פינה שקטה יותר בחדר.'
  },
  {
    title: 'מצמצמים גירויים מיותרים',
    text: 'כדאי להפחית רעשים והסחות דעת שאינם נחוצים לפעילות, כדי לצמצם הפרעות שעלולות להקשות על הריכוז.',
    examples:
      'נסגור חלון שפונה לחצר רועשת או לרחוב.<br>נכבה טלוויזיה או מוזיקה ברקע.<br>נמנע מתאורה צבעונית או מהבהבת, ונרחיק צעצועים וחפצים צבעוניים שאינם קשורים לפעילות.'
  },
  {
    title: 'מארגנים את סביבת הפעילות',
    text: 'כדאי לסדר את הכרטיסיות והחומרים בצורה ברורה, נגישה ונוחה לשימוש, כך שמאיה תוכל לראות אותם ולבחור מהם בקלות.',
    examples:
      'נציג בכל פעם רק חלק מהכרטיסיות במקום להניח את כולן על השולחן.<br>נמיין אותן לפי צבע או צורה.<br>נניח את החומרים בהישג ידה של מאיה ונסיר חפצים שאינם קשורים למשימה.'
  },
  {
    title: 'מתאימים את סידור הישיבה',
    text: 'חשוב לבחור מקום ישיבה שמאפשר למאיה לראות היטב את התמונה ולהגיע בנוחות לחומרים, ללא הפרעות.',
    examples:
      'נושיב את מאיה במקום שממנו ניתן לראות את התמונה ואת הכרטיסיות בבירור.<br>נוודא שאף משתתף או חפץ אינו מסתיר לה את שדה הראייה.<br>נאפשר לה לבחור בין מקומות ישיבה שונים בהתאם למה שנוח לה.'
  }
];
const stations = [
  [
    'מתבוננים לפני שמצטרפים',
    'נאפשר לנועם להתבונן בפעילות מהצד, להבין כיצד היא מתנהלת ולהכיר את המשימה לפני שהוא מצטרף על מנת לתת לו ביטחון.'
  ],
  [
    'מציעים מגוון תפקידים',
    'נציע לנועם מגוון תפקידים – להתבונן במהלך הפעילות, למיין את הכרטיסיות, לחפש כרטיסייה מתאימה או להניח את הכרטיסייה במקום הנכון בלוח.'
  ],
  ['בוחרים דרך השתתפות', 'ניתן לנועם לבחור כיצד להשתתף בפעילות.'],
  [
    'מתקדמים בקצב האישי',
    'נאפשר לנועם להצטרף בזמן ובדרך שנוחים לו. חשוב לכבד את הבחירה שלו, לתת לו את הזמן הדרוש ולהימנע מהפעלת לחץ להשתתף.'
  ]
];
const participation = [
  ['להתבונן', 'להתבונן בקבוצה מרכיבה את התמונה.'],
  ['למיין', 'למיין את הכרטיסיות.'],
  ['לבחור', 'לבחור כרטיסייה לתמונה.'],
  ['להניח', 'להניח כרטיסייה במקום המתאים בתמונה.']
];
const participationImages = [
  'images/noam-step-3-look.webp',
  'images/noam-step-3-to-sort.webp',
  'images/noam-step-3-choose.webp',
  'images/noam-step-3-put-down.webp'
];
const stationImages = [
  'images/noam-step-1.webp',
  'images/noam-step-2.webp',
  null,
  'images/noam-step-4.webp'
];
const quizQuestions = [
  {
    situation:
      'המדריך הסביר לקבוצה את כל שלבי הפעילות בבת אחת. אורי מחזיק כרטיסייה, אבל לא מתחיל לפעול ונראה שהוא לא בטוח מה לעשות.',
    q: 'מה כדאי לעשות?',
    opts: [
      'להסביר שוב את כל ההוראות באותו אופן.',
      'לתת לאורי הוראה אחת קצרה וברורה בכל פעם.',
      'להוסיף עוד כרטיסיות כדי להמחיש את הפעילות.'
    ],
    correct: 1,
    yes: 'נכון מאוד! אורי זקוק להוראות קצרות ומדורגות. מתן הוראה אחת בכל פעם יעזור לו להבין מה עליו לעשות ולהתקדם בקצב שלו.',
    no: 'כדאי לחשוב מה מקשה על אורי. הבעיה אינה בהכרח בפעילות עצמה, אלא בכמות המידע שהוא מקבל בבת אחת. נסו לבחור בדרך שתציג לו את המשימה בשלבים ברורים.'
  },
  {
    situation: 'במהלך הפעילות מאיה אומרת למדריך: "יש הרבה רעש מבחוץ וקשה לי להתרכז.”',
    q: 'מה כדאי לעשות?',
    opts: [
      'לסגור את החלון או הדלת כדי להפחית את הרעש שנכנס מבחוץ.',
      'לסדר את הכרטיסיות בצורה ברורה ונגישה.',
      'להרחיק את הגירויים שלא קשורים לפעילות עצמה.'
    ],
    correct: 0,
    yes: 'נכון! סגירת החלון או הדלת עשויה להפחית את הרעשים מבחוץ ולאפשר למאיה להתרכז.',
    no: 'כדאי להתייחס למה שמאיה מספרת ולבדוק איזו התאמה בסביבה יכולה להפחית את הרעש.'
  },
  {
    situation:
      'הפעילות כבר התחילה. נועם מגיע, מתבונן בקבוצה ואומר שהוא רוצה להצטרף, אבל עדיין מעדיף לראות קודם כיצד הפעילות מתנהלת.',
    q: 'מה כדאי לעשות?',
    opts: [
      'לאפשר לנועם להתבונן ובהמשך לבחור אם למיין, לבחור או להניח כרטיסייה בקצב שמתאים לו.',
      'לבקש מנועם להצטרף מיד למשחק ולהתחיל לחפש כרטיסייה, כדי שלא יעכב את הקבוצה.',
      'לבקש מנועם להמתין לפעילות הבאה.'
    ],
    correct: 0,
    yes: 'מעולה! אפשר לתת לנועם להתבונן ולהצטרף בהדרגה. הצעת כמה אפשרויות תאפשר לו לבחור את הדרך שבה נוח לו להשתתף.',
    no: 'זכרו שנועם מעוניין להשתתף, אך זקוק לזמן. כדאי להציע אפשרויות שונות ולתת לו לבחור.'
  }
];
/* ========== Shared state ========== */
/* Progress of the practice quiz and of Noam's route, kept in memory only (reset on page reload). */
let quizIndex = 0;
const quizAnswers = [null, null, null];
/* The furthest question reached: every question up to it can be opened from the progress dots. */
let quizFurthest = 0;
let openedStation = 0;
let activeStation = 0;
let selectedParticipation = null;
let routeAnimating = false;
let routeTween = null;

/* ========== Meet the group - flip cards ========== */
/* Decorative quotation mark for the people cards (drawn here, coloured with the card's accent colour).
   An opening and a closing mark surround each quote. */
const QUOTE_MARK_SVG =
  '<svg class="quote-mark-icon" viewBox="15 58 500 355" focusable="false"><path d="M28 405C150 360 252 292 255 190C258 112 205 65 140 65C76 65 22 116 22 184C22 238 52 279 88 288C106 293 112 318 104 336C94 360 64 380 28 397C20 401 21 407 28 405ZM283 405C405 360 507 292 510 190C513 112 460 65 395 65C331 65 277 116 277 184C277 238 307 279 343 288C361 293 367 318 359 336C349 360 319 380 283 397C275 401 276 407 283 405Z"/></svg>';
const quoteMark = side => `<span class="quote-mark quote-mark-${side}" aria-hidden="true">${QUOTE_MARK_SVG}</span>`;
/* The quote with its marks. Each mark is kept on the same line as the word next to it (the first or the last word),
   so a mark never wraps onto a line by itself. */
function quoteWithMarks(text) {
  const words = text.split(' '),
    last = words.pop();
  const first = words.length ? `<span class="quote-nowrap">${quoteMark('open')}${words.shift()}</span> ` : quoteMark('open');
  const middle = words.length ? `${words.join(' ')} ` : '';
  return `${first}${middle}<span class="quote-nowrap">${last}${quoteMark('close')}</span>`;
}
function renderPeople() {
  document.querySelector('#peopleCards').innerHTML = people
    .map(
      (p, i) =>
        `<div class="col-md-4"><article class="person-card person-card-${i}"><div class="flip-card"><div class="flip-card-inner"><div class="flip-face person-front" id="personFront-${i}" aria-hidden="false"><div class="person-image-wrap" aria-hidden="true"><img class="person-image" src="${p.image}" alt="" loading="lazy"></div><h3>${p.name}</h3></div><div class="flip-face person-back" id="personDetail-${i}" aria-hidden="true" inert><h3>${p.name}</h3><blockquote class="person-quote">${quoteWithMarks(p.quote)}</blockquote><p class="person-detail"><strong>המאפיין המרכזי:</strong><br>${p.need}</p></div></div><button class="person-flip-button" type="button" aria-label="היפוך הכרטיס של ${p.name} כדי להכיר את המשתתף" aria-expanded="false" aria-controls="personDetail-${i}"></button></div></article></div>`
    )
    .join('');
  /* Flipping also swaps which face assistive technology can reach: the hidden face gets aria-hidden and inert. */
  document.querySelectorAll('.person-flip-button').forEach((button, i) =>
    button.addEventListener('click', () => {
      const card = button.closest('.person-card');
      const front = card.querySelector('.person-front');
      const back = card.querySelector('.person-back');
      const isFlipped = button.getAttribute('aria-expanded') === 'true';
      const flip = !isFlipped;
      card.classList.toggle('is-flipped', flip);
      button.setAttribute('aria-expanded', String(flip));
      button.setAttribute(
        'aria-label',
        flip
          ? `החזרת הכרטיס של ${people[i].name} לצד הקדמי`
          : `היפוך הכרטיס של ${people[i].name} כדי להכיר את המשתתף`
      );
      front.setAttribute('aria-hidden', String(flip));
      front.inert = flip;
      back.setAttribute('aria-hidden', String(!flip));
      back.inert = !flip;
    })
  );
}
/* ========== Ori - instructions puzzle ========== */
function renderPrinciples() {
  const wrap = document.querySelector('#oriPuzzle');
  /* Each piece: i = principle index, x/y = position in the 440x440 viewBox, d = SVG outline of the piece. */
  const pieces = [
    {
      i: 1,
      x: 20,
      y: 20,
      d: 'M16 0 H174 Q190 0 190 16 V68 C212 68 212 122 190 122 V174 Q190 190 174 190 H122 C122 168 68 168 68 190 H16 Q0 190 0 174 V16 Q0 0 16 0 Z'
    },
    {
      i: 0,
      x: 210,
      y: 20,
      d: 'M16 0 H174 Q190 0 190 16 V174 Q190 190 174 190 H122 C122 212 68 212 68 190 H16 Q0 190 0 174 V122 C22 122 22 68 0 68 V16 Q0 0 16 0 Z'
    },
    {
      i: 3,
      x: 20,
      y: 210,
      d: 'M16 0 H68 C68 -22 122 -22 122 0 H174 Q190 0 190 16 V68 C168 68 168 122 190 122 V174 Q190 190 174 190 H16 Q0 190 0 174 V16 Q0 0 16 0 Z'
    },
    {
      i: 2,
      x: 210,
      y: 210,
      d: 'M16 0 H68 C68 22 122 22 122 0 H174 Q190 0 190 16 V174 Q190 190 174 190 H16 Q0 190 0 174 V122 C-22 122 -22 68 0 68 V16 Q0 0 16 0 Z'
    }
  ];
  wrap.innerHTML = `<svg class="ori-puzzle-svg" viewBox="0 0 440 440" aria-hidden="true" focusable="false">${pieces.map(({ i, x, y, d }) => `<g transform="translate(${x} ${y})"><g class="ori-piece piece-${i + 1}" data-piece="${i}"><path class="piece-shape" d="${d}"/><text class="piece-number" x="95" y="62">${i + 1}</text><text class="piece-label" x="95" y="120" direction="rtl">${['מחלקים', 'משתמשים בשפה', 'ממחישים את', 'מתקדמים בקצב'][i]}</text><text class="piece-label" x="95" y="152.4" direction="rtl">${['לשלבים', 'פשוטה', 'ההוראות', 'המשתתף'][i]}</text></g></g>`).join('')}</svg>${principles.map((p, i) => `<button class="puzzle-hit-area puzzle-hit-${i + 1}" type="button" aria-label="חלק ${i + 1}: ${p.title}" aria-pressed="${i === 0}" data-principle="${i}"></button>`).join('')}`;
  wrap.addEventListener('click', e => {
    const b = e.target.closest('[data-principle]');
    if (b) showPrinciple(Number(b.dataset.principle));
  });
  /* The SVG is aria-hidden and ignores pointer events; transparent buttons over it receive input and mirror their hover/focus state onto the matching piece. */
  const markPiece = (button, state) => {
    if (!button) return;
    wrap.querySelector(`[data-piece="${button.dataset.principle}"]`)?.classList.toggle(state, true);
  };
  const clearPiece = (button, state) => {
    if (!button) return;
    wrap
      .querySelector(`[data-piece="${button.dataset.principle}"]`)
      ?.classList.toggle(state, false);
  };
  wrap.addEventListener('pointerover', e =>
    markPiece(e.target.closest('.puzzle-hit-area'), 'is-hovered')
  );
  wrap.addEventListener('pointerout', e =>
    clearPiece(e.target.closest('.puzzle-hit-area'), 'is-hovered')
  );
  wrap.addEventListener('focusin', e =>
    markPiece(e.target.closest('.puzzle-hit-area'), 'is-focused')
  );
  wrap.addEventListener('focusout', e =>
    clearPiece(e.target.closest('.puzzle-hit-area'), 'is-focused')
  );
  showPrinciple(0);
}
function showPrinciple(i) {
  document
    .querySelectorAll('#oriPuzzle [data-principle]')
    .forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.principle) === i)));
  document
    .querySelectorAll('#oriPuzzle [data-piece]')
    .forEach(piece => piece.classList.toggle('is-selected', Number(piece.dataset.piece) === i));
  const p = principles[i],
    content = document.querySelector('#oriContent');
  content.dataset.principle = i;
  content.innerHTML = `<h4>${p.title}</h4><p>${p.text}</p><div class="example-box"><strong>דוגמה מהפעילות:</strong><p class="mb-0">${p.example}</p></div>`;
}
/* ========== Maya - room hotspots and info dialog ========== */
function renderMaya() {
  const dialog = document.querySelector('#mayaDialog');
  const content = document.querySelector('#mayaDialogContent');
  document.querySelectorAll('[data-hotspot]').forEach(button =>
    button.addEventListener('click', event => {
      const item = maya[Number(button.dataset.hotspot)];
      document
        .querySelectorAll('[data-hotspot]')
        .forEach(hotspot => hotspot.setAttribute('aria-pressed', String(hotspot === button)));
      content.innerHTML = `<h4 id="mayaDialogTitle">${item.title}</h4><p>${item.text}</p><div class="maya-example"><strong>מה נעשה?</strong><p>${item.examples}</p></div>`;
      /* showModal() opens a native modal dialog. Escape-to-close, an inert background and returning focus to the hotspot are built-in browser behaviour, not code in this file. */
      if (!dialog.open) dialog.showModal();
      /* Opened by touch or mouse: the focus goes to the dialog itself, so no focus ring appears on the close button.
         Opened from the keyboard (detail 0): the focus stays on the close button, with its ring. */
      if (event.detail !== 0) dialog.focus();
    })
  );
  dialog.querySelector('.maya-dialog-close').addEventListener('click', () => dialog.close());
  /* Clicks whose target is the dialog element itself (its backdrop or its padding outside the content) close the dialog. */
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}
/* ========== Noam - participation route ========== */
function routeSegments(svg) {
  return [...svg.querySelectorAll('.station-route-progress')].sort(
    (a, b) => Number(a.dataset.routeSegment) - Number(b.dataset.routeSegment)
  );
}
/* Places each station marker on the visible route: converts the start/end points of the route segments to pixels relative to .station-route-wrap and stores them as CSS variables. */
function positionStations() {
  const wrap = document.querySelector('.station-route-wrap');
  const nodes = [...document.querySelectorAll('#stations .station-node')];
  const svg = [...document.querySelectorAll('.station-route')].find(
    item => item.getClientRects().length
  );
  if (!svg) return;
  const segments = routeSegments(svg);
  const matrix = segments[0].getScreenCTM();
  if (!matrix) return;
  const bounds = wrap.getBoundingClientRect();
  const points = [
    segments[0].getPointAtLength(0),
    ...segments.map(path => path.getPointAtLength(path.getTotalLength()))
  ];
  nodes.forEach((node, i) => {
    const point = points[i].matrixTransform(matrix);
    node.style.setProperty('--station-x', `${point.x - bounds.left}px`);
    node.style.setProperty('--station-y', `${point.y - bounds.top}px`);
  });
}
/* Length of a route segment in screen pixels. The route paths use non-scaling-stroke, so the browser measures
   their dash pattern in screen pixels; on wide screens the stretched route is longer on screen than in SVG
   units, and a dash based on the SVG length would repeat and leave a gap. */
function routeScreenLength(path) {
  const matrix = path.getScreenCTM();
  if (!matrix) return path.getTotalLength();
  const total = path.getTotalLength();
  let length = 0,
    previous = path.getPointAtLength(0).matrixTransform(matrix);
  for (let i = 1; i <= 48; i++) {
    const point = path.getPointAtLength((total * i) / 48).matrixTransform(matrix);
    length += Math.hypot(point.x - previous.x, point.y - previous.y);
    previous = point;
  }
  return length;
}
/* Draws the given share (0 to 1) of a route segment, from its start. The gap is longer than the whole segment,
   so the drawn part never repeats. An empty segment is hidden (its round cap would otherwise show as a dot). */
function drawRouteSegment(path, share, screenLength = routeScreenLength(path)) {
  path.style.visibility = share > 0 ? '' : 'hidden';
  path.style.strokeDasharray = share >= 1 ? 'none' : `${share * screenLength}px ${screenLength * 2 + 10}px`;
  path.style.strokeDashoffset = '0';
}
/* Instantly draws every route version: segments before stationIndex fully, the rest empty. */
function setRouteProgress(stationIndex) {
  document.querySelectorAll('.station-route').forEach(svg =>
    routeSegments(svg).forEach((path, i) => drawRouteSegment(path, i < stationIndex ? 1 : 0))
  );
}
/* Animates the next segment of the visible route with GSAP (1.2s, power2.inOut), then calls onComplete. With reduced motion, without GSAP or the segment, or when the segment is not on the screen (on a phone the route is above the content box), the route is drawn instantly and the next station opens at once, so the Next button does not seem to wait for nothing. While routeAnimating is true, station clicks and the Next button are ignored. */
function advanceRoute(nextStation, onComplete) {
  const svg = [...document.querySelectorAll('.station-route')].find(
    item => item.getClientRects().length
  );
  const path = svg && routeSegments(svg)[nextStation - 1];
  const segment = path?.getBoundingClientRect(),
    headerBottom = document.querySelector('.site-header-bar').getBoundingClientRect().bottom,
    onScreen = !!segment && segment.bottom > headerBottom && segment.top < window.innerHeight;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap || !path || !onScreen) {
    setRouteProgress(nextStation);
    onComplete();
    return;
  }
  routeAnimating = true;
  const screenLength = routeScreenLength(path),
    progress = { share: 0 };
  routeTween = gsap.to(progress, {
    duration: 1.2,
    ease: 'power2.inOut',
    share: 1,
    onUpdate: () => drawRouteSegment(path, progress.share, screenLength),
    onComplete: () => {
      routeTween = null;
      routeAnimating = false;
      onComplete();
    }
  });
}
/* On resize: stop a running route animation (its onComplete does not run, so the next station stays locked), then recompute marker positions and redraw the route up to openedStation. */
function resetRouteForViewportChange() {
  if (routeTween) {
    routeTween.kill();
    routeTween = null;
  }
  routeAnimating = false;
  positionStations();
  setRouteProgress(openedStation);
}
function renderStations() {
  const list = document.querySelector('#stations');
  list.innerHTML = stations
    .map(([title], i) => {
      const locked = i > openedStation;
      const completed = i < openedStation;
      const state = locked
        ? 'נעולה'
        : completed
          ? 'הושלמה'
          : i === activeStation
            ? 'פעילה'
            : 'פתוחה';
      return `<li class="station-node ${locked ? 'station-node-locked' : completed ? 'station-node-complete' : 'station-node-open'}"><button type="button" class="station-button" data-station="${i}" aria-label="תחנה ${i + 1}: ${title}, ${state}" ${locked ? 'disabled' : ''} ${i === activeStation ? 'aria-current="step"' : ''}><span class="station-marker" aria-hidden="true">${i + 1}</span></button><span class="station-title">${title.slice(0, title.lastIndexOf(' '))}<span class="station-title-end"> ${title.slice(title.lastIndexOf(' ') + 1)}</span></span></li>`;
    })
    .join('');
  /* The station list is re-rendered after every unlock; the delegated click listener on the list is attached only once (data-listener-attached guard). */
  if (!list.dataset.listenerAttached) {
    list.addEventListener('click', e => {
      const b = e.target.closest('[data-station]');
      if (!b || b.disabled || routeAnimating) return;
      activeStation = Number(b.dataset.station);
      showStation();
    });
    list.dataset.listenerAttached = 'true';
  }
  positionStations();
  setRouteProgress(openedStation);
  showStation();
}
/* Description of a way to participate, with its verb (the first word, the button's name) in bold. */
function participationDescription(i) {
  const [name, desc] = participation[i];
  return desc.startsWith(name) ? `<strong>${name}</strong>${desc.slice(name.length)}` : desc;
}
function showStation() {
  const [title, text] = stations[activeStation];
  document.querySelectorAll('[data-station]').forEach(b => {
    if (Number(b.dataset.station) === activeStation) b.setAttribute('aria-current', 'step');
    else b.removeAttribute('aria-current');
  });
  const viewIndex = selectedParticipation === null ? 0 : selectedParticipation;
  const imageSrc =
    activeStation === 2 ? participationImages[viewIndex] : stationImages[activeStation];
  const imageAlt = activeStation === 2 ? participation[viewIndex][0] : title;
  let extra = '',
    info = '';
  if (activeStation === 2) {
    extra = `<div class="station-subchoices" role="group" aria-label="בחירת דרך השתתפות">${participation.map(([name], i) => `<button class="subchoice" type="button" data-participation="${i}" aria-pressed="${viewIndex === i}">${name}</button>`).join('')}</div>`;
    /* The description of the chosen way appears under the image. */
    info = `<div id="participationInfo" class="station-choice-copy" aria-live="polite">${participationDescription(viewIndex)}</div>`;
  }
  const next =
    activeStation < 3
      ? `<button class="btn btn-primary" id="nextStation">המשך לשלב הבא</button>`
      : '';
  document.querySelector('#stationContent').innerHTML =
    `<div class="station-content-layout"><div class="station-content-copy"><h4>${title}</h4><p>${text}</p>${extra}</div><div class="station-content-media"><img class="station-content-image" src="${imageSrc}" alt="${imageAlt}" width="1060" height="597" loading="lazy">${info}</div>${next ? `<div class="station-content-actions">${next}</div>` : ''}</div>`;
  document.querySelectorAll('[data-participation]').forEach(b =>
    b.addEventListener('click', () => {
      selectedParticipation = Number(b.dataset.participation);
      const [name] = participation[selectedParticipation];
      document
        .querySelectorAll('[data-participation]')
        .forEach(choice => choice.setAttribute('aria-pressed', String(choice === b)));
      document.querySelector('#participationInfo').innerHTML = participationDescription(selectedParticipation);
      const image = document.querySelector('.station-content-image');
      image.src = participationImages[selectedParticipation];
      image.alt = name;
    })
  );
  /* Next: on an already opened station, move forward and focus the new Next button (or the station button on the last station); on the newest station, animate the route and unlock the next one. */
  document.querySelector('#nextStation')?.addEventListener('click', () => {
    if (!routeAnimating && activeStation < openedStation) {
      activeStation++;
      showStation();
      (
        document.querySelector('#nextStation') ||
        document.querySelector(`[data-station="${activeStation}"]`)
      )?.focus();
      return;
    }
    if (routeAnimating || activeStation !== openedStation) return;
    const nextStation = activeStation + 1;
    advanceRoute(nextStation, () => {
      openedStation = nextStation;
      activeStation = nextStation;
      renderStations();
    });
  });
}
/* ========== Practice quiz ========== */
/* A question is solved (and locked) only once the correct answer was chosen; after a wrong answer the other
   answers stay open so it can be corrected, and the feedback follows the current choice. */
function quizSolved(i) {
  return quizAnswers[i] === quizQuestions[i].correct;
}
function renderQuiz() {
  const q = quizQuestions[quizIndex];
  const answered = quizAnswers[quizIndex] !== null;
  const solved = quizSolved(quizIndex);
  /* Dots: solved questions are complete; questions already reached but not solved are open (their own color);
     later ones are locked. */
  const progressDots = quizQuestions
    .map((_, i) => {
      const complete = quizSolved(i),
        reachable = i <= quizFurthest;
      const label = complete
        ? `מעבר לשאלה ${i + 1}, הושלמה`
        : reachable
          ? `מעבר לשאלה ${i + 1}, פתוחה`
          : `שאלה ${i + 1}, נעולה`;
      return `<button type="button" class="quiz-dot ${i === quizIndex ? 'current' : ''} ${complete ? 'complete' : reachable ? 'open' : ''}" data-quiz-question="${i}" aria-label="${label}" ${reachable ? '' : 'disabled'} ${i === quizIndex ? 'aria-current="step"' : ''}></button>`;
    })
    .join('');
  const feedback = !answered ? '' : solved ? q.yes : `לא נכון, נסו שוב. ${q.no}`;
  const forward =
    quizIndex < 2
      ? `<button type="button" class="btn btn-primary" id="quizNext" ${!solved ? 'disabled' : ''}>שאלה הבאה</button>`
      : solved
        ? `<a class="btn btn-primary" id="quizFinish" href="#assessment">המשך להערכה המסכמת</a>`
        : `<button type="button" class="btn btn-primary" id="quizFinish" disabled>המשך להערכה המסכמת</button>`;

  document.querySelector('#quiz').innerHTML =
    `<div class="quiz-progress"><strong>שאלה ${quizIndex + 1} מתוך 3</strong><div class="quiz-track" role="group" aria-label="מעבר בין שאלות">${progressDots}</div></div><p>${q.situation}</p><h3>${q.q}</h3><div class="option-stack ${solved ? 'quiz-answered' : ''}" role="radiogroup" aria-label="אפשרויות תשובה">${q.opts.map((option, i) => `<label class="quiz-option ${quizAnswers[quizIndex] === i ? 'quiz-selected' : ''}"><input type="radio" name="quizAnswer" value="${i}" ${solved ? 'disabled' : ''} ${quizAnswers[quizIndex] === i ? 'checked' : ''}><span>${option}</span></label>`).join('')}</div><div class="feedback ${answered ? (solved ? 'success' : 'try') : ''}" id="quizFeedback" aria-live="polite">${feedback}</div><div class="quiz-controls"><button type="button" class="btn btn-outline-primary" id="quizPrev" ${quizIndex === 0 ? 'disabled' : ''}>שאלה קודמת</button>${forward}</div>`;

  document.querySelectorAll('[data-quiz-question]').forEach(button =>
    button.addEventListener('click', () => {
      const targetQuestion = Number(button.dataset.quizQuestion);
      if (targetQuestion > quizFurthest) return;
      quizIndex = targetQuestion;
      renderQuiz();
    })
  );
  /* After re-rendering, keyboard focus returns to the chosen answer (still open after a wrong answer), or moves
     to the forward button once the question is solved and its answers are locked. preventScroll keeps the page
     where it is (moving focus to the button would otherwise scroll down to it). */
  document.querySelectorAll('[name=quizAnswer]').forEach(input =>
    input.addEventListener('change', () => {
      const value = Number(input.value);
      quizAnswers[quizIndex] = value;
      renderQuiz();
      if (quizSolved(quizIndex)) document.querySelector('#quizNext, #quizFinish')?.focus({ preventScroll: true });
      else document.querySelector(`[name=quizAnswer][value="${value}"]`)?.focus({ preventScroll: true });
    })
  );
  document.querySelector('#quizPrev').addEventListener('click', () => {
    quizIndex--;
    renderQuiz();
  });
  document.querySelector('#quizNext')?.addEventListener('click', () => {
    if (quizSolved(quizIndex)) {
      quizIndex++;
      quizFurthest = Math.max(quizFurthest, quizIndex);
      renderQuiz();
    }
  });
}
/* ========== Assessment - questions and state ========== */
const assessmentItems = [
  {
    type: 'radio',
    title: '1. מהו החסם המרכזי שמקשה על איתי להשתתף בפעילות?',
    options: [
      'איתי מתקשה להבין כיצד להתאים בין הכרטיסיות לתמונה שעל הלוח.',
      'ריבוי הכרטיסיות שמונחות לפניו מקשה עליו למצוא ולבחור את הכרטיסייה המתאימה.',
      'איתי אינו בטוח כיצד לבחור את הכרטיסייה המתאימה מתוך האפשרויות שעל השולחן.',
      'איתי מתקשה להבין כיצד הפעילות מתנהלת ומה עליו לעשות במהלכה.'
    ]
  },
  {
    type: 'checkbox',
    title: '2. אילו מהפעולות הבאות יכולות לעזור לאיתי להשתתף בפעילות?',
    hint: 'בחרו את כל התשובות הנכונות',
    options: [
      'להציג לאיתי מספר קטן יותר של כרטיסיות בכל פעם.',
      'להציג לאיתי את כל הכרטיסיות, אך להדגיש עבורו את הכרטיסיות שנראות רלוונטיות.',
      'למיין את הכרטיסיות לקבוצות לפי צבע או צורה, כדי להקל על החיפוש.',
      'להציע לאיתי לבחור כרטיסייה מתוך כלל הכרטיסיות, ולסייע לו רק אם יבקש עזרה.'
    ]
  },
  {
    type: 'order',
    title: '3. המדריך רוצה להתאים את הפעילות לאיתי. מהו סדר הפעולות הנכון שעליו לבצע?',
    options: [
      'להתבונן בקושי של איתי ולזהות מה מקשה עליו.',
      'לשאול את איתי מה יכול לעזור לו לבחור כרטיסייה.',
      'להציג לאיתי מספר קטן יותר של כרטיסיות ולארגן אותן בצורה ברורה.',
      'לבדוק עם איתי אם השינוי עוזר לו ואם הוא מצליח לבחור כרטיסייה.'
    ]
  },
  {
    type: 'classify',
    title: '4. מה כבר ידוע ומה צריך לברר לפני שמחליטים?',
    intro:
      'סמנו לגבי כל משפט: האם המדריך כבר יודע זאת מהמקרה, או שעליו לברר זאת לפני שהוא בוחר התאמה?',
    categories: ['ידוע מהמקרה', 'צריך לברר'],
    /* answer is the index of the correct category: 0 = known from the case, 1 = needs checking. */
    statements: [
      { text: 'איתי יודע איך אמורה להיראות התמונה השלמה.', answer: 1 },
      { text: 'איתי מתקשה למצוא כרטיסייה כשכל הכרטיסיות מונחות לפניו.', answer: 0 },
      { text: 'איתי מעדיף לחפש לבד, ולא בזוג עם משתתף אחר.', answer: 1 },
      { text: 'איתי אמר שהוא לא מוצא את מה שהוא מחפש.', answer: 0 },
      { text: 'גם רעש או תנועה בחדר מקשים על איתי להתרכז.', answer: 1 }
    ]
  }
];
let assessmentOrder = [null, null, null, null];
/* Order in which the action cards appear in the bank; the correct answer is 0,1,2,3. */
const assessmentPoolOrder = [2, 3, 0, 1];
/* ========== Assessment - open question 5 (Maya): data ========== */
/* Q5 is required but not scored. Requirements: at least 15 words, at least 2 different concepts, at most 255 characters (SCORM 1.2 student_response limit). */
const OPEN_ANSWER_MIN_WORDS = 15,
  OPEN_ANSWER_MIN_CONCEPTS = 2,
  OPEN_ANSWER_MAX_LENGTH = 255;
/* Hebrew prefixes that may be attached to a concept form (e.g. ה + רעש = הרעש). */
const openAnswerPrefixes = ['', 'ו', 'ה', 'ב', 'ל', 'מ', 'ש', 'כ', 'וה', 'וב', 'ול', 'ומ', 'וש', 'וכ', 'שה', 'שב', 'של', 'שמ', 'כש', 'מה', 'ומה'];
/* Explicit form lists per concept. A word counts only if it equals prefix + form exactly; excluded words
   (also with a prefix) are checked first and never count, e.g. מסביב ("around") or משתתפת ("a participant"). */
const openAnswerConcepts = [
  { name: 'רעש', forms: ['רעש', 'רעשים', 'רעשי', 'רועש', 'רועשת', 'רועשים', 'רועשות'], excluded: [] },
  {
    name: 'סביבה',
    forms: ['סביבה', 'סביבת', 'סביבות', 'סביבתה', 'סביבתי', 'סביבתית'],
    excluded: ['מסביבה', 'מסביב', 'סביב', 'סביבו', 'סביבם']
  },
  {
    name: 'השתתפות',
    forms: ['השתתפות', 'השתתפותה', 'השתתפותם', 'להשתתף', 'תשתתף', 'ישתתף', 'ישתתפו', 'השתתפה', 'השתתפו'],
    excluded: ['משתתף', 'משתתפת', 'משתתפים', 'משתתפות']
  },
  {
    name: 'בחירה',
    forms: ['בחירה', 'בחירות', 'בחירתה', 'לבחור', 'תבחר', 'יבחרו', 'בוחרת', 'בוחר', 'בוחרים', 'בחרה'],
    excluded: ['נבחר', 'נבחרת', 'נבחרים']
  }
];
/* ========== Assessment - check / submit state ========== */
/* Number of checks done, whether the final submission locked the form, and a guard against double clicks. */
let assessmentCheckCount = 0;
let assessmentLocked = false;
let assessmentBusy = false;
/* Answers of questions 1–4 at the last check, used to hide feedback that no longer matches the answer. */
let checkedAnswerSnapshots = null;
/* Validation messages appear only after the field was left once (or the form was submitted). */
let openAnswerChecked = false;
/* The answer exactly as written, saved before the form is locked, for the result screen (and later for SCORM). */
let submittedOpenAnswer = '';
/* ========== Assessment - open question 5 (Maya): counting and validation ========== */
/* Removes Hebrew points (niqqud) but keeps the maqaf (U+05BE), which separates words. */
function stripHebrewPoints(text) {
  return text.replace(/[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g, '');
}
/* Removes punctuation and symbols at the start and end of a word. */
function trimWordPunctuation(word) {
  return word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
}
/* A word is a whitespace-separated unit that still has a letter or digit after trimming its edge punctuation. */
function countAnswerWords(text) {
  return stripHebrewPoints(text)
    .split(/\s+/)
    .filter(word => trimWordPunctuation(word) !== '').length;
}
function matchesWithPrefix(word, list) {
  return openAnswerPrefixes.some(prefix => list.some(form => word === prefix + form));
}
/* Returns the names of the different concepts found (each concept once). Every word is checked whole and,
   if it contains a hyphen, maqaf or slash, also part by part; an excluded word is skipped before any match. */
function findAnswerConcepts(text) {
  const candidates = stripHebrewPoints(text)
    .split(/\s+/)
    .map(trimWordPunctuation)
    .filter(Boolean)
    .flatMap(word => {
      const parts = word.split(/[-\u2010-\u2014\u05BE/]/).map(trimWordPunctuation).filter(Boolean);
      return parts.length > 1 ? [word, ...parts] : [word];
    });
  return openAnswerConcepts
    .filter(concept =>
      candidates.some(
        word => !matchesWithPrefix(word, concept.excluded) && matchesWithPrefix(word, concept.forms)
      )
    )
    .map(concept => concept.name);
}
/* Joins names as "א, ב או ג". */
function joinWithOr(names) {
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} או ${names.at(-1)}` : names.join('');
}
/* Returns { kind, message } for the first problem in a fixed order: empty, too few words, too few concepts, too long. */
function validateOpenAnswer(text) {
  if (text.trim() === '') return { kind: 'empty', message: 'יש לכתוב תשובה לפני שליחת הטופס.' };
  const words = countAnswerWords(text);
  if (words < OPEN_ANSWER_MIN_WORDS)
    return {
      kind: 'short',
      message: `התשובה קצרה מדי: כתבתם ${words === 1 ? 'מילה אחת' : `${words} מילים`}, ונדרשות לפחות ${OPEN_ANSWER_MIN_WORDS}. הוסיפו פרטים על ההתאמה ועל מה כדאי לברר.`
    };
  const found = findAnswerConcepts(text);
  if (found.length < OPEN_ANSWER_MIN_CONCEPTS) {
    const missing = openAnswerConcepts.map(concept => concept.name).filter(name => !found.includes(name));
    return found.length === 0
      ? {
          kind: 'concepts-none',
          message: 'לא נמצאו מושגים מהרשימה. השתמשו לפחות בשניים מהמושגים: רעש, סביבה, השתתפות, בחירה.'
        }
      : {
          kind: `concepts-one-${found[0]}`,
          message: `נמצא מושג אחד: ${found[0]}. הוסיפו לפחות עוד מושג אחד מהרשימה: ${joinWithOr(missing)}.`
        };
  }
  if (text.length > OPEN_ANSWER_MAX_LENGTH)
    return { kind: 'long', message: 'התשובה ארוכה מ־255 תווים. קצרו אותה כדי שתישמר במלואה.' };
  return { kind: 'valid', message: '' };
}
/* Writes one goal counter ("7/15 מילים"); once the goal is reached it turns green with a check mark
   (shown at the goal value, so the colour is not the only signal). */
function setOpenAnswerGoal(element, count, goal, label) {
  const done = count >= goal;
  element.textContent = `${done ? '✓ ' : ''}${Math.min(count, goal)}/${goal} ${label}`;
  element.classList.toggle('is-complete', done);
}
/* Live counter (not announced by screen readers on every keystroke). */
function updateOpenAnswerCounter() {
  const text = document.querySelector('#openAnswer').value;
  setOpenAnswerGoal(document.querySelector('#openAnswerWordCount'), countAnswerWords(text), OPEN_ANSWER_MIN_WORDS, 'מילים');
  setOpenAnswerGoal(
    document.querySelector('#openAnswerConceptCount'),
    findAnswerConcepts(text).length,
    OPEN_ANSWER_MIN_CONCEPTS,
    'מושגים מנחים'
  );
  /* At the character limit the counter turns red (no extra message). */
  const charCount = document.querySelector('#openAnswerCharCount');
  charCount.textContent = `${text.length}/${OPEN_ANSWER_MAX_LENGTH} תווים`;
  charCount.classList.toggle('is-max', text.length >= OPEN_ANSWER_MAX_LENGTH);
}
/* Shows or clears the Q5 error. While typing (refreshText false) the message text is replaced only when the
   kind of problem changes, so the polite live region is not re-announced on every word; on blur and submit
   the full current message is written. Returns true when the answer is valid. */
let openAnswerErrorKind = 'valid';
function showOpenAnswerValidation(refreshText) {
  const field = document.querySelector('#openAnswer'),
    error = document.querySelector('#openAnswerError'),
    result = validateOpenAnswer(field.value);
  if (refreshText || result.kind !== openAnswerErrorKind) {
    if (error.textContent !== result.message) error.textContent = result.message;
    openAnswerErrorKind = result.kind;
  }
  const isValid = result.kind === 'valid';
  field.classList.toggle('is-invalid', !isValid);
  if (isValid) field.removeAttribute('aria-invalid');
  else field.setAttribute('aria-invalid', 'true');
  return isValid;
}
/* Resets the Q5 counter, message and state (used on load and by "try again"). */
function resetOpenAnswer() {
  openAnswerChecked = false;
  openAnswerErrorKind = 'valid';
  const field = document.querySelector('#openAnswer');
  field.classList.remove('is-invalid');
  field.removeAttribute('aria-invalid');
  document.querySelector('#openAnswerError').textContent = '';
  updateOpenAnswerCounter();
}
document.querySelector('#openAnswer').addEventListener('input', event => {
  /* Some phones let a pasted text pass maxlength: the extra characters are removed where they were inserted (just
     before the caret), as maxlength does. */
  const field = event.target,
    excess = field.value.length - OPEN_ANSWER_MAX_LENGTH;
  if (excess > 0) {
    const end = field.selectionEnd ?? field.value.length;
    let start = Math.max(0, end - excess);
    if (start > 0 && /[\uD800-\uDBFF]/.test(field.value[start - 1])) start -= 1;
    field.value = field.value.slice(0, start) + field.value.slice(end);
    field.setSelectionRange(start, start);
  }
  updateOpenAnswerCounter();
  if (openAnswerChecked) showOpenAnswerValidation(false);
});
/* Leaving the field checks it once something was typed (tabbing past an untouched, empty field shows no error;
   the empty-field message still appears on submit). */
document.querySelector('#openAnswer').addEventListener('blur', event => {
  if (!openAnswerChecked && event.target.value === '') return;
  openAnswerChecked = true;
  showOpenAnswerValidation(true);
});
/* ========== Assessment - form rendering and ordering question ========== */
function renderAssessmentForm() {
  const root = document.querySelector('#assessmentQuestions');
  root.innerHTML = assessmentItems
    .map((q, i) => {
      /* Classification question: every statement is its own group of radio buttons, one per category. */
      if (q.type === 'classify')
        return `<fieldset class="assessment-question" id="assessmentQuestion${i}" tabindex="-1" aria-describedby="assessmentError${i} assessmentFeedback${i}"><legend>${q.title}</legend><p>${q.intro}</p>${q.statements.map((statement, s) => `<fieldset class="assessment-classify-item"><legend>${statement.text}</legend><div class="assessment-options assessment-classify-options">${q.categories.map((category, c) => `<label class="assessment-option"><input type="radio" name="assessmentAnswer${i}-${s}" value="${c}"><span>${category}</span></label>`).join('')}</div></fieldset>`).join('')}<p class="field-error" id="assessmentError${i}" aria-live="polite"></p><div class="question-feedback" id="assessmentFeedback${i}" hidden></div></fieldset>`;
      if (q.type !== 'order')
        return `<fieldset class="assessment-question" id="assessmentQuestion${i}" tabindex="-1" aria-describedby="assessmentError${i} assessmentFeedback${i}"><legend>${q.title}</legend>${q.hint ? `<p>${q.hint}</p>` : ''}<div class="assessment-options">${q.options.map((option, n) => `<label class="assessment-option"><input type="${q.type === 'radio' ? 'radio' : 'checkbox'}" name="assessmentAnswer${i}" value="${n}"><span>${option}</span></label>`).join('')}</div><p class="field-error" id="assessmentError${i}" aria-live="polite"></p><div class="question-feedback" id="assessmentFeedback${i}" hidden></div></fieldset>`;
      return `<fieldset class="assessment-question" id="assessmentQuestion${i}" tabindex="-1" aria-describedby="assessmentError${i} assessmentFeedback${i}"><legend>${q.title}</legend><p>גררו את הפעולות וסדרו אותן לפי הרצף הנכון, מהפעולה הראשונה לאחרונה.</p><div class="assessment-sort-board"><div class="assessment-sort-bank" id="assessmentSortBank" aria-label="פעולות לסידור"></div><ol class="assessment-sort-list" id="assessmentSortSlots" aria-label="מקומות למיקום הפעולות לפי סדר ביצוע"></ol></div><p class="field-error" id="assessmentError${i}" aria-live="polite"></p><div class="question-feedback" id="assessmentFeedback${i}" hidden></div></fieldset>`;
    })
    .join('');
  renderAssessmentOrder();
}
/* Native drag and drop: builds the drag image from an off-screen clone of the card, removed on dragend. */
function setAssessmentDragPreview(event, element) {
  const preview = element.cloneNode(true),
    rect = element.getBoundingClientRect();
  preview.classList.add('assessment-drag-preview');
  preview.style.width = `${rect.width}px`;
  preview.style.position = 'fixed';
  preview.style.left = '-10000px';
  preview.style.top = '0';
  document.body.append(preview);
  event.dataTransfer.setDragImage(
    preview,
    Math.min(rect.width*.75, rect.width - 10),
    rect.height / 2
  );
  element.addEventListener('dragend', () => preview.remove(), { once: true });
}
let assessmentPointerDrag = null;
let assessmentPointerListenersReady = false;
/* Pointer-based drag (mouse left button, touch, pen) for bank cards and filled slots: a floating clone follows the pointer and the card is dropped on the slot under the pointer on release. Card listeners are attached on every render; the document-level move/up/cancel listeners only once. */
function initAssessmentPointerDrag() {
  const board = document.querySelector('.assessment-sort-board');
  if (!board) return;
  board
    .querySelectorAll('.assessment-sort-source,.assessment-sort-slot:not(.is-empty)')
    .forEach(item =>
      item.addEventListener('pointerdown', event => {
        if (
          event.target.closest('.sort-controls') ||
          (event.pointerType !== 'touch' && event.button !== 0)
        )
          return;
        const id = Number(item.dataset.action);
        if (!Number.isInteger(id)) return;
        event.preventDefault();
        /* A floating card left from an interrupted drag is removed before a new drag starts. */
        cancelAssessmentPointerDrag();
        /* The card keeps receiving the pointer events even when the finger moves off it. */
        try {
          item.setPointerCapture(event.pointerId);
        } catch {}
        const rect = item.getBoundingClientRect(),
          preview = item.cloneNode(true);
        preview.classList.add('assessment-drag-preview');
        preview.style.position = 'fixed';
        preview.style.left = `${rect.left}px`;
        preview.style.top = `${rect.top}px`;
        preview.style.width = `${rect.width}px`;
        preview.style.margin = '0';
        document.body.append(preview);
        assessmentPointerDrag = {
          id,
          originSlot: item.classList.contains('assessment-sort-slot')
            ? Number(item.dataset.slot)
            : null,
          preview,
          offsetX: event.clientX - rect.left,
          offsetY: event.clientY - rect.top,
          pointerId: event.pointerId
        };
      })
    );
  if (assessmentPointerListenersReady) return;
  assessmentPointerListenersReady = true;
  document.addEventListener(
    'pointermove',
    event => {
      if (!assessmentPointerDrag || event.pointerId !== assessmentPointerDrag.pointerId) return;
      event.preventDefault();
      assessmentPointerDrag.preview.style.left = `${event.clientX - assessmentPointerDrag.offsetX}px`;
      assessmentPointerDrag.preview.style.top = `${event.clientY - assessmentPointerDrag.offsetY}px`;
      assessmentPointerDrag.clientY = event.clientY;
      if (!assessmentPointerDrag.scrollFrame) assessmentPointerDrag.scrollFrame = requestAnimationFrame(scrollWhileDragging);
    },
    { passive: false }
  );
  document.addEventListener('pointerup', event => {
    if (!assessmentPointerDrag || event.pointerId !== assessmentPointerDrag.pointerId) return;
    if (assessmentLocked) {
      cancelAssessmentPointerDrag();
      return;
    }
    const drag = assessmentPointerDrag,
      target = document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest('.assessment-sort-slot');
    cancelAssessmentPointerDrag();
    if (!target) return;
    const destination = Number(target.dataset.slot);
    /* From the bank: put the card in the target slot (a card already there returns to the bank). From a slot: swap the two slots. */
    if (drag.originSlot === null) assessmentOrder[destination] = drag.id;
    else if (destination !== drag.originSlot)
      [assessmentOrder[drag.originSlot], assessmentOrder[destination]] = [
        assessmentOrder[destination],
        assessmentOrder[drag.originSlot]
      ];
    renderAssessmentOrder();
  });
  document.addEventListener('pointercancel', event => {
    if (!assessmentPointerDrag || event.pointerId !== assessmentPointerDrag.pointerId) return;
    cancelAssessmentPointerDrag();
  });
  /* The floating card never stays on the page: it is removed when the browser starts its own drag (a long press on
     a phone), and when the page loses focus or is hidden in the middle of a drag. */
  document.addEventListener('dragstart', cancelAssessmentPointerDrag);
  window.addEventListener('blur', cancelAssessmentPointerDrag);
  document.addEventListener('visibilitychange', cancelAssessmentPointerDrag);
}
/* Ends a pointer drag without placing the card: the floating card and the edge scrolling stop. */
function cancelAssessmentPointerDrag() {
  if (!assessmentPointerDrag) return;
  cancelAnimationFrame(assessmentPointerDrag.scrollFrame);
  assessmentPointerDrag.preview.remove();
  assessmentPointerDrag = null;
}
/* While a card is dragged near the top or bottom edge of the window, the page scrolls, so a slot that is not on
   the screen (on a phone the slots and the cards do not fit together) can still be reached. */
function scrollWhileDragging() {
  const drag = assessmentPointerDrag;
  if (!drag) return;
  drag.scrollFrame = 0;
  const edge = Math.min(80, window.innerHeight / 5),
    topSpace = drag.clientY - document.querySelector('.site-header-bar').getBoundingClientRect().bottom,
    bottomSpace = window.innerHeight - drag.clientY;
  let step = 0;
  if (topSpace < edge) step = -Math.ceil(((edge - Math.max(topSpace, 0)) / edge) * 14);
  else if (bottomSpace < edge) step = Math.ceil(((edge - Math.max(bottomSpace, 0)) / edge) * 14);
  if (!step) return;
  /* instant: the page's smooth scrolling would restart on every frame and hardly move. */
  window.scrollBy({ top: step, behavior: 'instant' });
  drag.scrollFrame = requestAnimationFrame(scrollWhileDragging);
}
function renderAssessmentOrder() {
  const slots = document.querySelector('#assessmentSortSlots'),
    bank = document.querySelector('#assessmentSortBank');
  if (!slots || !bank) return;
  /* After the final submission the order is read-only: nothing is draggable and every control is disabled. */
  const locked = assessmentLocked ? 'disabled' : '';
  slots.innerHTML = assessmentOrder
    .map(
      (item, pos) =>
        `<li class="assessment-sort-slot ${item === null ? 'is-empty' : ''}" data-slot="${pos}" draggable="${item !== null && !assessmentLocked}" data-action="${item === null ? '' : item}" aria-label="מקום ${pos + 1}${item === null ? ', עדיין ריק' : ', ' + assessmentItems[2].options[item]}">${item === null ? `<span class="sort-placeholder">גררו לכאן פעולה ${pos + 1}</span><span class="sort-position">${pos + 1}</span>` : `<span class="sort-copy">${assessmentItems[2].options[item]}</span><span class="sort-controls"><button type="button" data-sort-move="-1" aria-label="העברת הפעולה ${assessmentItems[2].options[item]} למעלה" ${pos === 0 || assessmentLocked ? 'disabled' : ''}>↑</button><button type="button" data-sort-move="1" aria-label="העברת הפעולה ${assessmentItems[2].options[item]} למטה" ${pos === 3 || assessmentLocked ? 'disabled' : ''}>↓</button><button type="button" data-sort-remove aria-label="החזרת הפעולה ${assessmentItems[2].options[item]} לרשימה" ${locked}>החזרה</button></span><span class="sort-position">${pos + 1}</span>`}</li>`
    )
    .join('');
  const assigned = new Set(assessmentOrder.filter(item => item !== null));
  bank.innerHTML = assessmentPoolOrder
    .map(id =>
      assigned.has(id)
        ? `<div class="assessment-sort-source is-assigned" aria-hidden="true"><span class="sort-source-copy">שובצה במקום ${assessmentOrder.indexOf(id) + 1}</span><span class="drag-handle" aria-hidden="true">⠿</span></div>`
        : `<button type="button" class="assessment-sort-source" draggable="${!assessmentLocked}" data-action="${id}" aria-label="שבצו או גררו את הפעולה: ${assessmentItems[2].options[id]}" ${locked}><span class="sort-source-copy">${assessmentItems[2].options[id]}</span><span class="drag-handle" aria-hidden="true">⠿</span></button>`
    )
    .join('');
  if (assessmentLocked) return;
  updateAssessmentReadiness();
  /* All input methods update the same assessmentOrder array: native drag and drop, pointer drag, and keyboard-operable buttons (place, move up/down, return to the bank). */
  slots.querySelectorAll('.assessment-sort-slot').forEach(slot => {
    slot.addEventListener('dragstart', event => {
      const id = slot.dataset.action;
      if (id === '') {
        event.preventDefault();
        return;
      }
      event.dataTransfer.setData('text/plain', id);
      event.dataTransfer.effectAllowed = 'move';
      setAssessmentDragPreview(event, slot);
    });
    slot.addEventListener('dragover', event => event.preventDefault());
    slot.addEventListener('drop', event => {
      event.preventDefault();
      const id = Number(event.dataTransfer.getData('text/plain')),
        target = Number(slot.dataset.slot),
        from = assessmentOrder.indexOf(id);
      if (!Number.isInteger(id) || id < 0 || id > 3) return;
      if (from >= 0) {
        [assessmentOrder[from], assessmentOrder[target]] = [
          assessmentOrder[target],
          assessmentOrder[from]
        ];
      } else {
        assessmentOrder[target] = id;
      }
      renderAssessmentOrder();
    });
    slot.querySelector('[data-sort-remove]')?.addEventListener('click', event => {
      const id = slot.dataset.action;
      assessmentOrder[Number(slot.dataset.slot)] = null;
      renderAssessmentOrder();
      /* Keep focus on the card that returned to the bank (ring only for keyboard activation). */
      bank
        .querySelector(`.assessment-sort-source[data-action="${id}"]`)
        ?.focus({ focusVisible: event.detail === 0 });
    });
    slot.querySelectorAll('[data-sort-move]').forEach(button =>
      button.addEventListener('click', event => {
        const pos = Number(slot.dataset.slot),
          to = pos + Number(button.dataset.sortMove);
        if (to < 0 || to > 3) return;
        [assessmentOrder[pos], assessmentOrder[to]] = [assessmentOrder[to], assessmentOrder[pos]];
        renderAssessmentOrder();
        /* Follow the moved card, skipping disabled arrows (e.g. "up" in the first slot). */
        document
          .querySelector(`[data-slot="${to}"] [data-sort-move]:not([disabled])`)
          ?.focus({ focusVisible: event.detail === 0 });
      })
    );
  });
  bank.querySelectorAll('.assessment-sort-source:not(.is-assigned)').forEach(source => {
    source.addEventListener('dragstart', event => {
      event.dataTransfer.setData('text/plain', source.dataset.action);
      event.dataTransfer.effectAllowed = 'move';
      setAssessmentDragPreview(event, source);
    });
    source.addEventListener('click', event => {
      /* Click, Enter or Space places the card in the first empty slot (nothing happens when all slots are full). */
      const next = assessmentOrder.indexOf(null);
      if (next < 0) return;
      const id = Number(source.dataset.action);
      assessmentOrder[next] = id;
      renderAssessmentOrder();
      /* Re-rendering removes the clicked button, so keep focus inside the question: move to the next unplaced card, or to the controls of the slot just filled.
   The focus ring is shown only for keyboard activation (event.detail is 0), so mouse and touch users see no change. */
      const start = assessmentPoolOrder.indexOf(id),
        nextId = [
          ...assessmentPoolOrder.slice(start + 1),
          ...assessmentPoolOrder.slice(0, start)
        ].find(item => !assessmentOrder.includes(item));
      (nextId !== undefined
        ? bank.querySelector(`.assessment-sort-source[data-action="${nextId}"]`)
        : slots.querySelector(`[data-slot="${next}"] .sort-controls button:not([disabled])`)
      )?.focus({ focusVisible: event.detail === 0 });
    });
  });
  initAssessmentPointerDrag();
}
/* ========== Assessment - scoring and result ========== */
/* Q4: the category chosen for each statement (null when unanswered) and the statements marked wrongly or left unanswered. */
function assessmentClassifyResult() {
  const item = assessmentItems[3],
    choices = item.statements.map((statement, s) => {
      const input = document.querySelector(`[name="assessmentAnswer3-${s}"]:checked`);
      return input ? Number(input.value) : null;
    }),
    wrong = item.statements.filter((statement, s) => choices[s] !== statement.answer);
  return { choices, wrong, correctCount: item.statements.length - wrong.length };
}
/* Q1: 1 point for the correct option. Q2: 0 if any wrong option is chosen, 1 for both correct options, 0.5 for one correct option only. Q3: 1 point for the exact order 0,1,2,3. Q4: 1 point for all five statements, 0.5 for three or four, 0 for two or fewer. */
function assessmentScore() {
  const a1 = document.querySelector('[name="assessmentAnswer0"]:checked'),
    a2 = [...document.querySelectorAll('[name="assessmentAnswer1"]:checked')].map(input =>
      Number(input.value)
    ),
    a4 = assessmentClassifyResult().correctCount;
  return (
    (a1?.value === '1' ? 1 : 0) +
    (a2.some(value => [1, 3].includes(value))
      ? 0
      : a2.filter(value => [0, 2].includes(value)).length === 2
        ? 1
        : a2.length?.5:0) +
    (assessmentOrder.join(',') === '0,1,2,3' ? 1 : 0) +
    (a4 === 5 ? 1 : a4 >= 3 ? 0.5 : 0)
  );
}
function assessmentFeedback() {
  const answer1 = Number(document.querySelector('[name="assessmentAnswer0"]:checked')?.value),
    answers2 = [...document.querySelectorAll('[name="assessmentAnswer1"]:checked')].map(input =>
      Number(input.value)
    ),
    correctOrder = assessmentOrder.join(',') === '0,1,2,3',
    q1 =
      answer1 === 1
        ? 'זיהיתם שהקושי של איתי נובע מכמות הכרטיסיות שמוצגות בפניו בבת אחת. ריבוי האפשרויות מקשה עליו לאתר את הכרטיסייה המתאימה. חשוב לזהות את החסם בפעילות עצמה ולא להסיק מיד שהמשתתף אינו מעוניין לקחת חלק.'
        : 'נסו להתמקד במה שאיתי מתאר ובמה שקורה בזמן שהוא מנסה לבחור כרטיסייה. מה במצב הקיים מקשה עליו למצוא את מה שהוא מחפש?',
    /* Q2: at least one correct option is chosen; hasWrong2 adds a wrong one (shown as partial, still 0 points). */
    hasCorrect2 = answers2.some(value => [0, 2].includes(value)),
    hasWrong2 = answers2.some(value => [1, 3].includes(value)),
    q2 =
      answers2.length === 2 && answers2.includes(0) && answers2.includes(2)
        ? 'בחרתם התאמות שמצמצמות את העומס ומקלות על איתי לאתר את הכרטיסייה המתאימה. הצגת מספר קטן יותר של כרטיסיות ומיונן לקבוצות יכולות להפוך את הבחירה לברורה ונוחה יותר.'
        : hasCorrect2 && !hasWrong2
          ? 'אתם בכיוון הנכון! זיהיתם התאמה אחת שיכולה לסייע לאיתי, אך קיימת אפשרות נוספת שיכולה להקל עליו. חשבו כיצד אפשר גם לצמצם את כמות האפשרויות וגם לארגן אותן בצורה ברורה יותר.'
          : hasCorrect2
            ? 'יש בבחירה שלכם פעולה שיכולה לעזור לאיתי, אבל גם פעולה שמשאירה לפניו את כל הכרטיסיות בבת אחת. בדקו שוב איזו פעולה מפחיתה את העומס?'
            : 'חשבו מה מקשה על איתי כרגע, כדאי לבחור פעולות שמפחיתות את העומס ומארגנות את החומרים בצורה ברורה.',
    q3 = correctOrder
      ? 'התאמה טובה מתחילה בהתבוננות ובהבנת הקושי, ממשיכה בבירור הצורך וההעדפה של המשתתף, ורק לאחר מכן בבחירת ההתאמה ובבדיקה אם היא אכן עוזרת.'
      : 'חשבו על כל פעולה: מה צריך לדעת לפני שמבצעים אותה? ומה אפשר לבדוק רק אחרי שכבר ניסינו התאמה?',
    classify = assessmentClassifyResult(),
    q4 =
      classify.correctCount === 5
        ? 'הבחנתם בין מה שאיתי עשה ואמר במקרה לבין מה שעוד לא ידוע עליו. לפני שבוחרים התאמה, כדאי לברר את הדברים שלא ידועים עם איתי.'
        : classify.correctCount >= 3
          ? 'חלק מהמשפטים סימנתם נכון, אבל לא את כולם. חזרו לתיאור המקרה ובדקו לגבי כל משפט: האם זה כתוב שם, או שזו השערה?'
          : 'קראו שוב את תיאור המקרה ושימו לב מה איתי עשה ומה הוא אמר.';
  return [
    { correct: answer1 === 1, text: q1, answer: assessmentItems[0].options[answer1] },
    {
      correct: answers2.length === 2 && answers2.includes(0) && answers2.includes(2),
      partial: hasCorrect2,
      text: q2,
      answer: answers2.map(value => assessmentItems[1].options[value]).join(' · ')
    },
    {
      correct: correctOrder,
      text: q3,
      answer: assessmentOrder.map(value => assessmentItems[2].options[value]).join(' ← ')
    },
    {
      correct: classify.correctCount === 5,
      partial: classify.correctCount >= 3 && classify.correctCount < 5,
      text: q4,
      answer: assessmentItems[3].statements
        .map(
          (statement, s) =>
            `${statement.text} – ${assessmentItems[3].categories[classify.choices[s]] ?? 'לא סומן'}`
        )
        .join(' · ')
    }
  ];
}
/* ========== Assessment - validation on "check" / "submit" ========== */
/* Error message of questions 1–4 (question 5 has its own messages in validateOpenAnswer). */
const assessmentRequiredMessages = [
  'יש לבחור תשובה אחת.',
  'יש לבחור לפחות תשובה אחת.',
  'יש לסדר את כל ארבע הפעולות.',
  'יש לסמן תשובה לכל המשפטים.'
];
/* True when question 1–4 (index 0–3) is answered completely. */
function assessmentQuestionComplete(index) {
  if (index === 0 || index === 1) return !!document.querySelector(`[name="assessmentAnswer${index}"]:checked`);
  if (index === 2) return !assessmentOrder.includes(null);
  return !assessmentClassifyResult().choices.includes(null);
}
/* Part A (questions 1–4) is complete: enough for "check". */
function assessmentPartAComplete() {
  return [0, 1, 2, 3].every(assessmentQuestionComplete);
}
/* The whole form is complete and question 5 meets its conditions: needed for "submit". */
function assessmentFormComplete() {
  return (
    assessmentPartAComplete() &&
    validateOpenAnswer(document.querySelector('#openAnswer').value).kind === 'valid'
  );
}
/* Marks question 1–4 in red with its message, or clears both (empty message). */
function setAssessmentQuestionError(index, message) {
  document.querySelector(`#assessmentQuestion${index}`).classList.toggle('is-invalid', !!message);
  const error = document.querySelector(`#assessmentError${index}`);
  if (error.textContent !== message) error.textContent = message;
}
/* The element that receives focus in an invalid question: the first statement still unmarked in question 4;
   in question 3 the question itself (on a phone the action bank is below the slots, off-screen), announced
   with its title and error; otherwise the first enabled control in the question. */
function assessmentFocusTarget(index) {
  if (index === 2) return document.querySelector('#assessmentQuestion2');
  if (index === 3) {
    const s = assessmentClassifyResult().choices.indexOf(null);
    return document.querySelector(`[name="assessmentAnswer3-${s}"]`);
  }
  return document.querySelector(
    `#assessmentQuestion${index} input:not([disabled]), #assessmentQuestion${index} button:not([disabled])`
  );
}
/* Runs after an attempt to check an incomplete part A, or to submit an incomplete form (includeOpen: question 5
   too): marks every question that needs a fix, then scrolls to the first one (in page order) and moves focus
   into it. */
function showAssessmentValidation(includeOpen) {
  let first = null;
  [0, 1, 2, 3].forEach(index => {
    const complete = assessmentQuestionComplete(index);
    setAssessmentQuestionError(index, complete ? '' : assessmentRequiredMessages[index]);
    if (!complete && !first)
      first = { question: document.querySelector(`#assessmentQuestion${index}`), target: assessmentFocusTarget(index) };
  });
  if (includeOpen) {
    openAnswerChecked = true;
    if (!showOpenAnswerValidation(true) && !first)
      first = { question: document.querySelector('#openQuestion'), target: document.querySelector('#openAnswer') };
  }
  if (!first) return;
  first.question.scrollIntoView({ block: 'start' });
  (first.target || first.question).focus({ preventScroll: true });
}
/* After a failed attempt, a question that has been fixed loses its red mark at once (question 5 is updated
   live by its own validation). */
function clearFixedAssessmentErrors() {
  [0, 1, 2, 3].forEach(index => {
    if (assessmentQuestionComplete(index)) setAssessmentQuestionError(index, '');
  });
}
/* Updates the aria-disabled state of both buttons. They stay focusable and clickable, so an attempt on an
   incomplete form shows the validation. */
function updateAssessmentReadiness() {
  if (assessmentLocked) return;
  clearFixedAssessmentErrors();
  /* "Check" needs a complete part A and a change in it since the last check; "submit" a complete, valid form. */
  document
    .querySelector('#checkAssessment')
    .setAttribute('aria-disabled', String(!assessmentPartAComplete() || !assessmentChangedSinceCheck()));
  document
    .querySelector('#submitAssessment')
    .setAttribute('aria-disabled', String(!!submitUnavailableReason || !assessmentFormComplete()));
  saveAssessmentDraft();
}
/* ========== Assessment - feedback under each question ========== */
/* Current answers of questions 1–5, one comparable string per question. */
function assessmentAnswerSnapshots() {
  return [
    document.querySelector('[name="assessmentAnswer0"]:checked')?.value ?? '',
    [...document.querySelectorAll('[name="assessmentAnswer1"]:checked')].map(input => input.value).join(','),
    assessmentOrder.join(','),
    assessmentClassifyResult().choices.join(','),
    document.querySelector('#openAnswer').value
  ];
}
/* True before the first check, or when an answer in part A differs from the last check (changing an answer and
   then changing it back counts as no change; question 5 is not part of the check). */
function assessmentChangedSinceCheck() {
  if (!checkedAnswerSnapshots) return true;
  return assessmentAnswerSnapshots()
    .slice(0, 4)
    .some((answer, index) => answer !== checkedAnswerSnapshots[index]);
}
/* Builds one paragraph with plain text (all feedback is inserted as text, never as HTML). */
function feedbackParagraph(className, text) {
  const paragraph = document.createElement('p');
  paragraph.className = className;
  paragraph.textContent = text;
  return paragraph;
}
/* Shows the existing feedback under questions 1–4 and, after the submission (includeOpen), the acknowledgement
   under question 5. Feedback stays visible after an answer is changed, until the next check replaces it. */
function showAssessmentFeedback(includeOpen = false) {
  assessmentFeedback().forEach((item, index) => {
    const box = document.querySelector(`#assessmentFeedback${index}`),
      kind = item.correct ? 'correct' : item.partial ? 'partial' : 'wrong',
      result = document.createElement('div');
    /* The status title sits inside the feedback box, above the feedback text. Green box when correct, red box
       when partial or wrong. */
    result.className = `feedback ${item.correct ? 'success' : 'try'}`;
    result.append(
      feedbackParagraph(
        'question-feedback-status',
        { correct: 'תשובה נכונה', partial: 'תשובה חלקית', wrong: 'תשובה שגויה' }[kind]
      ),
      feedbackParagraph('question-feedback-text', item.text)
    );
    box.replaceChildren(result);
    box.hidden = false;
  });
  if (!includeOpen) return;
  const openBox = document.querySelector('#openAnswerFeedback');
  openBox.replaceChildren(feedbackParagraph('feedback success', 'התשובה התקבלה.'));
  openBox.hidden = false;
}
/* ========== Assessment - check ========== */
/* Checks part A (questions 1–4) only. Runs when it is complete and something in it changed since the last check
   (this also blocks a double click: right after a check nothing has changed). */
function runAssessmentCheck() {
  if (assessmentLocked || assessmentBusy) return;
  if (!assessmentPartAComplete()) {
    showAssessmentValidation(false);
    return;
  }
  if (!assessmentChangedSinceCheck()) return;
  assessmentBusy = true;
  assessmentCheckCount++;
  showAssessmentFeedback();
  checkedAnswerSnapshots = assessmentAnswerSnapshots();
  updateAssessmentReadiness();
  reportCheckSave(saveLmsProgress());
  /* Jump to the first question; focus moves to it, and screen readers read its title and feedback
     (the question is described by its feedback). */
  const firstQuestion = document.querySelector('#assessmentQuestion0');
  firstQuestion.scrollIntoView({ block: 'start' });
  firstQuestion.focus({ preventScroll: true });
  assessmentBusy = false;
}
/* ========== Assessment - submit unavailable (outside Moodle, preview, review) ========== */
/* Why the submission is not possible on this launch ('' when it is). In preview and review the submit button stays
   visible but locked (aria-disabled, still focusable), with the reason under it, read with the button
   (aria-describedby). Outside Moodle the submit button is not shown at all. */
let submitUnavailableReason = '';
function setSubmitUnavailable(reason) {
  submitUnavailableReason = reason;
  const note = document.querySelector('#submitUnavailableNote'),
    submit = document.querySelector('#submitAssessment');
  note.textContent = reason;
  note.hidden = false;
  submit.setAttribute('aria-describedby', 'submitUnavailableNote');
  submit.setAttribute('aria-disabled', 'true');
}
function hideSubmit() {
  submitUnavailableReason = 'outside';
  document.querySelector('#submitAssessment').closest('.assessment-actions').hidden = true;
}
/* ========== Assessment - final submission ========== */
function requestAssessmentSubmit() {
  if (assessmentLocked || assessmentBusy || submitUnavailableReason) return;
  if (!assessmentFormComplete()) {
    showAssessmentValidation(true);
    return;
  }
  document.querySelector('#submitConfirmDialog').showModal();
}
/* Locks every answer: radio buttons and checkboxes disabled, question 5 read-only (still readable), the
   ordering re-rendered without drag and with disabled controls, and the check/submit area hidden. */
function lockAssessmentForm() {
  assessmentLocked = true;
  document
    .querySelectorAll('#assessmentForm input, #assessmentForm button')
    .forEach(control => (control.disabled = true));
  document.querySelector('#openAnswer').readOnly = true;
  renderAssessmentOrder();
  /* "Check" (end of part A) and "submit" (below the form) */
  document.querySelectorAll('.assessment-actions').forEach(actions => (actions.hidden = true));
}
/* Closing message inside the assessment form, under the questions: the score out of 100 (rounded for display;
   the exact value is kept for the LMS in a later stage) and only the pass or fail sentence that applies. */
function renderAssessmentSummary(moveFocus = true, headline = 'הטופס נשלח בהצלחה!', scoreNote = '') {
  const points = assessmentScore(),
    passed = points >= 3,
    completion = document.querySelector('#assessmentCompletion');
  const scoreLine = document.createElement('p'),
    score = document.createElement('strong');
  scoreLine.className = 'assessment-completion-score';
  score.textContent = `הציון שלך – ${Math.round((points / 4) * 100)} מתוך 100`;
  scoreLine.append(score, `. ${passed ? 'עברת' : 'לא עברת'} את הלומדה.${scoreNote ? ` ${scoreNote}` : ''}`);
  completion.replaceChildren(feedbackParagraph('assessment-completion-text', headline), scoreLine);
  completion.hidden = false;
  if (moveFocus) completion.focus();
}
/* The submission was not saved (writing blocked, or Moodle reported a failure): no success message and no score.
   "Submit" stays locked until the next launch; the local copy (when it could be written) keeps the answers. */
function renderSubmitFailure(answersKept) {
  const completion = document.querySelector('#assessmentCompletion');
  completion.replaceChildren(
    feedbackParagraph(
      'assessment-completion-text',
      answersKept ? LMS_MESSAGES.submitFailedKept : LMS_MESSAGES.submitFailed
    )
  );
  completion.hidden = false;
  completion.focus();
}
function finalizeAssessment() {
  if (assessmentLocked || assessmentBusy) return;
  assessmentBusy = true;
  /* Keep the Q5 answer exactly as written (for the LMS report in a later stage). */
  submittedOpenAnswer = document.querySelector('#openAnswer').value;
  showAssessmentFeedback(true);
  checkedAnswerSnapshots = assessmentAnswerSnapshots();
  lockAssessmentForm();
  /* Inside Moodle the success message appears only when Moodle reported that the submission was saved. Outside
     Moodle the form behaves as before. */
  const save = saveLmsProgress(true);
  if ((lms.connected || lms.connectionFailed) && !save.saved) renderSubmitFailure(save.kept);
  /* Moodle reported the save; the unit cannot verify that it arrived, so the wording says only that. */
  else if (lms.connected) renderAssessmentSummary(true, LMS_MESSAGES.submitReported);
  /* Outside Moodle: the local score, with a note that nothing was saved or reported. */
  else renderAssessmentSummary(true, LMS_MESSAGES.outsideFinished, LMS_MESSAGES.outsideScoreNote);
  assessmentBusy = false;
}
/* ========== Assessment - events ========== */
const submitConfirmDialog = document.querySelector('#submitConfirmDialog');
document.querySelector('#assessmentForm').addEventListener('submit', event => event.preventDefault());
document.querySelector('#assessmentForm').addEventListener('input', updateAssessmentReadiness);
document.querySelector('#assessmentForm').addEventListener('change', updateAssessmentReadiness);
document.querySelector('#checkAssessment').addEventListener('click', runAssessmentCheck);
document.querySelector('#submitAssessment').addEventListener('click', requestAssessmentSubmit);
document.querySelector('#submitConfirmYes').addEventListener('click', () => {
  submitConfirmDialog.close('confirm');
  finalizeAssessment();
});
document.querySelector('#submitConfirmNo').addEventListener('click', () => submitConfirmDialog.close());
/* Cancelling (button or Escape) returns focus to the submit button. */
submitConfirmDialog.addEventListener('close', () => {
  if (submitConfirmDialog.returnValue !== 'confirm') document.querySelector('#submitAssessment').focus();
  submitConfirmDialog.returnValue = '';
});
/* ========== Moodle (SCORM 1.2) - connection and learner ========== */
/* Session state. Outside Moodle (no SCORM API) "connected" stays false and the form works as before: nothing is
   saved, nothing is restored and no resume dialog is shown. */
const lms = {
  connected: false,
  /* The unit was opened from Moodle (SCORM API found, or a Moodle package URL) but the connection failed. */
  connectionFailed: false,
  mode: '',
  studentId: '',
  firstName: '',
  draftKey: '',
  /* '' while the attempt is unknown (the server state could not be read or was not recognized). */
  attemptId: '',
  round: 1,
  /* Number of the last server state this launch knows (read or written). It orders the local copy against the
     server without relying on device clocks. */
  serverSeq: 0,
  /* True once the attempt id was read back from the server (suspend_data) on some launch. */
  attemptConfirmed: false,
  /* Local saving of answers is off until the learner answers the resume dialog. */
  draftEnabled: false,
  /* True when the server state could not be read or recognized, or the launch mode is unknown: nothing is
     written to the server on this launch, so data that could not be read is never overwritten. */
  serverWriteBlocked: false,
  /* True when the launch mode is unknown: the local copy is neither written nor removed. */
  localWriteBlocked: false,
  /* Result of the last server save (null: none yet), for the save messages of a later stage. */
  lastServerSave: null,
  pendingState: null,
  /* lesson_status read at launch (a passed attempt is never changed to failed). */
  statusAtLaunch: '',
  /* Time the session started, for cmi.core.session_time. */
  launchTime: 0,
  /* True once the session was ended (quit): no more calls to the LMS. */
  terminated: false
};
const LMS_STATE_VERSION = 1;
const DRAFT_MAX_AGE = 30 * 24 * 60 * 60 * 1000;
const LMS_MESSAGES = {
  connectionFailed: 'לא ניתן היה להתחבר למערכת הלמידה, ולכן התשובות לא יישמרו.',
  modeUnknown: 'לא ניתן היה לקבל ממערכת הלמידה את פרטי הכניסה, ולכן התשובות לא יישמרו בכניסה הזאת.',
  readFailed: 'החיבור למערכת הלמידה לא אומת, ולכן לא ניתן להבטיח שהתשובות יישמרו.',
  unrecognized: 'המידע השמור במערכת הלמידה לא זוהה, ולכן התשובות לא יישמרו בה בכניסה הזאת.',
  unboundCopy:
    'במכשיר הזה נמצאו תשובות מכניסה קודמת שבה החיבור למערכת הלמידה לא אומת. לא ניתן לשייך אותן בבטחה לניסיון הזה, ולכן הן לא שוחזרו.',
  review: 'הטופס פתוח לצפייה בלבד. לא ניתן לערוך תשובות או לשמור שינויים.',
  browse: 'תצוגה מקדימה: הלומדה מוצגת לצפייה בלבד, והתשובות לא נשמרות.',
  submitBrowse: 'במצב תצוגה מקדימה הלומדה מוצגת לצפייה בלבד והתשובות לא נשלחות.',
  submitReview: 'במצב צפייה לא ניתן לערוך תשובות או לשמור שינויים.',
  outside: 'היחידה פתוחה מחוץ למערכת הלמידה, ולכן התשובות והציון לא יישמרו.',
  outsideFinished: 'סיימת את ההערכה. התשובות לא נשמרו במערכת הלמידה.',
  outsideScoreNote: 'הציון לא דווח למערכת הלמידה.',
  alreadySubmitted: 'הטופס כבר נשלח.',
  checkFailedKept: 'הבדיקה לא נשמרה במערכת הלמידה. התשובות נשמרו במכשיר הזה.',
  checkFailed: 'הבדיקה לא נשמרה במערכת הלמידה.',
  submitReported: 'הטופס נשלח בהצלחה!',
  submitFailedKept:
    'הטופס לא נשלח: מערכת הלמידה לא אישרה את שמירתו. התשובות נשמרו במכשיר הזה. כדי לשלוח, צאו מהיחידה, היכנסו מחדש ושלחו שוב. אם ההודעה חוזרת, פנו לצוות ההדרכה.',
  submitFailed: 'הטופס לא נשלח: מערכת הלמידה לא אישרה את שמירתו. אם ההודעה חוזרת, פנו לצוות ההדרכה.'
};
/* First name only: Moodle sends "Last, First" (SCORM 1.2 standard mode) or "First Last". An empty value or the
   wrapper's "null" / "undefined" outside Moodle gives no name, and the greeting is shown without it. */
function lmsFirstName(fullName) {
  const name = String(fullName ?? '').trim();
  if (!name || name === 'null' || name === 'undefined') return '';
  if (name.includes(',')) return name.slice(name.indexOf(',') + 1).trim();
  return name.split(/\s+/)[0];
}
/* Reads one value. Returns null when the LMS reports an error (pipwerks returns a string even then). */
function lmsGet(element) {
  const value = pipwerks.SCORM.get(element);
  return pipwerks.SCORM.debug.getCode() === 0 ? value : null;
}
/* Saving is allowed only in a normal launch (review and browse modes never write). */
function lmsCanWrite() {
  return lms.connected && !lms.terminated && lms.mode === 'normal';
}
/* The activity id (context id) in a Moodle package URL: /pluginfile.php/{id}/mod_scorm/content/... or, when the
   site does not use slash arguments, pluginfile.php?file=/{id}/mod_scorm/content/... A pluginfile URL without
   it gives '' (no local copy, so activities are never mixed); any other URL uses the page path. */
function lmsContextId() {
  const inPath = location.pathname.match(/\/pluginfile\.php\/(\d+)\/mod_scorm\/content\//);
  if (inPath) return inPath[1];
  const file = new URLSearchParams(location.search).get('file');
  const inQuery = file && file.match(/^\/(\d+)\/mod_scorm\/content\//);
  if (inQuery) return inQuery[1];
  return /pluginfile\.php/.test(location.pathname) ? '' : location.pathname;
}
/* True when the page was opened as a Moodle SCORM package. */
function insideMoodleUrl() {
  return /\/mod_scorm\/content\//.test(location.pathname + (new URLSearchParams(location.search).get('file') || ''));
}
function newAttemptId() {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return [...bytes].map(byte => byte.toString(16).padStart(2, '0')).join('');
}
/* ========== Moodle - saved state (suspend_data) and local copy (localStorage) ========== */
/* One state object, kept in suspend_data on the server and as a local copy on this device:
   a = attempt id, s = number of the server state (it grows by one on every server save; a local copy keeps the
   number of the server state it is based on), r = round (restarts), n = checks done, ans = current answers,
   chk = answers at the last check, sub = submitted, t = time of saving (only for the 30-day expiry of the local
   copy). Answers use the same per-question strings as the snapshots. */
function currentAssessmentState(submitted = false) {
  return {
    v: LMS_STATE_VERSION,
    a: lms.attemptId,
    s: lms.serverSeq,
    r: lms.round,
    n: assessmentCheckCount,
    ans: assessmentAnswerSnapshots(),
    chk: checkedAnswerSnapshots,
    sub: submitted || assessmentLocked,
    t: Date.now()
  };
}
/* Accepts only a well-formed state of this version (anything else is treated as not recognized). A local copy
   may have no attempt id ('' = made while the attempt was unknown). */
function parseAssessmentState(text, allowUnknownAttempt = false) {
  try {
    const state = JSON.parse(text);
    const isAnswers = list => Array.isArray(list) && list.length === 5 && list.every(item => typeof item === 'string');
    const isCount = value => Number.isInteger(value) && value >= 0;
    if (
      state &&
      state.v === LMS_STATE_VERSION &&
      typeof state.a === 'string' &&
      (/^[0-9a-f]{16}$/.test(state.a) || (allowUnknownAttempt && state.a === '')) &&
      (state.s === undefined || isCount(state.s)) &&
      (state.r === undefined || isCount(state.r)) &&
      isCount(state.n) &&
      isAnswers(state.ans) &&
      (state.chk === null || isAnswers(state.chk))
    )
      return { ...state, s: state.s ?? 0, r: state.r || 1 };
  } catch (error) {
    /* not JSON */
  }
  return null;
}
/* True when at least one question has an answer (right after "start over" there are none, so no dialog). */
function stateHasAnswers(state) {
  return !!state && state.ans.some(answer => answer.replace(/,/g, '') !== '');
}
/* Every write to the server goes through here: only in a normal launch, with a known attempt, and never after
   the server state could not be read or recognized. */
function lmsServerWriteAllowed() {
  return lmsCanWrite() && !lms.serverWriteBlocked && !!lms.attemptId;
}
/* ========== Moodle - interactions (cmi.interactions.n) ========== */
/* Option index 0–3 -> letter a–d (questions 1–3: the option order in assessmentItems; question 4: the category,
   a = known from the case, b = needs checking). */
function interactionLetter(index) {
  return 'abcd'.charAt(index);
}
/* Local time of the report, HH:MM:SS (CMITime). */
function interactionTime() {
  const now = new Date();
  return [now.getHours(), now.getMinutes(), now.getSeconds()].map(value => String(value).padStart(2, '0')).join(':');
}
/* The records of one event, as in the spec's mapping table (part 4): four for a check (questions 1–4, id prefix
   r{round}_c{check}_) and five for the submission (r{round}_final_). The result of questions 1–4 comes from the
   existing feedback ("correct" only when fully correct; a partial answer is reported as wrong). Question 5 is
   not checked or scored: submittedOpenAnswer is reported on the submission only, always neutral. Every
   student_response is cut to 255 characters as a safeguard (the form already limits question 5). */
function buildInteractionRecords(isFinal) {
  const prefix = isFinal ? `r${lms.round}_final_` : `r${lms.round}_c${assessmentCheckCount}_`,
    feedback = assessmentFeedback(),
    time = interactionTime(),
    q1 = document.querySelector('[name="assessmentAnswer0"]:checked'),
    q2 = [...document.querySelectorAll('[name="assessmentAnswer1"]:checked')]
      .map(input => interactionLetter(Number(input.value)))
      .sort()
      .join(','),
    q3 = assessmentOrder.map(interactionLetter).join(','),
    q4 = assessmentClassifyResult()
      .choices.map((choice, s) => `${s + 1}.${interactionLetter(choice)}`)
      .join(',');
  const scored = (id, type, pattern, response, item) => ({
    id: prefix + id,
    type,
    pattern,
    weighting: '1',
    response,
    result: item.correct ? 'correct' : 'wrong',
    time
  });
  const records = [
    scored('q1_barrier', 'choice', 'b', q1 ? interactionLetter(Number(q1.value)) : '', feedback[0]),
    scored('q2_adjustments', 'choice', 'a,c', q2, feedback[1]),
    scored('q3_order', 'sequencing', 'a,b,c,d', q3, feedback[2]),
    scored('q4_known_or_check', 'matching', '1.b,2.a,3.b,4.a,5.b', q4, feedback[3])
  ];
  if (isFinal)
    records.push({
      id: `${prefix}q5_maya_open`,
      type: 'fill-in',
      pattern: null,
      weighting: '0',
      response: submittedOpenAnswer,
      result: 'neutral',
      time
    });
  return records.map(record => ({ ...record, response: record.response.slice(0, 255) }));
}
/* Writes the records after the existing ones: index n = cmi.interactions._count, read just before writing.
   Field order per record: id, type, correct_responses.0.pattern (not for question 5), weighting,
   student_response, result, time. Stops at the first failure (no commit follows; fields already written are
   not undone). Returns true when every field was accepted. */
function writeInteractions(records) {
  const countText = lmsGet('cmi.interactions._count'),
    start = Number(countText);
  if (countText === null || countText === '' || !Number.isInteger(start) || start < 0) {
    console.warn('Yomale: cmi.interactions._count could not be read, LMS error', pipwerks.SCORM.debug.getCode());
    return false;
  }
  for (const [offset, record] of records.entries()) {
    const base = `cmi.interactions.${start + offset}.`;
    const fields = [
      ['id', record.id],
      ['type', record.type],
      ...(record.pattern === null ? [] : [['correct_responses.0.pattern', record.pattern]]),
      ['weighting', record.weighting],
      ['student_response', record.response],
      ['result', record.result],
      ['time', record.time]
    ];
    for (const [name, value] of fields) {
      if (!pipwerks.SCORM.set(base + name, value)) {
        console.warn(`Yomale: ${base + name} was not saved, LMS error`, pipwerks.SCORM.debug.getCode());
        return false;
      }
    }
  }
  return true;
}
/* Score and status of the submission (spec part 5): score.raw is the score out of 100, rounded as on the result
   screen, with min 0 and max 100; passed / failed is decided by the points (3 or more of 4 = passed), not by the
   rounded number. A status of passed read at launch is never changed to failed in the same attempt. */
function finalScoreFields() {
  const points = assessmentScore(),
    status = points >= 3 ? 'passed' : 'failed',
    fields = [
      ['cmi.core.score.raw', String(Math.round((points / 4) * 100))],
      ['cmi.core.score.min', '0'],
      ['cmi.core.score.max', '100']
    ];
  if (!(status === 'failed' && lms.statusAtLaunch === 'passed')) fields.push(['cmi.core.lesson_status', status]);
  return fields;
}
/* Writes data model fields in order; stops at the first failure (with the field name and error code). */
function writeLmsFields(fields) {
  for (const [name, value] of fields) {
    if (!pipwerks.SCORM.set(name, value)) {
      console.warn(`Yomale: ${name} was not saved, LMS error`, pipwerks.SCORM.debug.getCode());
      return false;
    }
  }
  return true;
}
/* Writes the state to suspend_data and commits, all in one commit, in this order: interactions (when given),
   other fields (the score and status of the submission, when given), suspend_data, commit. Returns true only
   when every call reported success (a failure is never counted as saved). At the first failure nothing more is
   written and no commit is made for this event. */
function saveLmsState(state, records = null, fields = null) {
  if (!lmsServerWriteAllowed()) return false;
  const next = lms.serverSeq + 1;
  let saved = (!records || writeInteractions(records)) && (!fields || writeLmsFields(fields));
  if (saved && !pipwerks.SCORM.set('cmi.suspend_data', JSON.stringify({ ...state, s: next }))) {
    console.warn('Yomale: cmi.suspend_data was not saved, LMS error', pipwerks.SCORM.debug.getCode());
    saved = false;
  }
  if (saved && !pipwerks.SCORM.save()) {
    console.warn('Yomale: LMSCommit failed, LMS error', pipwerks.SCORM.debug.getCode());
    saved = false;
  }
  lms.lastServerSave = saved;
  if (saved) lms.serverSeq = next;
  return saved;
}
/* Local copy: one entry per site, activity and Moodle user (no name is stored). Storage can be blocked
   (private mode, settings), so every access is guarded. */
function readAssessmentDraft() {
  if (!lms.draftKey) return null;
  try {
    const text = localStorage.getItem(lms.draftKey);
    if (!text) return null;
    const draft = parseAssessmentState(text, true);
    const confirmed = JSON.parse(text).confirmed === true;
    if (!draft || !Number.isFinite(draft.t) || Date.now() - draft.t > DRAFT_MAX_AGE) {
      localStorage.removeItem(lms.draftKey);
      return null;
    }
    return { ...draft, confirmed };
  } catch (error) {
    return null;
  }
}
/* Returns true when the copy was written. */
function writeAssessmentDraft(state) {
  if (!lms.draftKey || lms.localWriteBlocked) return false;
  try {
    localStorage.setItem(lms.draftKey, JSON.stringify({ ...state, confirmed: lms.attemptConfirmed }));
    return true;
  } catch (error) {
    /* storage unavailable: restoring then relies on the server only */
    return false;
  }
}
function removeAssessmentDraft() {
  if (!lms.draftKey || lms.localWriteBlocked) return;
  try {
    localStorage.removeItem(lms.draftKey);
  } catch (error) {
    /* storage unavailable */
  }
}
/* Every change between checks is kept only on this device (called on each answer change). */
function saveAssessmentDraft() {
  if (!lms.draftEnabled || !lmsCanWrite() || assessmentLocked) return;
  writeAssessmentDraft(currentAssessmentState());
}
/* After a check or the final submission: the state goes to the server and to the local copy. Returns whether
   the server reported the save and whether the local copy was written. The local copy is never removed here,
   even after a reported success (Moodle can report success for a save that did not arrive): it is removed on a
   later launch, once the server state shows the submission. It is kept as not submitted, so the answers can be
   restored and sent again. */
/* "attempted" is true when a server save was tried (not blocked), so a failure message is shown only then. The
   interactions of the event (four for a check, five for the submission) are written in the same commit as suspend_data; the
   submission also writes the score and status. */
function saveLmsProgress(submitted = false) {
  if (!lms.draftEnabled || !lmsCanWrite()) return { attempted: false, saved: false, kept: false };
  const attempted = lmsServerWriteAllowed();
  const saved =
    attempted &&
    saveLmsState(
      currentAssessmentState(submitted),
      buildInteractionRecords(submitted),
      submitted ? finalScoreFields() : null
    );
  /* rep marks a submission the server reported as saved: if a later launch finds the server empty, it is a new
     Moodle attempt, and the copy is not offered as an unsubmitted assessment. */
  const kept = writeAssessmentDraft({ ...currentAssessmentState(), sub: false, rep: submitted && saved });
  return { attempted, saved, kept };
}
/* After a check: a message when the save was tried and failed; it is removed after a successful check. */
function reportCheckSave(save) {
  hideSessionStatus(LMS_MESSAGES.checkFailedKept);
  hideSessionStatus(LMS_MESSAGES.checkFailed);
  if (save.attempted && !save.saved)
    showSessionStatus(save.kept ? LMS_MESSAGES.checkFailedKept : LMS_MESSAGES.checkFailed);
}
/* ========== Moodle - restoring answers ========== */
/* Puts the saved answers (one string per question) back into the form. */
function applyAssessmentAnswers(answers) {
  document.querySelectorAll('#assessmentForm input[type="radio"], #assessmentForm input[type="checkbox"]').forEach(input => {
    input.checked = false;
  });
  const q1 = document.querySelector(`[name="assessmentAnswer0"][value="${CSS.escape(answers[0])}"]`);
  if (q1) q1.checked = true;
  answers[1]
    .split(',')
    .filter(Boolean)
    .forEach(value => {
      const input = document.querySelector(`[name="assessmentAnswer1"][value="${CSS.escape(value)}"]`);
      if (input) input.checked = true;
    });
  const order = answers[2].split(',').map(value => (value === '' ? null : Number(value)));
  assessmentOrder =
    order.length === 4 && order.every(value => value === null || [0, 1, 2, 3].includes(value))
      ? order
      : [null, null, null, null];
  answers[3].split(',').forEach((value, s) => {
    if (value === '') return;
    const input = document.querySelector(`[name="assessmentAnswer3-${s}"][value="${CSS.escape(value)}"]`);
    if (input) input.checked = true;
  });
  document.querySelector('#openAnswer').value = answers[4];
  updateOpenAnswerCounter();
  renderAssessmentOrder();
}
/* Restores answers, the feedback of the last check (shown for the answers that were checked, as after a check)
   and the number of checks. */
function restoreAssessmentState(state) {
  assessmentCheckCount = state.n;
  checkedAnswerSnapshots = null;
  if (state.chk) {
    applyAssessmentAnswers(state.chk);
    showAssessmentFeedback();
    checkedAnswerSnapshots = state.chk.slice();
  }
  applyAssessmentAnswers(state.ans);
  updateAssessmentReadiness();
}
/* Empties every answer, feedback and validation mark (the number of checks keeps running). */
function resetAssessmentForm() {
  applyAssessmentAnswers(['', '', ',,,', ',,,,', '']);
  resetOpenAnswer();
  [0, 1, 2, 3].forEach(index => {
    setAssessmentQuestionError(index, '');
    const box = document.querySelector(`#assessmentFeedback${index}`);
    box.replaceChildren();
    box.hidden = true;
  });
  const openBox = document.querySelector('#openAnswerFeedback');
  openBox.replaceChildren();
  openBox.hidden = true;
  checkedAnswerSnapshots = null;
  updateAssessmentReadiness();
}
/* Message line at the top of the form, a polite live region (role="status", aria-atomic="false",
   aria-relevant="additions"): every message is its own element, added or removed on its own, so a new message
   is announced without reading the others again, and focus does not move. The area stays in the page even when
   empty (collapsed by CSS), since a region that appears together with its content is often not announced. */
function sessionStatusItem(text) {
  return [...document.querySelector('#assessmentSessionStatus').children].find(item => item.dataset.message === text);
}
function showSessionStatus(text) {
  if (sessionStatusItem(text)) return;
  const status = document.querySelector('#assessmentSessionStatus'),
    item = document.createElement('span');
  item.dataset.message = text;
  item.textContent = status.children.length ? ` ${text}` : text;
  status.append(item);
}
function hideSessionStatus(text) {
  sessionStatusItem(text)?.remove();
}
/* Locked view. Review mode: what the server holds, with the review message. A submitted attempt: the answers,
   their feedback and the score; "already sent" only when there are no answers to show. */
function showLockedAssessment(state, reviewMode) {
  const hasAnswers = stateHasAnswers(state);
  if (hasAnswers) restoreAssessmentState(state);
  if (hasAnswers && (state.sub || !reviewMode)) {
    showAssessmentFeedback(true);
    lockAssessmentForm();
    renderAssessmentSummary(false);
  } else lockAssessmentForm();
  if (reviewMode) {
    showLmsNotice(LMS_MESSAGES.review);
    showLockedAssessmentButtons();
  }
  else if (!hasAnswers) showSessionStatus(LMS_MESSAGES.alreadySubmitted);
}
/* Review mode: the check and submit buttons stay visible but locked (aria-disabled; their clicks do nothing while
   the form is locked), with the reason under the submit button. */
function showLockedAssessmentButtons() {
  document.querySelectorAll('.assessment-actions').forEach(actions => (actions.hidden = false));
  const check = document.querySelector('#checkAssessment');
  check.disabled = false;
  check.setAttribute('aria-disabled', 'true');
  setSubmitUnavailable(LMS_MESSAGES.submitReview);
}
/* ========== Moodle - greeting and status notice at the top of the page ========== */
/* Status notice under the greeting (outside Moodle, review, browse); plain text only. */
function showLmsNotice(text) {
  const notice = document.querySelector('#lmsStatusNotice');
  notice.textContent = text;
  notice.hidden = false;
}
/* Greeting shown on every page load: with the first name only when connected to Moodle and the launch mode is
   known; otherwise the general greeting. Outside Moodle (not a failed Moodle launch) the notice says that
   nothing is saved. */
function renderLmsHeader() {
  document.querySelector('#learnerGreeting').textContent = lms.firstName
    ? `שלום ${lms.firstName}, איזה כיף שהצטרפת!`
    : 'שלום, איזה כיף שהצטרפת!';
  if (!lms.connected && !lms.connectionFailed) {
    showLmsNotice(LMS_MESSAGES.outside);
    /* Outside Moodle: answering and checking work, and there is no submit button. */
    hideSubmit();
  }
}
/* ========== Moodle - resume dialog ========== */
const resumeDialog = document.querySelector('#resumeDialog'),
  restartConfirmDialog = document.querySelector('#restartConfirmDialog');
function openResumeDialog(state) {
  lms.pendingState = state;
  document.querySelector('#resumeTitle').textContent = lms.firstName
    ? `${lms.firstName}, טוב לראות אותך שוב!`
    : 'טוב לראות אותך שוב!';
  showResumeDialog();
}
/* The focus goes to the dialog itself (a screen reader reads its title and text), so no focus ring appears on a
   button when the page opens; Tab moves to the buttons. Set explicitly: on page load the browser may skip it
   (for example when the URL has a #). */
function showResumeDialog() {
  resumeDialog.showModal();
  resumeDialog.focus();
}
/* Scrolling to a # in the URL at the end of page load can clear the focus: it is set again then. */
window.addEventListener(
  'load',
  () => {
    if (resumeDialog.open && !resumeDialog.contains(document.activeElement) && document.activeElement !== resumeDialog)
      resumeDialog.focus();
  },
  { once: true }
);
/* Moves to the first question of the form (after the resume dialog closes). */
function focusFirstAssessmentQuestion() {
  const firstQuestion = document.querySelector('#assessmentQuestion0');
  firstQuestion.scrollIntoView({ block: 'start' });
  firstQuestion.focus({ preventScroll: true });
}
/* "Continue": the saved answers and feedback come back (no extra message). Nothing is written to the server
   here: changes between checks stay on this device, and the server is written on the next check or submit. */
function resumeAssessment() {
  const state = lms.pendingState;
  resumeDialog.close();
  if (!state) return;
  lms.pendingState = null;
  lms.round = state.r || 1;
  restoreAssessmentState(state);
  lms.draftEnabled = true;
  writeAssessmentDraft(currentAssessmentState());
  focusFirstAssessmentQuestion();
}
/* "Start over" (after confirmation): empty form, a new round; checks already saved stay in Moodle's history. */
function restartAssessment() {
  const state = lms.pendingState;
  lms.pendingState = null;
  assessmentCheckCount = state ? state.n : 0;
  lms.round = (state?.r || 1) + 1;
  resetAssessmentForm();
  removeAssessmentDraft();
  lms.draftEnabled = true;
  saveLmsState(currentAssessmentState());
  focusFirstAssessmentQuestion();
}
/* The resume dialog cannot be closed without choosing (Escape does nothing). */
resumeDialog.addEventListener('cancel', event => event.preventDefault());
document.querySelector('#resumeContinue').addEventListener('click', resumeAssessment);
document.querySelector('#resumeRestart').addEventListener('click', () => {
  resumeDialog.close();
  restartConfirmDialog.showModal();
  document.querySelector('#restartConfirmNo').focus();
});
document.querySelector('#restartConfirmYes').addEventListener('click', () => restartConfirmDialog.close('confirm'));
document.querySelector('#restartConfirmNo').addEventListener('click', () => restartConfirmDialog.close());
/* "Continue from where I stopped" or Escape means not starting over, so the assessment continues from where the learner stopped (the
   same as "continue" in the resume dialog). */
restartConfirmDialog.addEventListener('close', () => {
  if (restartConfirmDialog.returnValue === 'confirm') restartAssessment();
  else if (lms.pendingState) resumeAssessment();
  restartConfirmDialog.returnValue = '';
});
/* ========== Moodle - launch ========== */
/* Starts a new attempt state on the server (and the local copy). Only when the server was read and is empty. */
function startNewAttempt() {
  lms.attemptId = newAttemptId();
  lms.round = 1;
  lms.serverSeq = 0;
  lms.attemptConfirmed = false;
  assessmentCheckCount = 0;
  lms.draftEnabled = true;
  saveLmsState(currentAssessmentState());
  writeAssessmentDraft(currentAssessmentState());
}
/* Restores the round and check numbering of a state without answers (empty form, numbering continues). */
function continueEmptyState(state) {
  lms.round = state.r || 1;
  assessmentCheckCount = state.n;
  lms.draftEnabled = true;
}
function startLmsSession() {
  if (!window.pipwerks) {
    /* The SCORM library did not load: a failed launch when the page is a Moodle package, otherwise outside. */
    if (insideMoodleUrl()) {
      lms.connectionFailed = true;
      showSessionStatus(LMS_MESSAGES.connectionFailed);
    }
    return;
  }
  pipwerks.SCORM.version = '1.2';
  /* The wrapper would set "incomplete" and commit right at connection, before suspend_data is read. The unit
     does it itself below, only when writing is allowed. */
  pipwerks.SCORM.handleCompletionStatus = false;
  lms.launchTime = Date.now();
  const apiFound = !!pipwerks.SCORM.API.getHandle();
  if (!pipwerks.SCORM.init()) {
    /* Opened from Moodle but not connected: not treated as working outside Moodle; nothing is saved. */
    if (apiFound || insideMoodleUrl()) {
      lms.connectionFailed = true;
      showSessionStatus(LMS_MESSAGES.connectionFailed);
    }
    return;
  }
  lms.connected = true;
  const mode = lmsGet('cmi.core.lesson_mode');
  lms.mode = mode ?? '';
  lms.studentId = lmsGet('cmi.core.student_id') || '';
  lms.firstName = lmsFirstName(lmsGet('cmi.core.student_name'));
  const contextId = lmsContextId();
  if (lms.studentId && contextId) lms.draftKey = `yomale:v1:${location.hostname}:${contextId}:${lms.studentId}`;

  const suspendText = pipwerks.SCORM.get('cmi.suspend_data'),
    suspendReadOk = pipwerks.SCORM.debug.getCode() === 0,
    server = suspendReadOk ? parseAssessmentState(suspendText) : null,
    unrecognized = suspendReadOk && suspendText !== '' && !server,
    status = (lms.statusAtLaunch = lmsGet('cmi.core.lesson_status') || ''),
    submittedStatus = status === 'passed' || status === 'failed';

  /* Browse (preview): the form can be answered and checked, nothing is saved or sent, and submitting is locked. */
  if (lms.mode === 'browse') {
    showLmsNotice(LMS_MESSAGES.browse);
    setSubmitUnavailable(LMS_MESSAGES.submitBrowse);
    return;
  }
  /* Review: a locked view of what the server holds, no dialog and no writing. */
  if (mode !== null && lms.mode !== 'normal') {
    showLockedAssessment(server, true);
    return;
  }
  /* Unknown launch mode: not locked as review; nothing is written to the server or the local copy, and the
     greetings are shown without the name. */
  if (mode === null) {
    lms.firstName = '';
    lms.serverWriteBlocked = true;
    lms.localWriteBlocked = true;
    showSessionStatus(LMS_MESSAGES.modeUnknown);
  }
  let draft = readAssessmentDraft();

  /* Submitted, as the server state shows: the locked view, and only now is the local copy removed. */
  if (server && server.sub) {
    removeAssessmentDraft();
    showLockedAssessment(server, false);
    return;
  }
  /* A final status without our submitted mark: a locked view of the answers that can be shown (nothing is
     removed or written). */
  if (submittedStatus) {
    showLockedAssessment(stateHasAnswers(server) ? server : draft, false);
    return;
  }

  /* The server state could not be read or was not recognized: nothing is written to the server on this launch
     (continue, start over, check and submit included), and no new attempt id is created. */
  if (!suspendReadOk) {
    lms.serverWriteBlocked = true;
    showSessionStatus(LMS_MESSAGES.readFailed);
  } else if (unrecognized) {
    lms.serverWriteBlocked = true;
    showSessionStatus(LMS_MESSAGES.unrecognized);
  } else if (!lms.serverWriteBlocked && (status === 'not attempted' || status === 'browsed') &&
    pipwerks.SCORM.set('cmi.core.lesson_status', 'incomplete'))
    pipwerks.SCORM.save();

  /* The server holds a state of this attempt. */
  if (server) {
    lms.attemptId = server.a;
    lms.serverSeq = server.s;
    lms.attemptConfirmed = true;
    if (draft && draft.a === server.a && !draft.confirmed) {
      draft.confirmed = true;
      writeAssessmentDraft(draft);
    }
    /* The local copy is used when it belongs to this attempt and is based on the current server state or a
       later one (a save Moodle reported but that did not arrive). A copy based on an older server state is
       older than the server. */
    let best = server;
    if (draft && draft.a === server.a && draft.s >= server.s) best = draft;
    else if (draft && draft.a === '' && stateHasAnswers(draft)) showSessionStatus(LMS_MESSAGES.unboundCopy);
    if (stateHasAnswers(best)) openResumeDialog(best);
    else continueEmptyState(best);
    return;
  }

  /* Blocked and nothing readable on the server: only the local copy can be restored. Its attempt id is kept
     ('' when unknown) and no new one is created, so the copy is not mistaken for another attempt later. */
  if (lms.serverWriteBlocked) {
    lms.attemptId = draft ? draft.a : '';
    lms.serverSeq = draft ? draft.s : 0;
    lms.attemptConfirmed = !!draft && draft.confirmed;
    if (draft && stateHasAnswers(draft)) openResumeDialog(draft);
    else if (draft) continueEmptyState(draft);
    else lms.draftEnabled = true;
    return;
  }

  /* The server was read and is empty. The local copy is deleted (a new Moodle attempt starts clean) only when the
     server holds nothing of this attempt and either Moodle marks the entry as new (ab-initio, with a confirmed copy)
     or the copy is of a submission the server reported; otherwise it may be this same attempt with nothing saved yet. */
  const entry = lmsGet('cmi.core.entry'),
    count = lmsGet('cmi.interactions._count');
  const serverEmpty = lms.mode === 'normal' && suspendReadOk && suspendText === '' && count === '0';
  /* A copy of a submission the server reported as saved, with nothing on the server now: the learner already
     submitted and started a new attempt in Moodle, so the form opens empty, without the resume dialog. */
  const isNewAttempt =
    !!draft && serverEmpty && ((entry === 'ab-initio' && draft.confirmed) || draft.rep === true);
  if (isNewAttempt) {
    removeAssessmentDraft();
    draft = null;
  }
  if (draft) {
    /* A copy made while the attempt was unknown gets an id now: the server is empty, so this is its attempt. */
    lms.attemptId = draft.a || newAttemptId();
    lms.attemptConfirmed = draft.confirmed;
    lms.serverSeq = 0;
    if (stateHasAnswers(draft)) {
      openResumeDialog(draft);
      return;
    }
    continueEmptyState(draft);
    saveLmsState(currentAssessmentState());
    return;
  }
  startNewAttempt();
}
/* ========== Moodle - end of the session ========== */
/* Elapsed time as CMITimespan HHHH:MM:SS. */
function formatSessionTime(milliseconds) {
  const total = Math.max(0, Math.floor(milliseconds / 1000)),
    hours = Math.min(9999, Math.floor(total / 3600));
  return `${String(hours).padStart(4, '0')}:${String(Math.floor((total % 3600) / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
/* Runs once (pagehide, with beforeunload as a backup). Normal launch: session_time, then quit. Review: quit only.
   Browse: lesson_status browsed when not attempted at launch, then quit (the wrapper itself writes cmi.core.exit
   and commits inside quit). Writing blocked (unknown mode, or suspend_data not read / not recognized): no call at
   all, since quit itself writes. Outside Moodle or after a
   failed connection: nothing to end. cmi.core.exit is left to the wrapper (suspend unless passed or completed,
   otherwise logout). After this, no call reaches the LMS. */
let lmsSessionEnded = false;
function endLmsSession() {
  if (lmsSessionEnded) return;
  lmsSessionEnded = true;
  if (!lms.connected || lms.serverWriteBlocked) return;
  lms.terminated = true;
  if (lms.mode === 'normal' && !pipwerks.SCORM.set('cmi.core.session_time', formatSessionTime(Date.now() - lms.launchTime)))
    console.warn('Yomale: cmi.core.session_time was not saved, LMS error', pipwerks.SCORM.debug.getCode());
  /* Preview of an attempt not started yet: marked as browsed, since on LMSFinish Moodle turns not attempted into
     completed, and a preview alone would show the attempt as completed. */
  if (lms.mode === 'browse' && lms.statusAtLaunch === 'not attempted' && !pipwerks.SCORM.set('cmi.core.lesson_status', 'browsed'))
    console.warn('Yomale: cmi.core.lesson_status browsed was not saved, LMS error', pipwerks.SCORM.debug.getCode());
  if (!pipwerks.SCORM.quit()) console.warn('Yomale: LMSFinish failed, LMS error', pipwerks.SCORM.debug.getCode());
}
window.addEventListener('pagehide', endLmsSession);
window.addEventListener('beforeunload', endLmsSession);
/* ========== Initialization ========== */
/* Render every interactive section once on load, in page order. */
renderPeople();
renderPrinciples();
renderMaya();
renderStations();
renderQuiz();
renderAssessmentForm();
updateOpenAnswerCounter();
startLmsSession();
renderLmsHeader();

/* ========== Active section in the navigation bar ========== */
const navigationLinks = [...document.querySelectorAll('.navbar .nav-link')];
const navigationSections = navigationLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);
function setActiveNavigation(section) {
  navigationLinks.forEach(link => {
    const isActive = link.getAttribute('href') === `#${section.id}`;
    if (isActive) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'location');
    } else {
      link.classList.remove('is-active');
      link.removeAttribute('aria-current');
    }
  });
}
let navigationUpdatePending = false;
let pendingNavigationSection = null;
let navigationScrollEndTimer;
/* Highlights the nav link of the section under the fixed navigation bar (8px below it). After a nav click, that section stays highlighted until it is within 16px of that point or scrolling ends. At the bottom of the page the last section is highlighted. */
function updateActiveNavigation() {
  navigationUpdatePending = false;
  const headerBottom = document.querySelector('.site-header-bar').getBoundingClientRect().bottom;
  const marker = window.scrollY + headerBottom + 8;
  if (pendingNavigationSection) {
    const targetTop = pendingNavigationSection.getBoundingClientRect().top + window.scrollY;
    if (Math.abs(targetTop - marker) < 16) {
      pendingNavigationSection = null;
    } else {
      setActiveNavigation(pendingNavigationSection);
      return;
    }
  }
  let current = navigationSections.find(section => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    return top <= marker && top + section.offsetHeight > marker;
  });
  if (!current && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2)
    current = navigationSections[navigationSections.length - 1];
  if (current) setActiveNavigation(current);
  else
    navigationLinks.forEach(link => {
      link.classList.remove('is-active');
      link.removeAttribute('aria-current');
    });
}
/* Runs updateActiveNavigation at most once per animation frame. */
function scheduleNavigationUpdate() {
  if (navigationUpdatePending) return;
  navigationUpdatePending = true;
  window.requestAnimationFrame(updateActiveNavigation);
}
window.addEventListener(
  'scroll',
  () => {
    scheduleNavigationUpdate();
    /* While a nav-click target is pending, clear it 300ms after the last scroll event (also works where the scrollend event is not supported). */
    if (pendingNavigationSection) {
      window.clearTimeout(navigationScrollEndTimer);
      navigationScrollEndTimer = window.setTimeout(() => {
        pendingNavigationSection = null;
        scheduleNavigationUpdate();
      }, 300);
    }
  },
  { passive: true }
);
window.addEventListener(
  'scrollend',
  () => {
    if (pendingNavigationSection) {
      pendingNavigationSection = null;
      scheduleNavigationUpdate();
    }
  },
  { passive: true }
);
window.addEventListener('resize', scheduleNavigationUpdate, { passive: true });
window.addEventListener('hashchange', scheduleNavigationUpdate);
window.addEventListener('load', scheduleNavigationUpdate, { once: true });
navigationLinks.forEach(link =>
  link.addEventListener('click', event => {
    const href = link.getAttribute('href'),
      target = document.querySelector(href);
    pendingNavigationSection = target;
    setActiveNavigation(target);
    const menu = document.querySelector('#mainNav');
    /* If the collapsed mobile menu is open, close it first and scroll only after it has finished closing (hidden.bs.collapse), so the section is not offset by the menu height. */
    if (target && menu.classList.contains('show') && window.bootstrap?.Collapse) {
      event.preventDefault();
      menu.addEventListener(
        'hidden.bs.collapse',
        () => {
          history.pushState(null, '', href);
          target.scrollIntoView();
          scheduleNavigationUpdate();
        },
        { once: true }
      );
      window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
    scheduleNavigationUpdate();
  })
);
scheduleNavigationUpdate();
/* ========== Fixed navigation bar height ========== */
/* Keeps --header-bar-height (space above the hero and anchor scroll offset) equal to the bar's real height, e.g. after a text-size change.
   While the mobile menu is open or animating the value is left as is, so the open menu overlays the page instead of pushing it down.
   This applies only while the hamburger button is shown: on desktop the menu is an inline row, even if Bootstrap still marks it as open. */
const headerBar = document.querySelector('.site-header-bar'),
  headerMenu = document.querySelector('#mainNav'),
  headerToggler = headerBar.querySelector('.navbar-toggler');
function syncHeaderBarHeight() {
  if (
    getComputedStyle(headerToggler).display !== 'none' &&
    (headerMenu.classList.contains('show') || headerMenu.classList.contains('collapsing'))
  )
    return;
  document.documentElement.style.setProperty(
    '--header-bar-height',
    `${headerBar.getBoundingClientRect().height}px`
  );
}
new ResizeObserver(syncHeaderBarHeight).observe(headerBar);
headerMenu.addEventListener('hidden.bs.collapse', syncHeaderBarHeight);
/* On every resize, stop any running route animation and recompute the route (see resetRouteForViewportChange). */
window.addEventListener('resize', resetRouteForViewportChange, { passive: true });
