// Keep standalone signed numbers/fractions in mathematical reading order.
function optionText(o){return /^[−+\-]?[0-9]+(?:[./][0-9]+)?$/.test(String(o).trim())?'<bdi dir="ltr">'+esc(o)+'</bdi>':esc(o);}
// Nitzotz - v1.0. Original content, offline, no accounts.
const $ = s => document.querySelector(s);
const app = $('#app');
const KIDS_TOPICS = [
    { id: 'סדרות', icon: 'nums', name: 'סדרות', desc: 'מספרים שצומחים בקצב קבוע' },
    { id: 'דפוסים', icon: 'pattern', name: 'דפוסים', desc: 'מה בא אחרי?' },
    { id: 'חשבון', icon: 'abacus', name: 'בעיות בחשבון', desc: 'חידות מספרים מהחיים' },
    { id: 'מילים', icon: 'pencil', name: 'מילים', desc: 'איזו מילה משלימה?' },
    { id: 'הבנת הנקרא', icon: 'book', name: 'הבנת הנקרא', desc: 'קוראים סיפור קצר ועונים' },
];
const OLDER_TOPICS = [
    { id: 'אנלוגיות', icon: 'link', name: 'אנלוגיות', desc: 'מציאת הקשר בין זוגות מילים' },
    { id: 'סדרות', icon: 'chart', name: 'סדרות', desc: 'סדרות חשבוניות ומתקדמות' },
    { id: 'בעיות כמותיות', icon: 'bulb', name: 'בעיות כמותיות', desc: 'אחוזים, יחס ומהירות' },
    { id: 'לוגיקה', icon: 'chess', name: 'לוגיקה', desc: 'מסקנות וחריגים' },
    { id: 'השלמת משפטים', icon: 'pencil', name: 'השלמת משפטים', desc: 'אוצר מילים והיגיון מילולי' },
];
const PLANETS = {
    'סדרות': ['#6a5ae0', '#9d8cff'], 'דפוסים': ['#ff8a5c', '#ffc46b'], 'חשבון': ['#2f9e44', '#8ce99a'], 'הבנת הנקרא': ['#1971c2', '#74c0fc'], 'מילים': ['#e64980', '#faa2c1'],
    'אנלוגיות': ['#3b82f6', '#93c5fd'], 'בעיות כמותיות': ['#0ea5e9', '#7dd3fc'], 'לוגיקה': ['#64748b', '#cbd5e1'], 'השלמת משפטים': ['#f59e0b', '#fcd34d'],
};
const RING_PLANET = 'הבנת הנקרא';
const LESSONS = {
    'חשבון בצורות': { kids: [['abacus', 'בכל שורה יש אותו כלל. מסתכלים על שורה שהכול בה ידוע ומנסים להבין: מחברים? מחסרים? מכפילים?', 'דוגמה: 3, 4, 7. כאן 3 ועוד 4 הם 7, אז הכלל הוא חיבור.'], ['search', 'כשיש צורות, כל צורה שווה מספר. מחפשים שורה שאפשר לפתור, ושמים את המספר בכל מקום שיש אותה צורה.', 'שני עיגולים שווים 4, אז עיגול אחד שווה 2.'], ['pencil', 'בסוף בודקים: האם הכלל עובד בכל השורות?', 'אם הכלל לא מתאים לכל השורות, מחפשים כלל אחר.']], older: [] },
    'קשרים בין מילים': { kids: [['link', 'בשאלות כמו "כבשה : דיר :: פרה : ?" קודם אומרים משפט על הזוג הראשון.', 'כבשה גרה בדיר.'], ['search', 'אחר כך אומרים את אותו משפט עם המילה השלישית, ומחפשים את המילה שמתאימה.', 'פרה גרה ברפת. התשובה: רפת.'], ['pencil', 'הסדר חשוב! בודקים את הכיוון: מי הפרט ומי הקבוצה.', 'כבשה : עדר מתאים ל-דג : להקה, אבל לא ל-להקה : דג.']], older: [] },
    'סדרות': { kids: [['nums', 'בסדרה חשבונית כל מספר גדול (או קטן) מהקודם באותו מספר בדיוק.', 'למשל: 2, 4, 6, 8 - כל פעם מוסיפים 2!'], ['ladder', 'בסדרה כזאת, כדי למצוא את המספר הבא בודקים כמה מוסיפים בין שני מספרים שכנים.', '8 ועוד 2 זה 10 - אז המספר הבא הוא 10!']], older: [['chart', 'בסדרה מתקדמת הכלל יכול להיות כפל, חיבור מצטבר או ריבועים.', 'בודקים את היחס בין איברים שכנים לפני הכל.'], ['search', 'סדרת פיבונאצי: כל איבר הוא סכום שני הקודמים.', '1, 2, 3, 5, 8 - כי 3+5=8.']] },
    'דפוסים': { kids: [['palette', 'דפוס הוא צורות שחוזרות על עצמן בסדר קבוע. קוראים משמאל לימין: מה בא אחרי? נכון - עיגול אדום!', 'SEQ:circle:red,circle:blue,circle:red,circle:blue,?'], ['eyes', 'קודם מוצאים את החלק שחוזר, ואז ממשיכים אותו. אחרי משולש כחול בא תמיד כוכב צהוב.', 'SEQ:triangle:blue,star:gold,triangle:blue,star:gold,?']], older: [] },
    'חשבון': { kids: [['abacus', 'בבעיה מילולית קודם מבינים מה קורה בסיפור.', 'מוסיפים? מורידים? כמה פעמים?'], ['pencil', 'כותבים את התרגיל ואז פותרים.', '"היו 10, נתן 3" זה תרגיל חיסור: 10-3=7.']], older: [] },
    'הבנת הנקרא': { kids: [['book', 'קוראים לאט לאט, ואז מחפשים את התשובה בתוך הכתוב.', 'רוב התשובות מסתתרות ממש בתוך המשפטים!'], ['search', 'אם לא בטוחים, קוראים שוב את המשפט שעליו שואלים.', 'אל תנחשו - תמצאו ראיות בטקסט.']], older: [] },
    'אנלוגיות': { kids: [], older: [['link', 'באנלוגיה מחפשים את אותו קשר בדיוק בין שני הזוגות.', 'חם:קר זה קשר של הפכים.'], ['compass', 'שאלו: מה הקשר? חלק-שלם? הפך? כלי-שימוש? מקום?', 'כשמזהים את סוג הקשר, בודקים איזו תשובה שומרת עליו.']] },
    'בעיות כמותיות': { kids: [], older: [['bars', 'אחוזים: 10% זה פשוט לחלק ב-10.', '20% מתוך 50 זה 50 חלקי 10 כפול 2 = 10.'], ['train', 'מרחק = מהירות × זמן. תמיד.', 'בעיית יחס: מחלקים את הכלל לפי סך החלקים.']] },
    'מילים': { kids: [['pencil', 'בשאלות האלה חסרה מילה במשפט, ואנחנו צריכים למצוא אותה.', 'קוראים את המשפט עם כל תשובה, ובוחרים את זו שהכי הגיונית.'], ['book', 'לפעמים יש במשפט רמז: מילים כמו "אבל" או "לכן" מספרות לנו מה מתאים.', 'אחרי "אבל" תמיד בא משהו מפתיע!']], older: [] },
    'השלמת משפטים': { kids: [], older: [['pencil', 'קוראים את המשפט פעמיים: פעם אחת להבנה, ופעם עם כל אפשרות.', 'מילות קישור (אף על פי, משום ש, אלא גם) קובעות את ההיגיון של המשפט.'], ['compass', 'בודקים את ההיגיון: סיבה? ניגוד? תוצאה?', 'רק תשובה אחת משאירה את המשפט הגיוני ותקני דקדוקית.']] },
    'לוגיקה': { kids: [], older: [['chess', 'ב"מה החריג" מחפשים תכונה שמתאימה לשלושה ולא לרביעי.', 'קטגוריה, חלוקה בלי שארית, ריבוע שלם...'], ['check', 'במסקנות: רק מה שנובע בהכרח.', 'אל תוסיפו ידע מהעולם - רק מה שנאמר.']] },
};
const ICONS = {
    rocket: '<svg viewBox="0 0 64 64"><path d="M32 4c8 6 12 16 12 26l-12 8-12-8C20 20 24 10 32 4Z" fill="#6a5ae0"/><circle cx="32" cy="22" r="5" fill="#fff"/><path d="M20 34l-8 10 10-3M44 34l8 10-10-3" stroke="#6a5ae0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M28 42h8l-4 12z" fill="#f5a623"/></svg>',
    balloon: '<svg viewBox="0 0 64 64"><ellipse cx="32" cy="24" rx="18" ry="20" fill="#ff8a5c"/><path d="M32 44l-3 5h6z" fill="#e06436"/><path d="M32 49c0 6-4 7-4 11" stroke="#8a93a6" stroke-width="2" fill="none"/></svg>',
    gradcap: '<svg viewBox="0 0 64 64"><polygon points="32,12 58,24 32,36 6,24" fill="#3b82f6"/><path d="M18 30v10c0 5 28 5 28 0V30" fill="#2563eb"/><path d="M50 28v12" stroke="#3b82f6" stroke-width="3"/><circle cx="50" cy="44" r="3" fill="#f5b301"/></svg>',
    nums: '<svg viewBox="0 0 64 64"><rect x="6" y="34" width="14" height="24" rx="3" fill="#2f9e44"/><rect x="25" y="22" width="14" height="36" rx="3" fill="#f5b301"/><rect x="44" y="10" width="14" height="48" rx="3" fill="#e03131"/></svg>',
    pattern: '<svg viewBox="0 0 64 64"><circle cx="12" cy="32" r="8" fill="#e03131"/><rect x="26" y="24" width="16" height="16" rx="3" fill="#1971c2"/><polygon points="54,24 62,40 46,40" fill="#f5b301"/></svg>',
    abacus: '<svg viewBox="0 0 64 64"><rect x="6" y="8" width="52" height="48" rx="6" fill="none" stroke="#9c36b5" stroke-width="4"/><path d="M6 24h52M6 40h52" stroke="#9c36b5" stroke-width="3"/><circle cx="20" cy="24" r="5" fill="#9c36b5"/><circle cx="34" cy="24" r="5" fill="#9c36b5"/><circle cx="26" cy="40" r="5" fill="#e64980"/><circle cx="44" cy="40" r="5" fill="#e64980"/></svg>',
    book: '<svg viewBox="0 0 64 64"><path d="M32 14c-6-4-16-4-24-2v40c8-2 18-2 24 2 6-4 16-4 24-2V12c-8-2-18-2-24 2Z" fill="#0ca678"/><path d="M32 14v40" stroke="#fff" stroke-width="2"/></svg>',
    link: '<svg viewBox="0 0 64 64"><rect x="6" y="24" width="28" height="16" rx="8" fill="none" stroke="#1971c2" stroke-width="5"/><rect x="30" y="24" width="28" height="16" rx="8" fill="none" stroke="#f5b301" stroke-width="5"/></svg>',
    chart: '<svg viewBox="0 0 64 64"><path d="M10 8v46h46" stroke="#1971c2" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M16 44l12-14 10 8 14-20" stroke="#e03131" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bulb: '<svg viewBox="0 0 64 64"><circle cx="32" cy="24" r="16" fill="#f5b301"/><path d="M26 40h12v8a6 6 0 0 1-12 0z" fill="#8a93a6"/><path d="M32 2v6M10 24H4M60 24h-6M14 8l4 4M50 8l-4 4" stroke="#f5b301" stroke-width="3" stroke-linecap="round"/></svg>',
    chess: '<svg viewBox="0 0 64 64"><circle cx="32" cy="12" r="7" fill="#343a40"/><path d="M26 20h12l4 24H22z" fill="#343a40"/><rect x="18" y="44" width="28" height="8" rx="3" fill="#343a40"/><rect x="14" y="52" width="36" height="6" rx="3" fill="#343a40"/></svg>',
    ladder: '<svg viewBox="0 0 64 64"><path d="M18 6v52M46 6v52" stroke="#b08900" stroke-width="5" stroke-linecap="round"/><path d="M18 18h28M18 32h28M18 46h28" stroke="#b08900" stroke-width="4"/></svg>',
    search: '<svg viewBox="0 0 64 64"><circle cx="26" cy="26" r="16" fill="none" stroke="#1971c2" stroke-width="5"/><path d="M38 38l16 16" stroke="#1971c2" stroke-width="6" stroke-linecap="round"/></svg>',
    palette: '<svg viewBox="0 0 64 64"><path d="M32 6a26 26 0 1 0 0 52c4 0 5-3 3-6s-1-6 4-6h5a16 16 0 0 0 14-16C58 16 46 6 32 6Z" fill="#e64980"/><circle cx="20" cy="22" r="4" fill="#fff"/><circle cx="32" cy="16" r="4" fill="#ffd54f"/><circle cx="44" cy="22" r="4" fill="#4dabf7"/></svg>',
    eyes: '<svg viewBox="0 0 64 64"><ellipse cx="32" cy="32" rx="26" ry="16" fill="none" stroke="#0ca678" stroke-width="4"/><circle cx="32" cy="32" r="8" fill="#0ca678"/></svg>',
    pencil: '<svg viewBox="0 0 64 64"><rect x="24" y="6" width="14" height="34" rx="3" fill="#f5b301" transform="rotate(20 32 32)"/><polygon points="40,46 46,58 30,52" fill="#e06436"/></svg>',
    compass: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="none" stroke="#7048e8" stroke-width="4"/><polygon points="32,14 38,32 32,50 26,32" fill="#e03131"/></svg>',
    bars: '<svg viewBox="0 0 64 64"><rect x="10" y="36" width="10" height="18" fill="#1971c2"/><rect x="27" y="24" width="10" height="30" fill="#2f9e44"/><rect x="44" y="12" width="10" height="42" fill="#f5b301"/></svg>',
    train: '<svg viewBox="0 0 64 64"><rect x="8" y="16" width="48" height="26" rx="8" fill="#1971c2"/><rect x="14" y="22" width="12" height="8" rx="2" fill="#fff"/><rect x="30" y="22" width="12" height="8" rx="2" fill="#fff"/><circle cx="20" cy="46" r="5" fill="#343a40"/><circle cx="44" cy="46" r="5" fill="#343a40"/></svg>',
    check: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#2f9e44"/><path d="M20 33l8 8 16-18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bolt: '<svg viewBox="0 0 64 64"><polygon points="36,4 14,36 28,36 26,60 50,26 34,26" fill="#f5b301"/></svg>',
    timer: '<svg viewBox="0 0 64 64"><circle cx="32" cy="36" r="22" fill="none" stroke="#f76707" stroke-width="5"/><path d="M32 24v12l9 6" stroke="#f76707" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M24 6h16" stroke="#f76707" stroke-width="5" stroke-linecap="round"/></svg>',
    lock: '<svg viewBox="0 0 64 64"><rect x="14" y="28" width="36" height="26" rx="6" fill="#8a93a6"/><path d="M22 28v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#8a93a6" stroke-width="6"/><circle cx="32" cy="41" r="4" fill="#fff"/></svg>',
    replay: '<svg viewBox="0 0 64 64"><path d="M32 10a22 22 0 1 1-20 30" fill="none" stroke="#6a5ae0" stroke-width="6" stroke-linecap="round"/><polygon points="8,22 20,30 22,16" fill="#6a5ae0"/></svg>',
    books: '<svg viewBox="0 0 64 64"><rect x="10" y="12" width="14" height="40" rx="2" fill="#6a5ae0"/><rect x="28" y="12" width="14" height="40" rx="2" fill="#e64980"/><rect x="46" y="16" width="10" height="36" rx="2" fill="#0ca678" transform="rotate(8 51 34)"/></svg>',
};
function coinSVG(size) { size = size || 22; return `<svg viewBox="0 0 40 40" width="${size}" height="${size}"><circle cx="20" cy="20" r="17" fill="#f5b301" stroke="#b08900" stroke-width="2.5"/><text x="20" y="26" text-anchor="middle" font-size="16" font-weight="bold" fill="#7a5b00">₪</text></svg>`; }
function icon(name, size) { size = size || 44; const svg = (ICONS[name] || '').replace('<svg', `<svg width="${size}" height="${size}"`); return `<span class="ticon" style="width:${size}px;height:${size}px">${svg}</span>`; }
function starSVG(fill, size) { size = size || 22; return `<svg viewBox="0 0 40 40" width="${size}" height="${size}"><polygon points="20,3 24.5,14.5 37,15 27,22.5 30.5,34.5 20,27.5 9.5,34.5 13,22.5 3,15 15.5,14.5" fill="${fill ? '#f5b301' : 'none'}" stroke="#f5b301" stroke-width="2.5"/></svg>`; }
const HINTS = {
    'סדרות': { kids: 'בדקו כמה מוסיפים (או מורידים) בין שני מספרים שכנים.', older: 'בדקו את ההפרש או היחס בין איברים שכנים; אם ההפרשים עצמם משתנים, בדקו באופן קבוע איך.' },
    'דפוסים': { kids: 'מצאו את החלק הקטן שחוזר על עצמו שוב ושוב.' },
    'חשבון': { kids: 'קראו לאט: מה יש, מה קיבלנו או נתנו, ומה בדיוק שואלים. כתבו תרגיל.' },
    'הבנת הנקרא': { kids: 'אל תנחשו - התשובה מסתתרת ממש בתוך משפטי הסיפור. קראו שוב את המשפט שעליו שואלים.' },
    'אנלוגיות': { older: 'נסחו במילים את הקשר בין שתי המילים הראשונות, ואז בדקו איזו תשובה יוצרת בדיוק את אותו קשר עם המילה השלישית.' },
    'בעיות כמותיות': { older: 'סמנו את הנתונים וכתבו תרגיל. זכרו: אחוזים זה חלוקה ב-100, מרחק = מהירות × זמן.' },
    'לוגיקה': { older: 'בחריגים: חפשו תכונה שמתאימה בדיוק לשלושה. במסקנות: הסתמכו רק על מה שנאמר, בלי ידע מהעולם.' },
    'מילים': { kids: 'קראו את המשפט בראש עם כל תשובה, ושימו לב למילות הקישור: "אבל", "לכן", "בגלל".' },
    'השלמת משפטים': { older: 'זהו את סוג הקשר שהמשפט דורש (סיבה, ניגוד, תוצאה) ובדקו גם את הדקדוק של כל אפשרות.' },
};
function kidLevels() { return [1, 2, 3]; } // three difficulty bands for both tracks (owner decision 22.11: easy/medium/hard with progression)
function kidPool(topic) { return bank('kids', topic).filter(q => kidLevels().includes(q.level || 1)); }
const LEVEL_NAMES22 = { 1: 'קלה', 2: 'בינונית', 3: 'קשה' };
function levelName(l) { return LEVEL_NAMES22[l] || String(l); }
function topicPool(topic) { return S.track === 'kids' ? kidPool(topic) : bank(S.track, topic); }
function levelsFor(topic) {
    const set = new Set(topicPool(topic).map(q => q.level || 1));
    return [1, 2, 3].filter(l => set.has(l));
}
function levelPool(topic, lv) {
    const byLevel = topicPool(topic).filter(q => (q.level || 1) === lv);
    if (byLevel.length >= 6) return shuffleCopy(byLevel);
    const rest = topicPool(topic).filter(q => (q.level || 1) !== lv);
    return shuffleCopy(byLevel).concat(shuffleCopy(rest.filter(q => (q.level || 1) > lv)), shuffleCopy(rest.filter(q => (q.level || 1) < lv)));
}
const SHAPES = {
    circle: c => `<svg viewBox="0 0 40 40" width="30" height="30"><circle cx="20" cy="20" r="15" fill="${c}"/></svg>`,
    square: c => `<svg viewBox="0 0 40 40" width="30" height="30"><rect x="6" y="6" width="28" height="28" rx="4" fill="${c}"/></svg>`,
    triangle: c => `<svg viewBox="0 0 40 40" width="30" height="30"><polygon points="20,5 36,34 4,34" fill="${c}"/></svg>`,
    star: c => `<svg viewBox="0 0 40 40" width="30" height="30"><polygon points="20,3 24.5,14.5 37,15 27,22.5 30.5,34.5 20,27.5 9.5,34.5 13,22.5 3,15 15.5,14.5" fill="${c}"/></svg>`,
    diamond: c => `<svg viewBox="0 0 40 40" width="30" height="30"><polygon points="20,4 35,20 20,36 5,20" fill="${c}"/></svg>`,
    heart: c => `<svg viewBox="0 0 40 40" width="30" height="30"><path d="M20 35 C8 26 4 18 6 12 C8 6 15 5 20 12 C25 5 32 6 34 12 C36 18 32 26 20 35Z" fill="${c}"/></svg>`,
    hexagon: c => `<svg viewBox="0 0 40 40" width="30" height="30"><polygon points="20,4 33,12 33,28 20,36 7,28 7,12" fill="${c}"/></svg>`,
};
const SHAPE_COLORS = { red: '#e03131', blue: '#1971c2', green: '#2f9e44', gold: '#f5b301', orange: '#f76707', purple: '#9c36b5', teal: '#0ca678', pink: '#e64980' };
function glyph(tok) {
    const m = /^([a-z]+):([a-z]+)$/.exec(tok);
    if (m && SHAPES[m[1]]) return `<span class="shapeglyph">${SHAPES[m[1]](SHAPE_COLORS[m[2]] || '#666')}</span>`;
    if (tok === '?') return '<span class="shapeglyph qmark" role="img" aria-label="הצורה החסרה">?</span>';
    return esc(tok);
}
const FLOW_ARROW = '<svg class="flowarrow" viewBox="0 0 12 20" width="10" height="16"><polygon points="2,3 10,10 2,17" fill="none" stroke="#8a93a6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function seqHTML(seq, visual) { return '<div class="seqrow">' + seq.map(x => visual === 'shapes' ? `<span class="seqbox shape">${glyph(x)}</span>` : `<span class="seqbox${x === '?' || x === '❓' ? ' q' : ''}">${esc(x)}</span>`).join(FLOW_ARROW) + '</div>'; }
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function ltrText(t) { return t.replace(/[0-9][0-9.,+\-×÷=\/\s]*[0-9]/g, m => '\u200E' + m + '\u200E'); }
function pickStr(a) { return a[Math.floor(Math.random() * a.length)]; }
function shuffleCopy(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const STATE_STORE37=window.GAON_STATE_STORE37;
if(window.GAON_WORKSPACE_CHILD37===true&&(!STATE_STORE37||typeof STATE_STORE37.load!=='function'||typeof STATE_STORE37.save!=='function'))throw Error('workspace unavailable');
const STORAGE_KEY37=window.GAON_STORAGE_KEY22||'gaon';
let S = {};
window.GAON_STORAGE_FAULT18 = null;
try {
 const raw=STATE_STORE37?JSON.stringify(STATE_STORE37.load()):localStorage.getItem(STORAGE_KEY37);
 const parsed=JSON.parse(raw||'{}');
 if(!window.validStorage20||!window.validStorage20(parsed))throw new Error('invalid-state');
 S=parsed;
 if(S.settings28?.language==='ar'){S.settings28={...S.settings28,language:'he'};save();} // ans40 C1: one-time migration, Hebrew-only build
} catch(e) { window.GAON_STORAGE_FAULT18='read'; if(window.GAON_CHILD82){document.body.textContent='נדרשת כניסת הורה / يلزم دخول ولي الأمر';throw Error('child bootstrap required');} }
function save() {
 if(window.GAON_STORAGE_FAULT18)return false;
 try { if(STATE_STORE37)STATE_STORE37.save(S);else localStorage.setItem(STORAGE_KEY37, JSON.stringify(S));return true; }
 catch(e) { window.GAON_STORAGE_FAULT18='write';window.dispatchEvent(new Event('gaon-storage-fault18'));return false; }
}
function stars(topic) { return (S.stars || {})[S.track + ':' + topic] || 0; }
function bank(track, topic) { return BANK.filter(q => targetEligible(q) && q.track === track && q.topic === topic); }
function view(html) { app.innerHTML = html; window.scrollTo({top:0,left:0,behavior:"instant"}); }
// Round and question clocks are round-bound, not render-bound (v77), and an exit now
// PAUSES them first (v84, timed-pause25.js wraps goHome/goWelcome): a round holding resume
// state (remaining25 fields) is left intact here. Deadlines are cleared by
// answer()/finishRound(), by a new session replacing this one, or here only for a still
// running round that was abandoned. view() runs inside live rounds and must not kill them.
function clearRoundClocks25(){clearInterval(window.__qtm);clearInterval(window.__tm);const s=S.session;if(!s)return;if(s.questionRemaining25!==undefined||s.testRemaining25!==undefined)return;if(s.questionDeadline!==undefined||s.questionDeadlineId!==undefined||s.testDeadline!==undefined){delete s.questionDeadline;delete s.questionDeadlineId;delete s.testDeadline;save();}}
window.timedLock25=function(){const a=S.assessment;if(a&&!a.done&&a.timed&&Number.isFinite(a.deadline))return true;const s=S.session;if(!s)return false;if(s.timed&&Number.isFinite(s.questionDeadline)&&s.questionDeadline>Date.now())return true;return Number.isFinite(s.testDeadline)&&s.testDeadline>Date.now();};
function topbar(title, back) {
    return `<div class="topbar"><button class="iconbtn" onclick="${back}">חזרה</button><b>${title}</b><button class="iconbtn" onclick="goWelcome()" aria-label="חזרה למסך הפתיחה" title="חזרה למסך הפתיחה">⇄</button></div>`;
}

window.goWelcome = function () {
    clearRoundClocks25();
    document.body.className = '';
    view(`<div class="center" style="padding-top:40px">
        <div class="hero-art">${icon('rocket', 84)}</div>
        <h1>Nitzotz</h1>
        <p class="small">אימון למבחני המחוננים · ליבת התרגול פועלת ללא אינטרנט</p>
        <div class="card" style="margin-top:18px">
            <button class="btn primary" style="background:#ff8a5c;color:#fff" onclick="goTrack('kids')"><span class="btnicon">${icon('balloon', 34)}</span> כיתות ב׳-ג׳<div class="small" style="color:#fff">משחקי צורות, סדרות וסיפורים</div></button>
            <button class="btn primary" style="background:#3b82f6;color:#fff" onclick="goTrack('older')"><span class="btnicon">${icon('gradcap', 34)}</span> לקראת כיתה ז׳<div class="small" style="color:#fff">אנלוגיות, לוגיקה וסימולציות</div></button>
        </div>
        <p class="privacy">אפליקציית תרגול עצמאית. אינה מטעם משרד החינוך ולא מבטיחה תוצאה במבחן.<br>כל השאלות מקוריות ונכתבו לאימון.</p>
    </div>`);
};

window.goTrack = function (track) {
    S.track = track; save();
    document.body.className = track;
    goHome();
};

window.goHome = function () {
    clearRoundClocks25();
    const topics = S.track === 'kids' ? KIDS_TOPICS : OLDER_TOPICS;
    const isKids = S.track === 'kids';
    const totalStars = topics.reduce((a, t) => a + stars(t.id), 0);
    view(topbar(isKids ? 'המתאמנים הקטנים' : '', 'goWelcome()') +
        `<div class="card center"><b>לאן טסים היום?</b>` +
        (isKids ? `<div class="small">מסלול ב׳-ג׳ · הכנה למבחן המחוננים לאחר הסינון · ללא מסלול איתור</div>` : '') + `</div>
        <div class="planetgrid">` +
        topics.map(t => { const [c1, c2] = PLANETS[t.id] || ['#6a5ae0', '#9d8cff']; return `<button class="planet" onclick="goPlanet('${t.id}')"><span class="orb${t.id === RING_PLANET ? ' ring' : ''}" style="background:linear-gradient(150deg,${c2},${c1})"></span><b>${t.name}</b><div class="pstars">${stars(t.id) ? starSVG(true, 14).repeat(stars(t.id)) : ''}</div></button>`; }).join('') +
        `</div>
        <button class="btn primary" onclick="goTest()">${isKids ? 'משחק כוכבים מהיר' : 'סימולציה מבחן'}</button>
        <button class="btn primary" onclick="goTimed()"><span class="btnicon">${icon('timer', 30)}</span> תרגול עם זמנים<div class="small">בוחרים נושא · לכל שאלה זמן אימון קבוע</div></button>
        <button class="btn primary mathbtn" onclick="goMath()"><span class="btnicon">${icon('bolt', 30)}</span> ${isKids ? 'גשם של חשבון' : 'אתגר חישוב נופל'}<div class="small">${isKids ? 'תרגילים נופלים מהשמיים - הקלידו את התשובה!' : 'תרגילי חיבור וכפל נופלים במהירות עולה'}</div></button>
        <button class="btn primary" onclick="goExams()"><span class="btnicon">${icon('timer', 30)}</span> מבחנים<div class="small">'מבחני תרגול קצרים'</div></button>
        <button class="btn primary" onclick="goShop()"><span class="btnicon">${coinSVG(26)}</span> חנות מזכרות<div class="small">מטבעות שמרוויחים מתרגול - בלי כסף אמיתי</div></button>

        ${(S.mistakes && S.mistakes[S.track] && S.mistakes[S.track].length) ? `<button class="btn secondary" onclick="goMistakes()">${S.mistakes[S.track].length === 1 ? 'חזרה על שאלה אחת שפספסת' : 'חזרה על ' + S.mistakes[S.track].length + ' שאלות שפספסת'}</button>` : ''}`);
};

window.goMistakes = function () {
    S.examId = null;
    const ids = (S.mistakes[S.track] || []).filter(id=>targetEligible(BANK.find(q=>q.id===id))).slice(0, 6);
    if (!ids.length) return goHome();
    S.topic = 'חזרה על טעויות';
    S.session = { qs: ids, idx: 0, right: 0 };
    save();
    showQuestion(BANK.find(b => b.id === ids[0]), 0, ids.length, false);
};

window.goGrade = function (g) { S.grade = g; save(); goHome(); };

window.goTopic = function (topic) {
    S.examId = null; S.topic = topic; save();
    const slides = (LESSONS[topic] || {})[S.track] || [];
    S.slide = 0; save();
    showLesson(slides);
};

function showLesson(slides) {
    if (!slides.length || S.slide >= slides.length) return goPractice(0);
    const [art, line1, line2] = slides[S.slide];
    const line2html = line2 && line2.startsWith('SEQ:') ? seqHTML(line2.slice(4).split(','), 'shapes') : `<p>${ltrText(line2).replace(/\{([a-z]+:[a-z]+)\}/g, (m, t) => glyph(t))}</p>`;
    view(topbar('שיעור קצר', 'goHome()') +
        `<div class="card lesson-slide">
            <div class="hero-art">${icon(art, 64)}</div>
            <p><b>${ltrText(line1)}</b></p>${line2html}
            <div class="progress-dots">${slides.map((_, i) => `<span class="dot${i === S.slide ? ' on' : ''}"></span>`).join('')}</div>
        </div>
        <button class="btn primary" onclick="nextSlide()">${S.slide < slides.length - 1 ? 'הבא' : 'מתחילים לתרגל!'}</button>
        <button class="btn secondary" onclick="goPractice(0)">דילוג לתרגול</button>`);
}
window.nextSlide = function () { S.slide++; save(); showLesson((LESSONS[S.topic] || {})[S.track] || []); };

window.goPractice = function (idx, given) {
    const pool = S.track === 'kids' ? kidPool(S.topic) : bank(S.track, S.topic);
    const qs = given || shuffleCopy(pool).slice(0, 6);
    if (idx === 0 && !given) S.session = { qs: qs.map(q => q.id), idx: 0, right: 0 };
    if (given) S.session = { qs: qs.map(q => q.id), idx: 0, right: 0 };
    save();
    showQuestion(qs[idx], idx, qs.length, false);
};

function showQuestion(q, idx, total, isTest) {
    window.__cur = q;
    const isKids = S.track === 'kids';
    if (window.resumeTimed25) resumeTimed25({question:true,test:true}); // v85: resume ONLY this session's clocks, bound to the item being shown
    const prog = Math.min(100, Math.round((idx + 1) / total * 100));
    const stageLbl = (!isTest && S.session && S.session.stage && S.session.level) ? ' · רמה ' + levelName(S.session.level) : '';
    view(topbar(isTest ? (isKids ? 'משחק כוכבים' : 'סימולציה') : (S.topic ? 'תרגול: ' + S.topic + stageLbl : 'תרגול'), 'goHome()') +
        `<div class="pbar"><div class="fill" style="width:${prog}%"></div></div>
        <div class="small center">${idx + 1} מתוך ${total}</div>
        ${(S.session && S.session.timed) ? '<div class="qtimer"><div class="tfill" style="width:100%"></div></div><div class="timelabel" id="tlbl"></div>' : ''}
        ${q.visual ? seqHTML(q.seq, q.visual) : ''}
        ${q.passage ? `<div class="card passage"><small>${esc(q.passage)}</small></div>` : ''}
        <div class="card qcard"><b>${String(q.q).includes(" :: ")?String(q.q).split(" :: ").map(p=>'<span class="anapair" style="display:block">'+esc(p)+'</span>').join(""):esc(q.q)}</b></div>
        <div class="center"><button class="iconbtn hintbtn" onclick="showHint()">${icon('bulb', 16)} רמז</button></div>
        <div id="hint"></div>
        <div id="opts"${q.options && q.options.length && q.options.every(o => /^[a-z]+:[a-z0-9]+$/.test(String(o))) ? ' class="vc109-grid"' : ''}>` +
        (q.response12?responseHTML12(q,'practice'):q.options.map((o, i) => { const isShape = /^[a-z]+:[a-z]+$/.test(o); return `<button class="opt${isShape ? ' shapeopt' : ''}" onclick="answer(${i}, ${idx}, ${total}, ${isTest})">${isShape ? glyph(o) : optionText(o)}</button>`; }).join('')) +
        `</div><div id="fb"></div>`);
    if (isTest && S.session && Number.isFinite(S.session.testDeadline)) {
        const tb = document.querySelector('.topbar');
        if (tb && !tb.querySelector('#timer')) {
            const rl = Math.max(0, Math.ceil((S.session.testDeadline - Date.now()) / 1000));
            tb.insertAdjacentHTML('beforeend', '<span id="timer" class="timer">' + Math.floor(rl / 60) + ':' + String(rl % 60).padStart(2, '0') + '</span>');
        }
    }
    if (S.session && S.session.attempts25 && S.session.attempts25[idx]) {
        // v80 repair: a resume after a crash or render failure completes the commit
        // (idempotent) and rebuilds the answered view from the fixed record.
        const rec = S.session.attempts25[idx];
        window.completeScoring25(S.session, idx, q);
        document.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; if (j === q.answer) b.classList.add('correct'); else if (j === rec.i) b.classList.add('wrong'); });
    }
    if (S.session && S.session.timed && !(S.session.attempts25 && S.session.attempts25[idx]) && !(S.session.answered && S.session.answered[idx])) {
        const totalSec = TIMED_SEC[S.track] || 60;
        if(S.session.questionDeadlineId!==q.id){S.session.questionDeadlineId=q.id;S.session.questionDeadline=Date.now()+totalSec*1000;save();}
        let left = Math.max(0,Math.ceil((S.session.questionDeadline-Date.now())/1000));
        const paint = () => { const el = document.querySelector('.tfill'); if (el) el.style.width = Math.max(0, left / totalSec * 100) + '%'; const lb = document.getElementById('tlbl'); if (lb) lb.textContent = left > 0 ? left + ' שניות' : ''; };
        clearInterval(window.__qtm);
        window.__qtm = setInterval(() => { if(!S.session||S.session.questionDeadlineId!==q.id||(S.session.answered&&S.session.answered[idx])){clearInterval(window.__qtm);return;} if(!Number.isFinite(S.session.questionDeadline))return; left=Math.max(0,Math.ceil((S.session.questionDeadline-Date.now())/1000)); paint(); if (left <= 0) { clearInterval(window.__qtm); timeUp(idx, total, isTest); } }, 1000);
        paint();
    }
}

