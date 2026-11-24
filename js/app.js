/* ========== Content data ========== */
/* Texts and image paths for the people cards, Ori, Maya, Noam and the practice quiz. */
const people = [
  {
    name: 'אורי',
    image: 'images/ori-image-card.webp',
    quote: '„אני נעזר בהוראות קצרות. כשמסבירים לי הרבה דברים בבת אחת, קשה לי לזכור מה לעשות קודם.”',
    need: 'צורך בהוראות קצרות, ברורות ומדורגות.'
  },
  {
    name: 'מאיה',
    image: 'images/maya-image-card.webp',
    quote: '„רעש מקשה עליי להתרכז. כשיש הרבה קולות מסביב, קשה לי להתמקד בפעילות.”',
    need: 'רגישות לרעש וצורך בסביבת פעילות מותאמת.'
  },
  {
    name: 'נועם',
    image: 'images/noam-image-card.webp',
    quote: '„אני רוצה להצטרף בהדרגה. נעים לי קודם לראות מה עושים, ואז לבחור איך להשתתף.”',
    need: 'צורך בזמן הסתגלות ובאפשרויות השתתפות הדרגתיות.'
  }
];
const principles = [
  {
    title: 'מחלקים לשלבים',
    text: 'במקום לתת את כל ההוראות בבת אחת, מחלקים את הפעילות לפעולות קטנות וברורות. כך קל להתמקד בכל פעם במשימה אחת.',
    example: 'בוחרים כרטיסייה. מחפשים לה מקום בתמונה. מניחים אותה במקום המתאים. בודקים מה עוד חסר.'
  },
  {
    title: 'משתמשים בשפה פשוטה',
    text: 'משתמשים במשפטים קצרים, ברורים וממוקדים, ואומרים בדיוק מה מצופה מהמשתתף.',
    example: 'במקום הסבר ארוך: „מצאו כרטיסייה שמתאימה לתמונה”.'
  },
  {
    title: 'ממחישים את ההוראות',
    text: 'נעזרים בתמונות, בכרטיסיות, בסימנים חזותיים או בהדגמה קצרה כדי להראות מה צריך לעשות.',
    example: 'המדריך מדגים כיצד לבחור כרטיסייה ולהניח אותה במקום המתאים.'
  },
  {
    title: 'מתקדמים בקצב המשתתף',
    text: 'נותנים זמן להבין ולבצע כל פעולה. בודקים אם המשתתף מוכן להמשיך ומציעים עזרה במידת הצורך.',
    example: 'אחרי שאורי בחר כרטיסייה, המדריך ממתין עד שימצא לה מקום ורק אז נותן את ההנחיה הבאה.'
  }
];
const maya = [
  {
    title: 'בוחרים סביבה שקטה',
    text: 'כדאי לבחור מקום שבו יש כמה שפחות רעשי רקע והפרעות, כדי לאפשר למאיה להתרכז בפעילות.',
    examples:
      'להתרחק מהכניסה לחדר או ממסדרון שבו עוברים אנשים, להימנע מקיום הפעילות ליד קבוצה אחרת שמדברת בקול רם, ולבחור פינה שקטה יותר בחדר.'
  },
  {
    title: 'מצמצמים גירויים מיותרים',
    text: 'כדאי להפחית רעשים והסחות דעת שאינם נחוצים לפעילות, כדי לצמצם הפרעות שעלולות להקשות על הריכוז.',
    examples:
      'לסגור חלון שפונה לחצר רועשת או לרחוב, לכבות טלוויזיה או מוזיקה ברקע, להימנע מתאורה צבעונית או מהבהבת, ולהרחיק צעצועים וחפצים צבעוניים שאינם קשורים לפעילות.'
  },
  {
    title: 'מארגנים את סביבת הפעילות',
    text: 'כדאי לסדר את הכרטיסיות והחומרים בצורה ברורה, נגישה ונוחה לשימוש, כך שמאיה תוכל לראות אותם ולבחור מהם בקלות.',
    examples:
      'להציג בכל פעם רק חלק מהכרטיסיות במקום להניח את כולן על השולחן, למיין אותן לפי צבע או צורה, להניח את החומרים בהישג ידה של מאיה ולהסיר חפצים שאינם קשורים למשימה.'
  },
  {
    title: 'מתאימים את סידור הישיבה',
    text: 'חשוב לבחור מקום ישיבה שמאפשר למאיה לראות היטב את התמונה ולהגיע בנוחות לחומרים, ללא הפרעות.',
    examples:
      'להושיב את מאיה במקום שממנו ניתן לראות את התמונה ואת הכרטיסיות בבירור, לוודא שאף משתתף או חפץ אינו מסתיר לה את שדה הראייה, ולאפשר לה לבחור בין מקומות ישיבה שונים בהתאם למה שנוח לה.'
  }
];
const stations = [
  [
    'מתבוננים לפני שמצטרפים',
    'מאפשרים לנועם לצפות בפעילות, להבין כיצד היא מתנהלת ולהכיר את המשימה לפני שהוא מצטרף.'
  ],
  [
    'מציעים מגוון תפקידים',
    'מציעים לנועם מגוון תפקידים, החל מהשתתפות פשוטה ועד לפעילות מעשית, כדי שיוכל לבחור כיצד להתחיל.'
  ],
  ['בוחרים דרך השתתפות', 'נועם יכול לבחור כיצד להשתתף בפעילות.'],
  [
    'מתקדמים בקצב האישי',
    'מאפשרים לנועם להצטרף בזמן ובדרך שנוחים לו. חשוב לכבד את הבחירה שלו, לתת לו את הזמן הדרוש ולהימנע מהפעלת לחץ להשתתף.'
  ]
];
const participation = [
  ['להתבונן', 'לצפות בקבוצה מרכיבה את התמונה.'],
  ['למיין', 'לסדר את הכרטיסיות.'],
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
    q: 'מה כדאי למדריך לעשות?',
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
    situation: 'במהלך הפעילות מאיה אומרת למדריך: „יש כאן הרבה רעש וקשה לי להתרכז.”',
    q: 'מה כדאי למדריך לעשות?',
    opts: [
      'להציע למאיה לעבור למקום שקט יותר.',
      'להפעיל מוזיקה ברקע כדי לשפר את האווירה.',
      'לבקש ממאיה להתרכז ולהמשיך לשבת באותו מקום.'
    ],
    correct: 0,
    yes: 'נכון! מעבר למקום שקט יותר עשוי להפחית רעשי רקע ולאפשר למאיה להתרכז.',
    no: 'כדאי להתייחס למה שמאיה מספרת ולבדוק איזו התאמה בסביבה יכולה להפחית את הרעש.'
  },
  {
    situation:
      'הפעילות כבר התחילה. נועם מגיע, מתבונן בקבוצה ואומר שהוא רוצה להצטרף, אבל עדיין מעדיף לראות קודם כיצד הפעילות מתנהלת.',
    q: 'מה כדאי למדריך לעשות?',
    opts: [
      'להציע לנועם להתבונן ובהמשך לבחור אם למיין, לבחור או להניח כרטיסייה.',
      'לתת לנועם מיד תפקיד קבוע, בלי לשאול אותו מה הוא מעדיף.',
      'לבקש מנועם להמתין לפעילות הבאה.'
    ],
    correct: 0,
    yes: 'מעולה! אפשר לאפשר לנועם להתבונן ולהצטרף בהדרגה. הצעת כמה אפשרויות תאפשר לו לבחור את הדרך שבה נוח לו להשתתף.',
    no: 'זכרו שנועם מעוניין להשתתף, אך זקוק לזמן. כדאי להציע אפשרויות שונות ולתת לו לבחור.'
  }
];
/* ========== Shared state ========== */
/* Progress of the practice quiz and of Noam's route, kept in memory only (reset on page reload). */
let quizIndex = 0;
const quizAnswers = [null, null, null];
let openedStation = 0;
let activeStation = 0;
let selectedParticipation = null;
let routeAnimating = false;
let routeTween = null;