window.showHint = function () {
    const q = window.__cur;
    if (!q) return;
    const h = (HINTS[q.topic] || {})[S.track];
    if (!h) return;
    document.getElementById('hint').innerHTML = `<div class="hintcard"><b>רמז:</b> ${h}</div>`;
};

// v80 (Claude's accept-once design): the choice is fixed on the FIRST call, before any
// side effect and before any DOM. Every layer reads the fixed record, never the i passed
// to a later call. A render failure undoes nothing; it only leaves the view to repair.
// Invariant: once attempts25[idx] exists the choice never changes, and
// answered[idx] <=> attempts25[idx].scored. Score, event, reward all derive from rec.
window.acceptAnswer25 = function (ss, idx, i) {
    let rec = ss.attempts25 && ss.attempts25[idx];
    if (rec) { window.__to = false; return { rec: rec, fresh: false }; }
    // Legacy pre-v80 answered state (answered marker without an attempt record): the
    // unknown state is kept as is - no attempts25 object, choice, score, event or
    // reward is created.
    if (ss.answered && ss.answered[idx]) { window.__to = false; return { rec: null, legacy: true }; }
    ss.attempts25 = ss.attempts25 || {};
    const wasTimeout = !!window.__to; window.__to = false;
    rec = ss.attempts25[idx] = { i: i, timeout: wasTimeout, scored: false, at: Date.now() };
    delete ss.questionDeadline; delete ss.questionDeadlineId;
    save(); // one save: choice fixed + deadline closed
    return { rec: rec, fresh: true };
};
window.completeScoring25 = function (ss, idx, q) {
    const rec = ss.attempts25 && ss.attempts25[idx];
    if (!rec || rec.scored) return false;
    const ok = rec.i === q.answer;
    ss.answered = ss.answered || {};
    ss.answered[idx] = true;
    if (ok) ss.right++;
    S.mistakes = S.mistakes || {};
    const mkey = S.track;
    S.mistakes[mkey] = S.mistakes[mkey] || [];
    if (!ok && !S.mistakes[mkey].includes(q.id)) S.mistakes[mkey].push(q.id);
    if (ok) S.mistakes[mkey] = S.mistakes[mkey].filter(id => id !== q.id);
    rec.scored = true;
    save();
    return true;
};

if (typeof window.VC109_WRONGFOLD === 'undefined') window.VC109_WRONGFOLD = true;
function vc109Short(q) {
    let t = String(q.explain || '').replace(/\s+/g, ' ').trim();
    if (t.length > 120) {
        const m = t.match(/^(.{20,140}?[.!?])(\s|$)/);
        if (m) t = m[1];
        else { t = t.slice(0, 110); t = t.slice(0, t.lastIndexOf(' ') > 60 ? t.lastIndexOf(' ') : 110) + '\u2026'; }
    }
    return '<p class="teaching-copy">' + teachingText(t) + '</p>';
}
window.vc109Toggle = function (d) {
    try {
        d.firstElementChild.setAttribute('aria-expanded', d.open ? 'true' : 'false');
        if (S.track === 'kids' && !(S.session && S.session.timed)) document.body.classList.toggle('vc106-settings', !d.open);
    } catch (e) { }
};
function vc109Fold() {
    const d = document.querySelector('#fb details.vc109-more'); const t = document.querySelector('#fb .transfer17');
    if (d && t && !d.contains(t)) d.appendChild(t);
}
/* vc110: answered state fits one window. Hide options that are neither the correct one nor the chosen one,
   unless the explanation text mentions a non-chosen option (then all options stay). Drop the "n of m" counter.
   Ignore taps on the feedback buttons for 400 ms. Move focus to the feedback heading. */