/* ========== Meet the group - flip cards ========== */
function renderPeople() {
  document.querySelector('#peopleCards').innerHTML = people
    .map(
      (p, i) =>
        `<div class="col-md-4"><article class="person-card person-card-${i}"><div class="flip-card"><div class="flip-card-inner"><div class="flip-face person-front" id="personFront-${i}" aria-hidden="false"><div class="person-image-wrap" aria-hidden="true"><img class="person-image" src="${p.image}" alt="" loading="lazy"></div><h3>${p.name}</h3></div><div class="flip-face person-back" id="personDetail-${i}" aria-hidden="true" inert><h3>${p.name}</h3><blockquote class="person-quote">${p.quote}</blockquote><p class="person-detail"><strong>המאפיין המרכזי:</strong><br>${p.need}</p></div></div><button class="person-flip-button" type="button" aria-label="היפוך הכרטיס של ${p.name} כדי להכיר את המשתתף" aria-expanded="false" aria-controls="personDetail-${i}"></button></div></article></div>`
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
  wrap.innerHTML = `<svg class="ori-puzzle-svg" viewBox="0 0 440 440" aria-hidden="true" focusable="false">${pieces.map(({ i, x, y, d }) => `<g transform="translate(${x} ${y})"><g class="ori-piece piece-${i + 1}" data-piece="${i}"><path class="piece-shape" d="${d}"/><text class="piece-label" x="95" y="88" direction="rtl"><tspan x="95">${i + 1}. ${['מחלקים', 'משתמשים בשפה', 'ממחישים את', 'מתקדמים בקצב'][i]}</tspan><tspan x="95" dy="1.35em">${['לשלבים', 'פשוטה', 'ההוראות', 'המשתתף'][i]}</tspan></text></g></g>`).join('')}</svg>${principles.map((p, i) => `<button class="puzzle-hit-area puzzle-hit-${i + 1}" type="button" aria-label="חלק ${i + 1}: ${p.title}" aria-pressed="${i === 0}" data-principle="${i}"></button>`).join('')}`;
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
    button.addEventListener('click', () => {
      const item = maya[Number(button.dataset.hotspot)];
      document
        .querySelectorAll('[data-hotspot]')
        .forEach(hotspot => hotspot.setAttribute('aria-pressed', String(hotspot === button)));
      content.innerHTML = `<h4 id="mayaDialogTitle">${item.title}</h4><p>${item.text}</p><div class="maya-example"><strong>דוגמאות מעשיות</strong><p>${item.examples}</p></div>`;
      /* showModal() opens a native modal dialog. Escape-to-close, an inert background and returning focus to the hotspot are built-in browser behaviour, not code in this file. */
      if (!dialog.open) dialog.showModal();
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
/* Instantly draws every route version: segments before stationIndex fully, the rest empty. Uses stroke-dash styles when GSAP or DrawSVGPlugin is not loaded. */
function setRouteProgress(stationIndex) {
  document.querySelectorAll('.station-route').forEach(svg =>
    routeSegments(svg).forEach((path, i) => {
      const complete = i < stationIndex;
      if (window.gsap && window.DrawSVGPlugin)
        gsap.set(path, { drawSVG: complete ? '0% 100%' : '0% 0%' });
      else {
        const length = path.getTotalLength();
        path.style.strokeDasharray = `${length} ${length}`;
        path.style.strokeDashoffset = complete ? '0' : `${length}`;
      }
    })
  );
}
/* Animates the next segment of the visible route with GSAP DrawSVGPlugin (1.2s, power2.inOut), then calls onComplete. With reduced motion, or without GSAP, DrawSVGPlugin or the segment, the route is drawn instantly instead. While routeAnimating is true, station clicks and the Next button are ignored. */
function advanceRoute(nextStation, onComplete) {
  const svg = [...document.querySelectorAll('.station-route')].find(
    item => item.getClientRects().length
  );
  const path = svg && routeSegments(svg)[nextStation - 1];
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !window.gsap ||
    !window.DrawSVGPlugin ||
    !path
  ) {
    setRouteProgress(nextStation);
    onComplete();
    return;
  }
  routeAnimating = true;
  routeTween = gsap.to(path, {
    duration: 1.2,
    ease: 'power2.inOut',
    drawSVG: '0% 100%',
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
      return `<li class="station-node ${locked ? 'station-node-locked' : completed ? 'station-node-complete' : 'station-node-open'}"><button type="button" class="station-button" data-station="${i}" aria-label="תחנה ${i + 1}: ${title}, ${state}" ${locked ? 'disabled' : ''} ${i === activeStation ? 'aria-current="step"' : ''}><span class="station-marker" aria-hidden="true">${i + 1}</span></button><span class="station-title">${title}</span></li>`;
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
  let extra = '';
  if (activeStation === 2)
    extra = `<div class="station-subchoices" role="group" aria-label="בחירת דרך השתתפות">${participation.map(([name], i) => `<button class="subchoice" type="button" data-participation="${i}" aria-pressed="${viewIndex === i}">${name}</button>`).join('')}</div><div id="participationInfo" class="station-choice-copy" aria-live="polite">${participation[viewIndex][1]}</div>`;
  const next =
    activeStation < 3
      ? `<button class="btn btn-primary" id="nextStation" ${activeStation === 2 && selectedParticipation === null ? 'disabled' : ''}>המשך לתחנה הבאה</button>`
      : `<div class="feedback success">כל הכבוד! התאמות קטנות יכולות לעזור לכל אחד להשתתף בדרך שנוחה לו.</div>`;
  document.querySelector('#stationContent').innerHTML =
    `<div class="station-content-layout"><div class="station-content-copy"><h4>${title}</h4><p>${text}</p>${extra}</div><img class="station-content-image" src="${imageSrc}" alt="${imageAlt}" width="1060" height="597" loading="lazy">${next ? `<div class="station-content-actions">${next}</div>` : ''}</div>`;
  document.querySelectorAll('[data-participation]').forEach(b =>
    b.addEventListener('click', () => {
      selectedParticipation = Number(b.dataset.participation);
      const [name, desc] = participation[selectedParticipation];
      document
        .querySelectorAll('[data-participation]')
        .forEach(choice => choice.setAttribute('aria-pressed', String(choice === b)));
      document.querySelector('#participationInfo').textContent = desc;
      const image = document.querySelector('.station-content-image');
      image.src = participationImages[selectedParticipation];
      image.alt = name;
      const nextButton = document.querySelector('#nextStation');
      if (nextButton) nextButton.disabled = false;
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
function renderQuiz() {
  const q = quizQuestions[quizIndex];
  const answered = quizAnswers[quizIndex] !== null;
  const progressDots = quizQuestions
    .map((_, i) => {
      const complete = quizAnswers[i] !== null;
      const label = complete ? `מעבר לשאלה ${i + 1}, הושלמה` : `שאלה ${i + 1}, נעולה`;
      return `<button type="button" class="quiz-dot ${i === quizIndex ? 'current' : ''} ${complete ? 'complete' : ''}" data-quiz-question="${i}" aria-label="${label}" ${complete ? '' : 'disabled'} ${i === quizIndex ? 'aria-current="step"' : ''}></button>`;
    })
    .join('');

  document.querySelector('#quiz').innerHTML =
    `<div class="quiz-progress"><strong>שאלה ${quizIndex + 1} מתוך 3</strong><div class="quiz-track" role="group" aria-label="מעבר בין שאלות">${progressDots}</div></div><p>${q.situation}</p><h3>${q.q}</h3><div class="option-stack ${answered ? 'quiz-answered' : ''}" role="radiogroup" aria-label="אפשרויות תשובה">${q.opts.map((option, i) => `<label class="quiz-option ${quizAnswers[quizIndex] === i ? 'quiz-selected' : ''}"><input type="radio" name="quizAnswer" value="${i}" ${answered ? 'disabled' : ''} ${quizAnswers[quizIndex] === i ? 'checked' : ''}><span>${option}</span></label>`).join('')}</div><div class="feedback ${answered ? (quizAnswers[quizIndex] === q.correct ? 'success' : 'try') : ''}" id="quizFeedback" aria-live="polite">${answered ? (quizAnswers[quizIndex] === q.correct ? q.yes : q.no) : ''}</div><div class="quiz-controls"><button type="button" class="btn btn-outline-primary" id="quizPrev" ${quizIndex === 0 ? 'disabled' : ''}>שאלה קודמת</button>${quizIndex < 2 ? `<button type="button" class="btn btn-primary" id="quizNext" ${!answered ? 'disabled' : ''}>שאלה הבאה</button>` : `<button type="button" class="btn btn-primary" id="quizFinish" ${!answered ? 'disabled' : ''}>סיום התרגול</button>`}</div>`;

  document.querySelectorAll('[data-quiz-question]').forEach(button =>
    button.addEventListener('click', () => {
      const targetQuestion = Number(button.dataset.quizQuestion);
      if (quizAnswers[targetQuestion] === null) return;
      quizIndex = targetQuestion;
      renderQuiz();
    })
  );
  document.querySelectorAll('[name=quizAnswer]').forEach(input =>
    input.addEventListener('change', () => {
      quizAnswers[quizIndex] = Number(input.value);
      renderQuiz();
    })
  );
  document.querySelector('#quizPrev').addEventListener('click', () => {
    quizIndex--;
    renderQuiz();
  });
  document.querySelector('#quizNext')?.addEventListener('click', () => {
    if (quizAnswers[quizIndex] !== null) {
      quizIndex++;
      renderQuiz();
    }
  });
  document.querySelector('#quizFinish')?.addEventListener('click', () => {
    document.querySelector('#quiz').innerHTML =
      '<div class="feedback success"><h3>סיימתם את התרגול!</h3><p>התאמה טובה מתחילה בזיהוי הצורך ובהקשבה למשתתף.</p></div>';
  });
}
/* ========== Assessment - questions and state ========== */
const assessmentItems = [
  {
    type: 'radio',
    title: '1. מהו החסם המרכזי שמקשה על איתי להשתתף בפעילות?',
    options: [
      'איתי אינו מעוניין להשתתף בפעילות קבוצתית.',
      'ריבוי הכרטיסיות שמונחות לפניו מקשה עליו למצוא ולבחור את הכרטיסייה המתאימה.',
      'איתי אינו מכיר את שאר המשתתפים בקבוצה.',
      'איתי אינו מבין מהי מטרת הפעילות.'
    ]
  },
  {
    type: 'checkbox',
    title: '2. אילו מהפעולות הבאות יכולות לעזור לאיתי להשתתף בפעילות?',
    options: [
      'להציג לאיתי מספר קטן יותר של כרטיסיות בכל פעם.',
      'להניח את כל הכרטיסיות על השולחן ולבקש ממנו לבחור במהירות.',
      'למיין את הכרטיסיות לקבוצות לפי צבע או צורה, כדי להקל על החיפוש.',
      'להמשיך בפעילות כרגיל ולתת לאיתי להסתדר בעצמו.'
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
/* ========== Assessment - form rendering and ordering question ========== */
function renderAssessmentForm() {
  const root = document.querySelector('#assessmentQuestions');
  root.innerHTML = assessmentItems
    .map((q, i) => {
      /* Classification question: every statement is its own group of radio buttons, one per category. */
      if (q.type === 'classify')
        return `<fieldset class="assessment-question" id="assessmentQuestion${i}" tabindex="-1"><legend>${q.title}</legend><p>${q.intro}</p>${q.statements.map((statement, s) => `<fieldset class="assessment-classify-item"><legend>${statement.text}</legend><div class="assessment-options assessment-classify-options">${q.categories.map((category, c) => `<label class="assessment-option"><input type="radio" name="assessmentAnswer${i}-${s}" value="${c}"><span>${category}</span></label>`).join('')}</div></fieldset>`).join('')}<p class="field-error" id="assessmentError${i}" aria-live="polite"></p></fieldset>`;
      if (q.type !== 'order')
        return `<fieldset class="assessment-question" id="assessmentQuestion${i}" tabindex="-1"><legend>${q.title}</legend><div class="assessment-options">${q.options.map((option, n) => `<label class="assessment-option"><input type="${q.type === 'radio' ? 'radio' : 'checkbox'}" name="assessmentAnswer${i}" value="${n}"><span>${option}</span></label>`).join('')}</div><p class="field-error" id="assessmentError${i}" aria-live="polite"></p></fieldset>`;
      return `<fieldset class="assessment-question" id="assessmentQuestion${i}" tabindex="-1"><legend>${q.title}</legend><p>גררו את הפעולות וסדרו אותן לפי הרצף הנכון, מהפעולה הראשונה לאחרונה. אפשר גם לשבץ ולסדר באמצעות הכפתורים.</p><div class="assessment-sort-board"><div class="assessment-sort-bank" id="assessmentSortBank" aria-label="פעולות לסידור"></div><ol class="assessment-sort-list" id="assessmentSortSlots" aria-label="מקומות למיקום הפעולות לפי סדר ביצוע"></ol></div><p class="field-error" id="assessmentError${i}" aria-live="polite"></p></fieldset>`;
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
    },
    { passive: false }
  );
  document.addEventListener('pointerup', event => {
    if (!assessmentPointerDrag || event.pointerId !== assessmentPointerDrag.pointerId) return;
    const drag = assessmentPointerDrag,
      target = document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest('.assessment-sort-slot');
    assessmentPointerDrag = null;
    drag.preview.remove();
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
    assessmentPointerDrag.preview.remove();
    assessmentPointerDrag = null;
  });
}
function renderAssessmentOrder() {
  const slots = document.querySelector('#assessmentSortSlots'),
    bank = document.querySelector('#assessmentSortBank');
  if (!slots || !bank) return;
  slots.innerHTML = assessmentOrder
    .map(
      (item, pos) =>
        `<li class="assessment-sort-slot ${item === null ? 'is-empty' : ''}" data-slot="${pos}" draggable="${item !== null}" data-action="${item === null ? '' : item}" aria-label="מקום ${pos + 1}${item === null ? ', עדיין ריק' : ', ' + assessmentItems[2].options[item]}">${item === null ? `<span class="sort-placeholder">גררו לכאן פעולה ${pos + 1}</span><span class="sort-position">${pos + 1}</span>` : `<span class="sort-copy">${assessmentItems[2].options[item]}</span><span class="sort-controls"><button type="button" data-sort-move="-1" aria-label="העברת הפעולה ${assessmentItems[2].options[item]} למעלה" ${pos === 0 ? 'disabled' : ''}>↑</button><button type="button" data-sort-move="1" aria-label="העברת הפעולה ${assessmentItems[2].options[item]} למטה" ${pos === 3 ? 'disabled' : ''}>↓</button><button type="button" data-sort-remove aria-label="החזרת הפעולה ${assessmentItems[2].options[item]} לרשימה">החזרה</button></span><span class="sort-position">${pos + 1}</span>`}</li>`
    )
    .join('');
  const assigned = new Set(assessmentOrder.filter(item => item !== null));
  bank.innerHTML = assessmentPoolOrder
    .map(id =>
      assigned.has(id)
        ? `<div class="assessment-sort-source is-assigned" aria-hidden="true"><span class="sort-source-copy">שובצה במקום ${assessmentOrder.indexOf(id) + 1}</span><span class="drag-handle" aria-hidden="true">⠿</span></div>`
        : `<button type="button" class="assessment-sort-source" draggable="true" data-action="${id}" aria-label="שבצו או גררו את הפעולה: ${assessmentItems[2].options[id]}"><span class="sort-source-copy">${assessmentItems[2].options[id]}</span><span class="drag-handle" aria-hidden="true">⠿</span></button>`
    )
    .join('');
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
        ? 'נכון! זיהיתם שהקושי של איתי נובע מכמות הכרטיסיות שמוצגות בפניו בבת אחת. ריבוי האפשרויות מקשה עליו לאתר את הכרטיסייה המתאימה. חשוב לזהות את החסם בפעילות עצמה ולא להסיק מיד שהמשתתף אינו מעוניין לקחת חלק.'
        : 'לא בדיוק. נסו להתמקד במה שאיתי מתאר ובמה שקורה בזמן שהוא מנסה לבחור כרטיסייה. מה במצב הקיים מקשה עליו למצוא את מה שהוא מחפש?',
    q2 =
      answers2.length === 2 && answers2.includes(0) && answers2.includes(2)
        ? 'מצוין! בחרתם התאמות שמצמצמות את העומס ומקלות על איתי לאתר את הכרטיסייה המתאימה. הצגת מספר קטן יותר של כרטיסיות ומיונן לקבוצות יכולות להפוך את הבחירה לברורה ונוחה יותר.'
        : answers2.some(value => [0, 2].includes(value)) &&
            !answers2.some(value => [1, 3].includes(value))
          ? 'אתם בכיוון הנכון! זיהיתם התאמה אחת שיכולה לסייע לאיתי, אך קיימת אפשרות נוספת שיכולה להקל עליו. חשבו כיצד אפשר גם לצמצם את כמות האפשרויות וגם לארגן אותן בצורה ברורה יותר.'
          : 'לא בדיוק. חשבו מה מקשה על איתי כרגע: ריבוי הכרטיסיות והקושי למצוא את הכרטיסייה המתאימה. כדאי לבחור פעולות שמפחיתות את העומס ומארגנות את החומרים בצורה ברורה, ולא כאלה שמשאירות את המצב כפי שהוא.',
    q3 = correctOrder
      ? 'נכון מאוד! התאמה טובה מתחילה בהתבוננות ובהבנת הקושי, ממשיכה בבירור הצורך וההעדפה של המשתתף, ורק לאחר מכן בבחירת ההתאמה ובבדיקה אם היא אכן עוזרת.'
      : 'לא בדיוק. חשוב לא למהר לשנות את הפעילות לפני שמבינים מה מקשה על המשתתף. קודם מתבוננים ושואלים, לאחר מכן בוחרים התאמה ובודקים אם היא עוזרת.',
    classify = assessmentClassifyResult(),
    q4 =
      classify.correctCount === 5
        ? 'מצוין! הבחנתם בין מה שאיתי עשה ואמר במקרה לבין מה שעוד לא ידוע עליו. לפני שבוחרים התאמה, כדאי לברר את הדברים האלה עם איתי, למשל לשאול אותו או להראות לו את התמונה השלמה.'
        : classify.correctCount >= 3
          ? `אתם בכיוון הנכון. מה שאיתי עשה ואמר ידוע לנו מהמקרה, אבל דברים שהמקרה לא מספר עליהם צריך לברר לפני שמחליטים. כדאי לבדוק שוב: ${classify.wrong.map(statement => statement.text).join(' · ')}`
          : 'לא בדיוק. ידוע לנו רק מה שמתואר במקרה: מה שאיתי עשה ואמר. כל דבר אחר, למשל אם הוא מכיר את התמונה השלמה או אם הוא מעדיף לעבוד בזוג, הוא מידע שחסר וצריך לברר לפני שבוחרים התאמה.';
  return [
    { correct: answer1 === 1, text: q1, answer: assessmentItems[0].options[answer1] },
    {
      correct: answers2.length === 2 && answers2.includes(0) && answers2.includes(2),
      partial:
        answers2.length > 0 &&
        !answers2.some(value => [1, 3].includes(value)) &&
        answers2.some(value => [0, 2].includes(value)),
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
function renderAssessmentResult() {
  const score = assessmentScore(),
    passed = score >= 3,
    feedback = assessmentFeedback(),
    result = document.querySelector('#assessmentResult');
  result.classList.remove('d-none');
  result.innerHTML = `<div class="assessment-submission-success" role="status">הטופס נשלח בהצלחה!</div><h3>סיימתם את ההערכה!</h3><p class="assessment-answer"><strong></strong></p>${feedback.map((item, index) => `<section class="assessment-feedback-item"><h4>שאלה ${index + 1} ${item.correct ? '— תשובה נכונה' : item.partial ? '— תשובה חלקית' : '— תשובה שגויה'}</h4><p class="assessment-answer"><strong>התשובה שלכם:</strong> ${item.answer || 'לא נבחרה תשובה'}</p><p class="feedback ${item.correct ? 'success' : item.partial ? 'partial' : 'try'}" role="status">${item.text}</p></section>`).join('')}<div class="assessment-score"><p>הציון שלכם: <strong>${score} מתוך 4</strong></p><p class="assessment-status ${passed ? 'passed' : 'failed'}">${passed ? 'עבר' : 'לא עבר'}</p><p>${passed ? 'מעולה! הצלחתם ליישם את עקרונות ההתאמה ולקבל החלטות שמקדמות השתתפות של כל חברי הקבוצה.' : 'עדיין לא הגעתם לציון המעבר. מומלץ לחזור על עקרונות ההתאמה ולנסות שוב.'}</p></div><button type="button" class="btn btn-primary" id="retryAssessment">נסו שוב</button>`;
  /* The name is user input: insert it as plain text, never as HTML, to prevent HTML/script injection. */
  result.querySelector('h3 + p > strong').textContent = document
    .querySelector('#instructorName')
    .value.trim();
  document
    .querySelectorAll('#assessmentForm input,#assessmentForm button')
    .forEach(control => (control.disabled = true));
  result.focus();
  document.querySelector('#retryAssessment').addEventListener('click', () => {
    const form = document.querySelector('#assessmentForm');
    form.reset();
    document.querySelectorAll('.field-error').forEach(error => (error.textContent = ''));
    document
      .querySelectorAll('.is-invalid')
      .forEach(element => element.classList.remove('is-invalid'));
    assessmentOrder = [null, null, null, null];
    document
      .querySelectorAll('#assessmentForm input,#assessmentForm button')
      .forEach(control => (control.disabled = false));
    result.classList.add('d-none');
    renderAssessmentForm();
    document.querySelector('#instructorName').focus();
  });
}
/* ========== Assessment - submit and validation ========== */
document.querySelector('#assessmentForm').addEventListener('submit', event => {
  event.preventDefault();
  const nameInput = document.querySelector('#instructorName'),
    name = nameInput.value.trim(),
    errorName = document.querySelector('#nameError'),
    errorForm = document.querySelector('#formError');
  let valid = true;
  document.querySelectorAll('.field-error').forEach(error => (error.textContent = ''));
  document
    .querySelectorAll('.is-invalid')
    .forEach(element => element.classList.remove('is-invalid'));
  /* A valid name has at least two Hebrew or English letters (digits, spaces and hyphens may appear) and at most 100 characters. */
  const nameLetterCount = (name.match(/[A-Za-zא-ת]/g) || []).length;
  if (!name || nameLetterCount < 2 || name.length > 100) {
    errorName.textContent = !nameInput.value
      ? 'יש להזין שם לפני שליחת הטופס.'
      : name.length > 100
        ? 'השם יכול להכיל עד 100 תווים.'
        : 'יש להזין שם תקין: לפחות שתי אותיות בעברית או באנגלית.';
    nameInput.classList.add('is-invalid');
    nameInput.setAttribute('aria-invalid', 'true');
    valid = false;
  } else {
    nameInput.removeAttribute('aria-invalid');
  }
  if (!document.querySelector('[name="assessmentAnswer0"]:checked')) {
    document.querySelector('#assessmentError0').textContent =
      'יש לבחור תשובה אחת לפני שליחת הטופס.';
    document.querySelector('#assessmentQuestion0').classList.add('is-invalid');
    valid = false;
  }
  if (!document.querySelector('[name="assessmentAnswer1"]:checked')) {
    document.querySelector('#assessmentError1').textContent =
      'יש לבחור לפחות תשובה אחת לפני שליחת הטופס.';
    document.querySelector('#assessmentQuestion1').classList.add('is-invalid');
    valid = false;
  }
  if (assessmentOrder.some(item => item === null)) {
    document.querySelector('#assessmentError2').textContent =
      'יש לסדר את כל הפריטים לפני שליחת הטופס.';
    document.querySelector('#assessmentQuestion2').classList.add('is-invalid');
    valid = false;
  }
  if (assessmentClassifyResult().choices.includes(null)) {
    document.querySelector('#assessmentError3').textContent =
      'יש לסמן תשובה לכל המשפטים לפני שליחת הטופס.';
    document.querySelector('#assessmentQuestion3').classList.add('is-invalid');
    valid = false;
  }
  if (!valid) {
    errorForm.textContent = 'לא ניתן לשלוח את הטופס. יש להשלים את השדות המסומנים.';
    /* Move focus to the first invalid field in page order: the field itself (the name input),
       or the first enabled control inside the invalid question; the fieldset is the last fallback. */
    const firstInvalid = document.querySelector('#assessmentForm .is-invalid');
    const focusTarget = firstInvalid?.matches('input, button, select, textarea')
      ? firstInvalid
      : firstInvalid?.querySelector('input:not([disabled]), button:not([disabled])') || firstInvalid;
    focusTarget?.focus();
    return;
  }
  errorForm.textContent = '';
  renderAssessmentResult();
});
/* ========== Initialization ========== */
/* Render every interactive section once on load, in page order. */
renderPeople();
renderPrinciples();
renderMaya();
renderStations();
renderQuiz();
renderAssessmentForm();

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