function vc110Answered(q, rec) {
    const opts = [...document.querySelectorAll('#app .opt')];
    if (opts.length > 1 && Array.isArray(q.options)) {
        const ex = typeof q.explain === 'string' ? q.explain : '';
        const refs = q.options.some((o, i) => i !== q.answer && i !== rec.i && String(o).trim().length >= 2 && ex.includes(String(o).trim()));
        if (!refs) opts.forEach((b, j) => { if (j !== q.answer && j !== rec.i) b.classList.add('vc110-hide'); });
    }
    const cnt = document.querySelector('#app .pbar + .small.center'); if (cnt) cnt.classList.add('vc110-hide');
    const sd = document.querySelector('#app .source-diagram'); if (sd) sd.classList.add('vc110-small');
    const btns = [...document.querySelectorAll('#fb button, #fb summary')];
    btns.forEach(b => { b.style.pointerEvents = 'none'; });
    setTimeout(() => btns.forEach(b => { b.style.pointerEvents = ''; }), 400);
    const h = document.querySelector('#fb .explain > b'); if (h) { h.setAttribute('tabindex', '-1'); h.setAttribute('role', 'status'); try { h.focus({ preventScroll: true }); } catch (e) { /* cosmetic only */ } }
}

function renderAnswered25(q, idx, total, isTest, rec) {
    const ok = rec.i === q.answer;
    const wasTimeout = !!rec.timeout;
    const isKids = S.track === 'kids';
    try {
        const opts = document.querySelectorAll('.opt');
        opts.forEach((b, j) => { b.disabled = true; if (j === q.answer) b.classList.add('correct'); else if (j === rec.i) b.classList.add('wrong'); });
        if (ok && isKids && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
            const c = document.createElement('div');
            c.className = 'celebration';
            c.innerHTML = starSVG(true, 90) + '<h2>כל הכבוד!</h2>';
            document.body.appendChild(c);
            setTimeout(() => c.remove(), 1150);
        }
        $('#fb').innerHTML = `<div class="card explain ${ok ? 'ok' : 'no'}">
        <b>${ok ? (isKids ? pickStr(['כל הכבוד!', 'מעולה!', 'מצאת דרך!', 'נכון מאוד!']) : 'נכון!') : wasTimeout ? 'הזמן נגמר!' : 'לא נורא, לומדים מזה!'}</b>
        ${ok ? '' : (window.VC109_WRONGFOLD ? vc109Short(q) : teachingHTML(q))}
        <button class="btn primary" onclick="nextQ(${idx}, ${total}, ${isTest})">${idx + 1 < total ? 'הבא' : 'לסיכום'}</button>
        ${(ok || window.VC109_WRONGFOLD) ? '<details class="vc109-more" ontoggle="vc109Toggle(this)"><summary aria-expanded="false">להסבר המלא</summary>' + teachingHTML(q) + '</details>' : ''}</div>`;
        try { const pc = document.querySelector('#app > .card.passage'); if (pc && !pc.querySelector('details.vc109-pass')) { const dd = document.createElement('details'); dd.className = 'vc109-more vc109-pass'; const sm = document.createElement('summary'); sm.setAttribute('aria-expanded', 'false'); sm.textContent = 'הצג את הקטע'; dd.appendChild(sm); while (pc.firstChild) dd.appendChild(pc.firstChild); pc.appendChild(dd); dd.addEventListener('toggle', () => sm.setAttribute('aria-expanded', dd.open ? 'true' : 'false')); } } catch (e4) { /* cosmetic only */ }
        try { if (S.session && S.session.timed) { document.querySelectorAll('.qtimer,.timelabel').forEach(e => { e.style.display = 'none'; }); } } catch (e3) { /* cosmetic only */ }
        try { vc109Fold(); setTimeout(vc109Fold, 80); setTimeout(vc109Fold, 300); } catch (e2) { /* cosmetic only */ }
        try { vc110Answered(q, rec); } catch (e110) { /* cosmetic only */ }
        try { const hb = document.querySelector('.hintbtn'); if (hb) hb.style.display = 'none'; const hh = document.getElementById('hint'); if (hh && !hh.textContent.trim()) hh.style.display = 'none'; } catch (e0) { /* cosmetic only */ }
        try { document.body.classList.add('vc106-settings'); } catch (e1) { /* cosmetic only */ }
    } catch (e) {
        // A render error changes nothing in the state. Record the fault and show a
        // minimal text fallback built from existing strings; no rethrow, so the outer
        // layers keep their attempt count and post-processing.
        if (S.session) { S.session.renderFault = { idx: idx, qid: q.id, at: Date.now() }; }
        try {
            const fb = $('#fb');
            fb.textContent = (ok ? (isKids ? 'כל הכבוד!' : 'נכון!') : wasTimeout ? 'הזמן נגמר!' : 'לא נורא, לומדים מזה!') + ' ';
            const btn = document.createElement('button');
            btn.className = 'btn primary';
            btn.textContent = idx + 1 < total ? 'הבא' : 'לסיכום';
            btn.onclick = function () { nextQ(idx, total, isTest); };
            if (fb.appendChild) fb.appendChild(btn);
        } catch (e2) { /* even the fallback failed: the commit stands; the saved card recovers on resume */ }
        save();
    }
}
window.answer = function (i, idx, total, isTest) {
    const ss = S.session; if (!ss) return;
    clearInterval(window.__qtm);
    const qs = ss.qs.map(id => BANK.find(b => b.id === id));
    const q = qs[idx]; if (!q) return;
    const acc = window.acceptAnswer25(ss, idx, i);
    if (acc.legacy) return; // legacy answered question: view recovery only, in showQuestion
    window.completeScoring25(ss, idx, q);
    renderAnswered25(q, idx, total, isTest, acc.rec);
};

window.nextQ = function (idx, total, isTest) {
    if (idx + 1 >= total) return finishRound(total, isTest);
    const q = BANK.find(b => b.id === S.session.qs[idx + 1]);
    showQuestion(q, idx + 1, total, isTest);
};

function finishRound(total, isTest) {
    clearInterval(window.__qtm); clearInterval(window.__tm);
    if (S.session) { delete S.session.questionDeadline; delete S.session.questionDeadlineId; delete S.session.testDeadline; save(); }
    const right = S.session.right;
    const pct = Math.round(right / total * 100);
    const isKids = S.track === 'kids';
    let starsWon = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    let coinsWon = 0;
    let justUnlocked = 0;
    if (!isTest && !S.examId && S.session && S.session.stage && !S.session.timed) {
        const skey = S.track + ':' + S.topic;
        S.stageCoins = S.stageCoins || {};
        const ckey = skey + ':' + S.session.stage;
        if (!S.stageCoins[ckey]) { S.stageCoins[ckey] = true; coinsWon += 10; }
        // Progression is attempts-based (Yotam, 22 Nov): the next level opens after the
        // learner attempts at least 20% of the previous level's pool. levelsUnlocked()
        // (learning.js) reads the live attempt counts, so there is no pass-percent gate.
        if (typeof levelsUnlocked === 'function') {
            const open = levelsUnlocked(S.topic);
            S.levelUnlockNoted = S.levelUnlockNoted || {};
            if (open > S.session.stage && (S.levelUnlockNoted[skey] || 1) < open) { S.levelUnlockNoted[skey] = open; justUnlocked = open; }
        }
        if (S.session.stage === stageCount(S.topic)) {
            S.topicDone = S.topicDone || {};
            if (!S.topicDone[skey]) { S.topicDone[skey] = true; coinsWon += 25; }
        }
    }
    if (!isTest && !S.examId && !(S.session && S.session.timed)) {
        const key = S.track + ':' + S.topic;
        S.stars = S.stars || {};
        const prevStars = S.stars[key] || 0;
        if (starsWon > prevStars) { coinsWon += (starsWon - prevStars) * 15; S.stars[key] = starsWon; }
    }
    if (S.examId) {
        S.examBest = S.examBest || {};
        if (S.examBest[S.examId] == null || pct > S.examBest[S.examId]) S.examBest[S.examId] = pct;
        S.examRewarded = S.examRewarded || {};
        if (pct >= 70 && !S.examRewarded[S.examId]) { S.examRewarded[S.examId] = true; coinsWon += 20; }
    }
    if (coinsWon) S.coins = (S.coins || 0) + coinsWon;
    const today = new Date().toDateString();
    if (S.lastDay !== today) { S.totalDays = (S.totalDays || 0) + 1; S.lastDay = today; }
    save();
    const msg = isKids
        ? (pct >= 70 ? 'כל הכבוד! הרווחת ' + starsWon + ' כוכבים!' : 'ניסית יפה! נסה שוב ותרוויח כוכבים')
        : (pct >= 80 ? 'תוצאה מצוינת. המשך כך.' : pct >= 50 ? 'בכיוון טוב. שים לב להסברים ונסה שוב.' : 'שווה לחזור על השיעור הקצר ולנסות שוב.');
    view(topbar('סיכום', 'goHome()') +
        `<div class="card center result" data-sf114="1">
            <div class="bigscore">${pct}%</div>
            <p>${right} נכונות מתוך ${total}</p>
            <div>${starSVG(true, 30).repeat(starsWon)}${starSVG(false, 30).repeat(3 - starsWon)}</div>
            <p><b>${msg}</b></p>
            ${coinsWon ? `<div class="statline">${coinSVG(20)} <b>הרווחת ${coinsWon} מטבעות!</b> (סך הכל ${S.coins || 0})</div>` : ''}
            <div class="small statline">סך הכל תרגלת ${(S.totalDays || 1) === 1 ? 'יום אחד' : (S.totalDays || 1) === 2 ? 'יומיים' : (S.totalDays || 1) + ' ימים'} - כל יום תרגול נוסף נספר ולא מתאפס</div>
        </div>
        ${justUnlocked ? `<div class="card center"><b>${isKids ? 'כל הכבוד! פתחתם את הרמה הבאה!' : 'הרמה הבאה נפתחה!'}</b><div class="small">השלב הבא: רמה ${levelName((levelsFor(S.topic))[justUnlocked - 1] || 1)}</div><button class="btn primary" onclick="goStage('${S.topic}',${justUnlocked})">${isKids ? 'מתחילים רמה חדשה' : 'מעבר לרמה הבאה'}</button></div>` : ''}
        ${S.examId ? `<button class="btn primary" onclick="goExam('${S.examId}')">לנסות שוב</button><button class="btn secondary" onclick="goExams()">לרשימת המבחנים</button>` : (S.session && S.session.timed) ? `<button class="btn primary" onclick="startTimed('${S.topic}')">עוד סבב מתוזמן</button><button class="btn secondary" onclick="goTimed()">לשעוני התרגול</button>` : `<button class="btn primary" onclick="${isTest ? 'goTest()' : (S.session && S.session.stage ? `goStage('${S.topic}',${S.session.stage})` : 'goPractice(0)')}">עוד סבב</button>
        <button class="btn secondary" onclick="${S.session && S.session.stage ? `goPlanet('${S.topic}')` : 'goHome()'}">חזרה</button>`}`);
}

// --- v1.0: כוכבים, שלבים, סיכומי תצוגה, תרגול מתוזמן ---
function stageCount(topic) {
    return Math.max(1, levelsFor(topic).length);
}
function stagesOpen(topic) {
    S.stages = S.stages || {}; const k = S.track + ':' + topic;
    if (S.stages[k] == null) { S.stages[k] = Math.min(stageCount(topic), 1 + (stars(topic) || 0)); save(); }
    return Math.max(1, Math.min(S.stages[k], stageCount(topic)));
}

window.goPlanet = function (topic) {
    S.examId = null; S.topic = topic; save();
    const t = (S.track === 'kids' ? KIDS_TOPICS : OLDER_TOPICS).find(x => x.id === topic);
    const [c1, c2] = PLANETS[topic] || ['#6a5ae0', '#9d8cff'];
    const n = stageCount(topic), open = stagesOpen(topic);
    const levels = levelsFor(topic);
    view(topbar(t.name, 'goHome()') +
        `<div class="center" style="padding:8px 0"><span class="orb${topic === RING_PLANET ? ' ring' : ''}" style="display:inline-block;width:96px;height:96px;border-radius:50%;background:linear-gradient(150deg,${c2},${c1});box-shadow:inset -14px -12px 0 rgba(0,0,0,.25),0 0 26px rgba(255,255,255,.2)"></span>
        <p class="small" style="color:inherit">${t.desc} · ${stars(topic) ? starSVG(true, 15).repeat(stars(topic)) : ''}</p></div>
        <div class="card center"><b>מסלול השלבים</b><div class="small">סיימו שלב בלי לפספס חצי מהשאלות כדי לפתוח את הבא</div>
        <div class="stagepath">` +
        Array.from({ length: n }, (_, i) => { const st = i + 1; const cls = st < open ? 'done' : st === open ? '' : 'locked'; return `<button class="stage ${cls}" ${cls === 'locked' ? 'disabled' : ''} onclick="goStage('${topic}',${st})">${i ? '<span class="stageline"></span>' : ''}${cls === 'locked' ? icon('lock', 22) : st}</button>`; }).join('') +
        `</div><div class="small center">` + levels.map((lv, i) => `שלב ${i + 1}: רמה ${levelName(lv)}`).join(' · ') + `</div></div>
        <button class="btn secondary" onclick="goTopic('${topic}')">שיעור קצר לפני שמתחילים</button>`);
};

window.goStage = function (topic, st) {
    S.examId = null; S.topic = topic;
    const levels = levelsFor(topic);
    const lv = levels[Math.min(st, levels.length) - 1];
    const qs = levelPool(topic, lv).slice(0, 6);
    if (!qs.length) return goPlanet(topic);
    S.session = { qs: qs.map(q => q.id), idx: 0, right: 0, stage: st, level: lv, recapShown: false };
    S.levelsSeen = S.levelsSeen || {};
    const seenKey = S.track + ':' + topic + ':' + st;
    if (st > 1 && !S.levelsSeen[seenKey]) {
        S.levelsSeen[seenKey] = true; save();
        const isKids = S.track === 'kids';
        return view(topbar('מעבר רמה', `goPlanet('${topic}')`) +
            `<div class="card center result">
                <div class="bigscore">${starSVG(true, 60)}</div>
                <p><b>${isKids ? 'כל הכבוד! עוברים לרמה ' + levelName(lv) : 'מעבר לרמה ' + levelName(lv)}</b></p>
                <p class="small">${isKids ? 'השאלות קצת יותר מאתגרות עכשיו - ואתם מוכנים לזה!' : 'מכאן השאלות ברמה ' + levelName(lv) + '. שימו לב להסברים.'}</p>
            </div>
            <button class="btn primary" onclick="beginStage('${topic}',${st})">${isKids ? 'מתחילים!' : 'התחל'}</button>`);
    }
    save();
    showQuestion(qs[0], 0, qs.length, false);
};
window.beginStage = function (topic, st) {
    const first = S.session && S.session.qs && S.session.qs.length ? BANK.find(b => b.id === S.session.qs[0]) : null;
    if (!first) return goStage(topic, st);
    showQuestion(first, 0, S.session.qs.length, false);
};

const RECAPS = {
    kids: {
        'סדרות': { line: 'בסדרה בודקים מה קורה בין שני מספרים שכנים: כמה מוסיפים או מורידים?', seq: ['5', '9', '13', '17', '?'], worked: 'כאן מוסיפים 4 בכל פעם, אז במקום הסימן בא המספר 21!', scene: ['nums|blinker', 'ladder|drifter'] },
        'דפוסים': { line: 'מוצאים את החלק הקטן שחוזר על עצמו, ואז ממשיכים אותו עד הסוף.', worked: 'עיגול, משולש, עיגול, משולש - החלק שחוזר הוא "עיגול, משולש", אז אחרי משולש בא עיגול.', scene: ['pattern|orbiter', 'eyes|blinker'] },
        'חשבון': { line: 'קוראים את הסיפור לאט: מה יש, מה קורה, ומה שואלים. אז כותבים תרגיל.', worked: '"לדנה 12 מדבקות, קיבלה עוד 5" - מוסיפים: 12+5=17.', scene: ['abacus|drifter', 'pencil|blinker'] },
        'הבנת הנקרא': { line: 'התשובה כמעט תמיד מסתתרת בתוך המשפטים. קוראים שוב את המשפט שעליו שואלים.', worked: 'שאלה על "מה אכל דני?" - מחפשים בסיפור את המשפט עם דני והאוכל.', scene: ['book|orbiter', 'search|drifter'] },
        'מילים': { line: 'קוראים את המשפט עם כל תשובה בראש, ובוחרים את זו שמשאירה אותו הגיוני.', worked: '"השמש ___ בשמיים" - זורחת! מילות קישור כמו "אבל" מסמנות הפתעה.', scene: ['pencil|blinker', 'book|drifter'] },
    },
    older: {
        'אנלוגיות': { line: 'נסחו את הקשר בין הזוג הראשון במילה אחת: הפך? חלק-שלם? כלי-שימוש?', worked: 'חם:קר = הפכים. בודקים איזו תשובה שומרת בדיוק על אותו קשר ועל אותו סדר.', scene: ['link|orbiter', 'compass|blinker'] },
        'סדרות': { line: 'הפרש קבוע? יחס קבוע? שזור? בדקו קודם הפרשים, אחר כך יחס, אחר כך איברים זוגיים ואי-זוגיים בנפרד.', seq: ['3', '2', '6', '4', '12', '8', '?'], worked: 'סדרה שזורה: האיברים במקומות האי-זוגיים מוכפלים ב-2, וגם אלה במקומות הזוגיים. התשובה: 24.', scene: ['chart|drifter', 'search|blinker'] },
        'בעיות כמותיות': { line: 'סמנו נתונים, כתבו תרגיל. אחוזים = חלוקה ב-100, מרחק = מהירות × זמן, יחס = חלוקה לפי סך חלקים.', worked: '20% מתוך 150: 150/10=15, פי 2 = 30.', scene: ['bulb|blinker', 'bars|drifter'] },
        'לוגיקה': { line: 'חריג: תכונה שמתאימה בדיוק לשלושה. מסקנה: רק מה שנובע בהכרח מהנתון.', seq: ['4', '9', '16', '2'], worked: 'שלושה ריבועים שלמים (שניים בריבוע, שלושה בריבוע, ארבעה בריבוע) - המספר האחרון הוא החריג.', scene: ['chess|orbiter', 'check|blinker'] },
        'השלמת משפטים': { line: 'זהו את סוג הקשר שהמשפט דורש: סיבה, ניגוד או תוצאה, ובדקו גם דקדוק.', worked: '"אף על פי שירד גשם, ___" - ניגוד: "יצאנו לטיול".', scene: ['pencil|drifter', 'compass|orbiter'] },
    },
};
function recapHTML(topic) {
    const r = (RECAPS[S.track] || {})[topic];
    if (!r) return '';
    const scene = r.scene.map(tok => { const [ic, anim] = tok.split('|'); return `<span class="${anim}" style="display:inline-block">${icon(ic, 54)}</span>`; }).join('');
    const seqv = r.seq ? seqHTML(r.seq, 'seq') : '';
    return `<div class="recap"><div class="scene">${scene}</div><b>סיכום קצר: ${topic}</b><p>${ltrText(r.line)}</p>${seqv}<div class="worked"><b>דוגמה פתורה:</b> ${ltrText(r.worked)}</div></div>`;
}
window.goRecapView = function (topic) {
    S.topic = topic; save();
    view(topbar('סיכום: ' + topic, `goPlanet('${topic}')`) + recapHTML(topic) +
        `<button class="btn primary" onclick="goRecapView('${topic}')"><span class="btnicon">${icon('replay', 22)}</span> צפו שוב</button>
        <button class="btn secondary" onclick="goPlanet('${topic}')">חזרה לכוכב</button>`);
};

const TIMED_SEC = { kids: 45, older: 60 };
window.goTimed = function () {
    const topics = S.track === 'kids' ? KIDS_TOPICS : OLDER_TOPICS;
    const sec = TIMED_SEC[S.track];
    view(topbar('תרגול עם זמנים', 'goHome()') +
        `<div class="card center"><b>כל שאלה עם שעון: ${sec} שניות</b><div class="small">זמני תרגול שקבענו לאימון - לא זמנים רשמיים של מבחן. נגמר הזמן? רואים את התשובה וממשיכים.</div></div>
        <div class="planetgrid">` +
        topics.map(t => { const [c1, c2] = PLANETS[t.id] || ['#6a5ae0', '#9d8cff']; return `<button class="planet" onclick="startTimed('${t.id}')"><span class="orb" style="width:52px;height:52px;background:linear-gradient(150deg,${c2},${c1})"></span><b>${t.name}</b></button>`; }).join('') + `</div>`);
};
window.startTimed = function (topic) {
    S.examId = null; S.topic = topic;
    const pool = S.track === 'kids' ? kidPool(topic) : bank(S.track, topic);
    const qs = shuffleCopy(pool).slice(0, 6);
    S.session = { qs: qs.map(q => q.id), idx: 0, right: 0, timed: true };
    save();
    showQuestion(qs[0], 0, qs.length, false);
};
window.timeUp = function (idx, total, isTest) { if (S.session && ((S.session.answered && S.session.answered[idx]) || (S.session.attempts25 && S.session.attempts25[idx]))) return; window.__to = true; answer(-1, idx, total, isTest); };

const SHOP_ITEMS = [
    { id: 'balloon', name: 'בלון', price: 20, icon: 'balloon' },
    { id: 'books', name: 'ספרייה קטנה', price: 25, icon: 'books' },
    { id: 'train', name: 'רכבת', price: 25, icon: 'train' },
    { id: 'rocket', name: 'טיל זהב', price: 30, icon: 'rocket' },
    { id: 'bulb', name: 'נורת רעיונות', price: 35, icon: 'bulb' },
    { id: 'gradcap', name: 'כובע גאון', price: 40, icon: 'gradcap' },
    { id: 'timer', name: 'שעון זמן', price: 45, icon: 'timer' },
    { id: 'chess', name: 'אלוף אסטרטגיה', price: 50, icon: 'chess' },
];
window.goShop = function () {
    S.inv = S.inv || [];
    view(topbar('חנות מזכרות', 'goHome()') +
        `<div class="card center">היתרה שלך: <b>${S.coins || 0}</b> מטבעות<div class="small">מטבעות מרוויחים משיפור תוצאות בנושאים ומהצלחה במבחני תרגול - בלי כסף אמיתי.</div></div>
        <div class="topicgrid">` +
        SHOP_ITEMS.map(it => { const owned = S.inv.includes(it.id); return `<button class="topic" ${owned ? 'disabled' : ''} onclick="buyItem('${it.id}')">${icon(it.icon, 46)}<b>${it.name}</b><div class="small">${owned ? 'באוסף שלך!' : it.price + ' מטבעות'}</div></button>`; }).join('') + `</div>`);
};
window.buyItem = function (id) {
    const it = SHOP_ITEMS.find(x => x.id === id);
    S.inv = S.inv || []; S.coins = S.coins || 0;
    if (!it || S.inv.includes(id) || S.coins < it.price) return goShop();
    S.coins -= it.price; S.inv.push(id); save();
    view(topbar('קנית!', 'goShop()') +
        `<div class="card center"><div class="hero-art">${icon(it.icon, 84)}</div><h2>${it.name}</h2><p>מזכרת חדשה הצטרפה לאוסף שלך! (${S.inv.length} מתוך ${SHOP_ITEMS.length})</p></div>
        <button class="btn primary" onclick="goShop()">חזרה לחנות</button>
        <button class="btn secondary" onclick="goHome()">חזרה לתרגול</button>`);
};

window.goExams = function () {
    const isKids = S.track === 'kids';
    const list = EXAMS.filter(e => e.track === S.track);
    S.examBest = S.examBest || {};
    view(topbar('מבחני תרגול', 'goHome()') +
        `<div class="card"><div class="small">מבחני תרגול קצרים (10 שאלות) מהשאלות המקוריות שלנו, בהשראת סוגי הפרקים בדוגמאות הרשמיות - בלי פרק הצורות, שעוד לא קיים באפליקציה. אלה לא מבחנים מלאים באורך הרשמי. בלי שעון - פתרו בקצב שלכם.</div></div>` +
        list.map(e => `<button class="btn primary" onclick="goExam('${e.id}')">${e.title}<div class="small">${e.items.length} שאלות${S.examBest[e.id] != null ? ' · שיא אישי: ' + S.examBest[e.id] + '%' : ''}</div></button>`).join(''));
};

window.goExam = function (id) {
    const e = EXAMS.find(x => x.id === id);
    if (!e || !targetExam(e)) return goExams();
    S.examId = id; S.topic = e.title;
    S.session = { qs: e.items.slice(), idx: 0, right: 0 };
    save();
    showQuestion(BANK.find(b => b.id === e.items[0]), 0, e.items.length, false);
};

window.goPacks = function () {
    view(topbar('חבילות ומנוי · לא פעיל', 'goHome()') + '<div class="card"><p>מסך פרטי התכנון אינו זמין כרגע. אין חיבור לתשלום, לא נוצר מנוי וכל התוכן בגרסת הניסיון נשאר פתוח.</p></div>');
};

window.goTest = function () {
    S.examId = null;
    const isKids = S.track === 'kids';
    const topics = isKids ? KIDS_TOPICS : OLDER_TOPICS;
    let qs = [];
    topics.forEach(t => { const p = isKids ? kidPool(t.id) : bank(S.track, t.id); qs = qs.concat(shuffleCopy(p).slice(0, isKids ? 2 : 3)); });
    qs = shuffleCopy(qs).slice(0, isKids ? 6 : 10);
    let timeLeft = isKids ? 60 : 480;
    S.session = { qs: qs.map(q => q.id), idx: 0, right: 0, testDeadline: Date.now() + timeLeft * 1000 };
    S.topic = 'סימולציה'; save();
    showQuestion(qs[0], 0, qs.length, true);
    clearInterval(window.__tm);
    window.__tm = setInterval(() => {
        if (!S.session) { clearInterval(window.__tm); return; }
        if (!Number.isFinite(S.session.testDeadline)) return; // paused (v84): keep the interval, skip the tick
        const leftT = Math.max(0, Math.ceil((S.session.testDeadline - Date.now()) / 1000));
        const el = $('#timer');
        if (el) el.innerHTML = ICONS.timer.replace('<svg', '<svg width="15" height="15" style="vertical-align:-2px"') + ' ' + Math.floor(leftT / 60) + ':' + String(leftT % 60).padStart(2, '0');
        if (leftT <= 0) { clearInterval(window.__tm); finishRound(S.session.qs.length, true); }
    }, 1000);
};

// --- משחק חישוב נופל (v0.8): תרגיל יורד מלמעלה, מקלידים תשובה, המהירות עולה ---
function mathCfg() {
    if (S.track === 'kids') return { ops: ['+'], kind: 'kids', label: 'תרגילי חיבור - המספרים גדלים עם הרמה' };
    return { ops: ['+', '×'], kind: 'older', label: 'תרגילי חיבור וכפל' };
}
function genMathQ(cfg, level) {
    const op = pickStr(cfg.ops);
    let a, b;
    if (op === '+') {
        if (cfg.kind === 'kids') { const hi = level <= 1 ? 10 : level === 2 ? 20 : level <= 5 ? 30 : Math.min(30 + (level - 5) * 10, 100); a = 1 + Math.floor(Math.random() * (hi / 2)); b = 1 + Math.floor(Math.random() * (hi - a)); }
        else { const hi = 60 + level * 15; a = 10 + Math.floor(Math.random() * hi); b = 10 + Math.floor(Math.random() * hi); }
        return { text: a + ' + ' + b, ans: a + b };
    }
    const hi = Math.min(4 + level, 10);
    a = 2 + Math.floor(Math.random() * (hi - 1));
    b = 2 + Math.floor(Math.random() * (hi - 1));
    return { text: a + ' × ' + b, ans: a * b };
}
function mathKey() { return S.track === 'kids' ? 'kids' : 'older'; }
function mathLabel() { return S.track === 'kids' ? 'כיתות ב׳-ג׳' : 'לקראת כיתה ז׳'; }
function mathScores() {
    S.mathScores = S.mathScores || {};
    // unified ב׳-ג׳ board: merge any grade-split boards from older versions, preserving scores
    const legacy = ['kids-ב', 'kids-ג'].filter(k => S.mathScores[k]);
    if (legacy.length) {
        const merged = (S.mathScores.kids || []).concat(...legacy.map(k => S.mathScores[k]));
        merged.sort((a, b) => b.score - a.score);
        S.mathScores.kids = merged.slice(0, 10);
        legacy.forEach(k => delete S.mathScores[k]);
        save();
    }
    const k = mathKey(); S.mathScores[k] = S.mathScores[k] || []; return S.mathScores[k];
}
function mathBoardHTML() {
    const rows = mathScores().slice(0, 10);
    if (!rows.length) return '<div class="small center">עוד אין שיאים - תהיו הראשונים!</div>';
    return '<table class="mgtable"><tr><th>#</th><th>כינוי</th><th>ניקוד</th></tr>' +
        rows.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.nick)}</td><td>${r.score}</td></tr>`).join('') + '</table>';
}
window.goMath = function () {
    mgStop();
    const cfg = mathCfg();
    const isKids = S.track === 'kids';
    view(topbar(isKids ? 'גשם של חשבון' : 'אתגר חישוב נופל', 'goHome()') +
        `<div class="card center">
            <div class="hero-art">${icon('bolt', 60)}</div>
            <p><b>תרגילים יורדים מלמעלה. הקלידו את התשובה הנכונה לפני שהתרגיל מגיע למטה!</b></p>
            <p class="small">${cfg.label} · כל תשובה נכונה שווה נקודות · המהירות עולה ככל שמצליחים · 3 החמצות ומשחק נגמר</p>
        </div>
        <button class="btn primary" onclick="startMath()">מתחילים!</button>
        <div class="card small">נקודות משחק מצטברות במסלול: ${PlayRewards.points()}. ניקוד הגשם והמהירות בסבב נפרדים מהנקודות המצטברות. פרס ראשון לתרגיל שונה בלבד, בלי בונוס מהירות.</div><div class="card"><b>טבלת שיאים מקומית - ${mathLabel()}</b><div class="small">נשמרת במכשיר הזה בלבד</div>${mathBoardHTML()}</div>`);
};
window.startMath = function () {
    mgStop();
    const cfg = mathCfg();
    view(topbar('גשם של חשבון', 'mgQuit()') +
        `<div class="mghud"><span id="mghearts" class="mghearts"></span><span id="mgscore" class="mgscore">0</span><span id="mglevel" class="mglevel">רמה 1</span></div>
        <div class="mgfield" id="mgfield"><div class="mgground"></div></div>
        <div class="mginrow"><input id="mgin" class="mgin" dir="ltr" inputmode="numeric" autocomplete="off" placeholder="? הקלידו תשובה"><button class="mgsubmit" onclick="mgSubmit()">✓</button></div>
        <div class="small center">מקלידים את התשובה ולוחצים ✓</div>`);
    const field = document.getElementById('mgfield');
    const input = document.getElementById('mgin');
    const mg = window.__mg = { running: true, score: 0, right: 0, hearts: 3, level: 1, items: [], spawnT: 0, last: performance.now(), cfg, field, input };
    mgHud();
    input.addEventListener('input', () => {
        const v = input.value.replace(/[^0-9]/g, '');
        if (v !== input.value) input.value = v;
        if (v.length > 5) input.value = v.slice(0, 5);
    });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') mgSubmit(); });
    setTimeout(() => input.focus(), 150);
    mg.raf = requestAnimationFrame(mgTick);
};
window.mgSubmit = function () {
    const mg = window.__mg; if (!mg || !mg.running) return;
    const input = mg.input;
    const v = input.value.replace(/[^0-9]/g, '');
    if (!v) return;
    const hit = mg.items.find(it => String(it.ans) === v);
    if (hit) {
        mg.items = mg.items.filter(it => it !== hit);
        const gained = 10 + (mg.level - 1) * 2;
        mg.score += gained; mg.right++;
        PlayRewards.rain(S.track,hit.rewardText,true);
        hit.el.classList.add('mghit');
        hit.el.innerHTML = '+' + gained;
        setTimeout(() => hit.el.remove(), 350);
        if (mg.right % 5 === 0) { mg.level++; mgFlash(); }
        mgHud();
    } else {
        if(window.mistakeFeedback25)window.mistakeFeedback25();
        input.classList.add('mgbad');
        setTimeout(() => input.classList.remove('mgbad'), 300);
    }
    input.value = '';
    input.focus();
};
function mgHud() {
    const mg = window.__mg; if (!mg) return;
    document.getElementById('mgscore').textContent = mg.score;
    document.getElementById('mglevel').textContent = 'רמה ' + mg.level;
    document.getElementById('mghearts').innerHTML = '<span class="mgheart">♥</span>'.repeat(mg.hearts) + '<span class="mgheart off">♥</span>'.repeat(3 - mg.hearts);
}
function mgFlash() {
    const mg = window.__mg; if (!mg) return;
    const f = document.createElement('div');
    f.className = 'mglevelup'; f.textContent = 'המהירות עולה! רמה ' + mg.level;
    mg.field.appendChild(f); setTimeout(() => f.remove(), 1200);
}
function mgSpawn(mg) {
    const q = genMathQ(mg.cfg, mg.level);
    const el = document.createElement('div');
    el.className = 'mgitem';
    el.innerHTML = '<span class="mgq">' + q.text + '</span>';
    mg.field.appendChild(el);
    const fw = mg.field.clientWidth, iw = el.offsetWidth || 100;
    el.style.left = (4 + Math.random() * Math.max(1, fw - iw - 8)) + 'px';
    mg.items.push({ el, y: -50, ans: q.ans, rewardText:q.text });
}
function mgTick(now) {
    const mg = window.__mg;
    if (!mg || !mg.running || !document.body.contains(mg.field)) { mgStop(); return; }
    const dt = Math.min(0.05, (now - mg.last) / 1000); mg.last = now;
    const speed = (mg.cfg.kind === 'kids' && mg.level >= 6) ? 70 + (mg.level - 6) * 14 : 55 + (mg.level - 1) * 14;
    mg.spawnT -= dt * 1000;
    if (mg.spawnT <= 0 && mg.items.length < 3) { mgSpawn(mg); mg.spawnT = Math.max(850, 2300 - mg.level * 130); }
    const fh = mg.field.clientHeight;
    for (const it of [...mg.items]) {
        it.y += speed * dt;
        it.el.style.top = it.y + 'px';
        if (it.y > fh - 62) {
            mg.items = mg.items.filter(x => x !== it);
            it.el.classList.add('mgmiss');
            setTimeout(() => it.el.remove(), 300);
            mg.hearts--; if(window.mistakeFeedback25)window.mistakeFeedback25(); mgHud();
            mg.field.classList.add('mgshake'); setTimeout(() => mg.field.classList.remove('mgshake'), 320);
            if (mg.hearts <= 0) return mgOver();
        }
    }
    mg.raf = requestAnimationFrame(mgTick);
}
function mgStop() { const mg = window.__mg; if (mg) { mg.running = false; if (mg.raf) cancelAnimationFrame(mg.raf); window.__mg = null; } }
window.mgQuit = function () { mgStop(); goHome(); };
function mgOver() {
    const mg = window.__mg; if (!mg) return;
    mg.running = false;
    const { score, right, level } = mg;
    const isKids = S.track === 'kids';
    const board = mathScores();
    const qualifies = score > 0 && (board.length < 10 || score > board[board.length - 1].score);
    const today = new Date().toDateString();
    if (S.lastDay !== today) { S.totalDays = (S.totalDays || 0) + 1; S.lastDay = today; }
    save();
    view(topbar('סוף המשחק', 'goHome()') +
        `<div class="card center result">
            <div class="bigscore">${score}</div>
            <p>${right} תשובות נכונות · הגעתם לרמה ${level}</p>
            <p><b>${isKids ? (score >= 100 ? 'וואו, אתם גאוני חשבון!' : 'כל הכבוד! שווה לנסות שוב ולשבור את השיא') : (score >= 150 ? 'ביצוע מצוין תחת לחץ.' : 'סבב טוב. נסו להגיע רמה אחת רחוק יותר.')}</b></p>
        </div>
        ${qualifies ? `<div class="card"><b>נכנסתם לטבלת השיאים!</b><div class="small">כינוי בלבד, בלי שם פרטי או משפחה</div>
            <div class="mgnickrow"><input id="mgnick" maxlength="12" placeholder="הכינוי שלכם" value="${esc(S.mathNick || '')}"><button class="btn primary" style="width:auto;padding:10px 18px;margin:0" onclick="mgSaveScore(${score}, ${right}, ${level})">שמירה</button></div></div>` : ''}
        <div class="card small">נקודות משחק מצטברות במסלול: ${PlayRewards.points()}. ניקוד הגשם והמהירות בסבב נפרדים מהנקודות המצטברות. פרס ראשון לתרגיל שונה בלבד, בלי בונוס מהירות.</div><div class="card"><b>טבלת שיאים מקומית - ${mathLabel()}</b><div class="small">נשמרת במכשיר הזה בלבד</div>${mathBoardHTML()}</div>
        <button class="btn primary" onclick="startMath()">עוד פעם!</button>
        <button class="btn secondary" onclick="goHome()">חזרה</button>`);
    setTimeout(() => { const n = document.getElementById('mgnick'); if (n) n.focus(); }, 200);
}
window.mgSaveScore = function (score, right, level) {
    const n = document.getElementById('mgnick');
    const nick = (n && n.value.trim()) || 'שחקן מסתורי';
    S.mathNick = nick;
    const board = mathScores();
    board.push({ nick, score, right, level, date: new Date().toISOString().slice(0, 10) });
    board.sort((a, b) => b.score - a.score);
    S.mathScores[mathKey()] = board.slice(0, 10);
    try { if (window.log106) window.log106('math', score, right); } catch (e) {}
    save();
    const isKids = S.track === 'kids';
    view(topbar('סוף המשחק', 'goHome()') +
        `<div class="card center result"><div class="bigscore">${score}</div><p>${right} תשובות נכונות · רמה ${level}</p><p><b>${isKids ? 'השיא נשמר!' : 'נשמר בטבלה.'}</b></p></div>
        <div class="card small">נקודות משחק מצטברות במסלול: ${PlayRewards.points()}. ניקוד הגשם והמהירות בסבב נפרדים מהנקודות המצטברות. פרס ראשון לתרגיל שונה בלבד, בלי בונוס מהירות.</div><div class="card"><b>טבלת שיאים מקומית - ${mathLabel()}</b><div class="small">נשמרת במכשיר הזה בלבד</div>${mathBoardHTML()}</div>
        <button class="btn primary" onclick="startMath()">עוד פעם!</button>
        <button class="btn secondary" onclick="goHome()">חזרה</button>`);
};

goWelcome();
