// ─── Karma, Past Life & Soul Path Engine ────────────────────────────────────

import { getSign, julianDay } from "./astro";

export function calcNodes(year, month, day, hour) {
  const jd = julianDay(year, month, day, hour);
  const T = (jd - 2451545.0) / 36525;
  const northNode = ((125.0445 - 1934.1363 * T + 0.0020754 * T * T) % 360 + 360) % 360;
  return { northNode, southNode: (northNode + 180) % 360 };
}

export function calcChiron(year, month, day, hour) {
  const jd = julianDay(year, month, day, hour);
  const T = (jd - 2451545.0) / 36525;
  return ((208.7 + 51.6 * T) % 360 + 360) % 360;
}

export function calcPartOfFortune(ascLon, sunLon, moonLon) {
  return ((ascLon + moonLon - sunLon) % 360 + 360) % 360;
}

export function getPofHouse(pof, houses) {
  for (let i = 0; i < 12; i++) {
    const s = houses[i], e = houses[(i + 1) % 12];
    if (s <= e ? pof >= s && pof < e : pof >= s || pof < e) return i + 1;
  }
  return 1;
}

// ─── North Node by Sign ───────────────────────────────────────────────────────
export const NORTH_NODE_SIGNS = [
  {
    fa: { mission: "مأموریت روح: یادگیری استقلال، شجاعت و اعتماد به نفس. روح شما از زندگی‌های قبل وابستگی زیادی به دیگران داشته.", pastLife: "در زندگی‌های قبل در روابط مشارکتی غرق بودید، همیشه به دیگران تکیه می‌کردید.", lesson: "درس کارمیک: جرأت داشتن برای تنها بودن و اتخاذ تصمیم‌های شخصی بدون تأیید دیگران.", gift: "هدیه آورده‌شده: مهارت در روابط، عدالت‌خواهی، و توانایی دیدن دو طرف هر موضوع." },
    en: { mission: "Soul mission: learning independence, courage, and self-trust. Your soul over past lives was deeply dependent on others.", pastLife: "In past lives you were immersed in partnerships, always relying on others.", lesson: "Karmic lesson: courage to stand alone and make personal decisions without others' approval.", gift: "Gift brought: skill in relationships, justice-seeking, and seeing both sides of any issue." }
  },
  {
    fa: { mission: "مأموریت روح: یادگیری ثبات، لذت از جهان مادی و ساختن ارزش‌های پایدار. روح شما از بی‌ثباتی خسته شده.", pastLife: "در زندگی‌های قبل با تحولات بزرگ، مرگ و از دست دادن‌های شدید روبرو بودید.", lesson: "درس کارمیک: اعتماد به فرآیندهای آهسته و ساختن چیزی ماندگار.", gift: "هدیه آورده‌شده: قدرت تحول، عمق روانی، و توانایی بازیابی از عمیق‌ترین بحران‌ها." },
    en: { mission: "Soul mission: learning stability, enjoying the material world, building lasting values. Your soul is tired of instability.", pastLife: "In past lives you faced great transformations, death, and intense losses.", lesson: "Karmic lesson: trusting slow processes and building something lasting.", gift: "Gift brought: transformative power, psychological depth, ability to recover from deepest crises." }
  },
  {
    fa: { mission: "مأموریت روح: باز کردن ذهن، کنجکاوی و آزادی فکری. روح شما از عقاید محدود به سوی گستردگی حرکت می‌کند.", pastLife: "در زندگی‌های قبل معلم، فیلسوف یا رهبر دینی بودید با عقاید ثابت.", lesson: "درس کارمیک: پذیرفتن تناقض و شنیدن دیدگاه‌های مختلف.", gift: "هدیه آورده‌شده: حکمت، بینش بزرگ، توانایی دیدن تصویر کلی." },
    en: { mission: "Soul mission: opening the mind, curiosity, intellectual freedom. Your soul moves from fixed beliefs toward openness.", pastLife: "In past lives you were a teacher, philosopher, or religious leader with fixed beliefs.", lesson: "Karmic lesson: accepting contradiction and hearing different perspectives.", gift: "Gift brought: wisdom, big-picture vision, ability to see the whole." }
  },
  {
    fa: { mission: "مأموریت روح: ساختن خانه درونی، پرورش دادن و اتصال عاطفی. از سردی حرفه‌ای به گرمای خانه می‌روید.", pastLife: "در زندگی‌های قبل در موقعیت‌های قدرت بودید. شهرت داشتید ولی از زندگی عاطفی دور بودید.", lesson: "درس کارمیک: آسیب‌پذیر بودن و دادن و دریافت مراقبت.", gift: "هدیه آورده‌شده: بلندپروازی، قدرت سازمانی، توانایی رسیدن به اهداف بزرگ." },
    en: { mission: "Soul mission: building an inner home, nurturing, and emotional connection. From professional coldness toward family warmth.", pastLife: "In past lives you were in positions of power. You had fame but were distant from emotional life.", lesson: "Karmic lesson: being vulnerable and giving and receiving care.", gift: "Gift brought: ambition, organizational power, ability to achieve great goals." }
  },
  {
    fa: { mission: "مأموریت روح: درخشیدن، ابراز وجود و رهبری از روی عشق. از گم شدن در گروه به کشف هویت فردی.", pastLife: "در زندگی‌های قبل عضو جنبش‌های اجتماعی بودید. هویت فردی را فدای اهداف جمعی کردید.", lesson: "درس کارمیک: اجازه دادن به خود برای برجسته بودن و رهبری با قلب باز.", gift: "هدیه آورده‌شده: آگاهی اجتماعی، تفکر پیشرو، دیدن چشم‌انداز بزرگ‌تر." },
    en: { mission: "Soul mission: shining, self-expression, leading from love. From losing yourself in groups toward individual identity.", pastLife: "In past lives you were part of social movements, sacrificing individual identity for collective goals.", lesson: "Karmic lesson: allowing yourself to stand out and lead with an open heart.", gift: "Gift brought: social awareness, progressive thinking, seeing the larger vision." }
  },
  {
    fa: { mission: "مأموریت روح: خدمت، تسلط بر جزئیات و کمال‌گرایی سازنده. از تخیل و بی‌نظمی به ساختار.", pastLife: "در زندگی‌های قبل هنرمند، رویاپرداز یا روح آزاد بودید با بی‌نظمی.", lesson: "درس کارمیک: یاد گرفتن انضباط و خدمت فروتنانه.", gift: "هدیه آورده‌شده: تخیل قوی، شفقت، توانایی ایمان آوردن به چیزی بزرگ‌تر از خود." },
    en: { mission: "Soul mission: service, mastery of details, constructive perfectionism. From fantasy and chaos toward structure.", pastLife: "In past lives you were an artist, dreamer, or free spirit living with disorder.", lesson: "Karmic lesson: learning discipline and humble service to others.", gift: "Gift brought: strong imagination, compassion, ability to believe in something greater." }
  },
  {
    fa: { mission: "مأموریت روح: ساختن روابط متعادل، عدالت و مشارکت. از خودمحوری به همکاری.", pastLife: "در زندگی‌های قبل جنگجو یا فردگرا بودید. همیشه تنها کار می‌کردید.", lesson: "درس کارمیک: سازش و در نظر گرفتن دیگران.", gift: "هدیه آورده‌شده: قاطعیت، شجاعت، توانایی شروع چیزهای جدید." },
    en: { mission: "Soul mission: building balanced relationships, justice, partnership. From self-centeredness toward cooperation.", pastLife: "In past lives you were a warrior or individualist, always working alone.", lesson: "Karmic lesson: compromise and considering others.", gift: "Gift brought: decisiveness, courage, ability to start new things." }
  },
  {
    fa: { mission: "مأموریت روح: تحول عمیق، درک اسرار وجود و شفادهی. از سطحی بودن به اعماق.", pastLife: "در زندگی‌های قبل در رفاه مادی زندگی کردید. به امنیت چسبیده بودید و از تغییر می‌ترسیدید.", lesson: "درس کارمیک: رهاسازی و پذیرفتن مرگ و تولد دوباره.", gift: "هدیه آورده‌شده: صبر، پشتکار، توانایی ساختن چیزهای ماندگار." },
    en: { mission: "Soul mission: deep transformation, understanding life's mysteries, healing power. From surface to depth.", pastLife: "In past lives you lived in material comfort, clinging to security and fearing change.", lesson: "Karmic lesson: letting go and accepting death and rebirth.", gift: "Gift brought: patience, persistence, ability to build lasting things." }
  },
  {
    fa: { mission: "مأموریت روح: جستجوی حقیقت، آزادی و گسترش افق‌ها. از جزئیات به تصویر بزرگ.", pastLife: "در زندگی‌های قبل تاجر یا تحلیلگر بودید. در جزئیات غرق بودید.", lesson: "درس کارمیک: ایمان آوردن و حرکت به سوی ناشناخته.", gift: "هدیه آورده‌شده: دقت، تحلیل، توانایی حل مشکلات پیچیده." },
    en: { mission: "Soul mission: seeking truth, freedom, expanding horizons. From small details toward the big picture.", pastLife: "In past lives you were a merchant or analyst, immersed in details.", lesson: "Karmic lesson: having faith and moving toward the unknown.", gift: "Gift brought: precision, analysis, ability to solve complex problems." }
  },
  {
    fa: { mission: "مأموریت روح: ساختن میراث پایدار، مسئولیت‌پذیری و رهبری با حکمت.", pastLife: "در زندگی‌های قبل در محیط‌های خانوادگی محافظت‌شده زندگی کردید. از مسئولیت فرار می‌کردید.", lesson: "درس کارمیک: پذیرفتن مسئولیت و ساختن چیزی که بعد از شما بماند.", gift: "هدیه آورده‌شده: حساسیت عاطفی، توانایی مراقبت، درک عمیق احساسات." },
    en: { mission: "Soul mission: building lasting legacy, responsibility, and leading with wisdom.", pastLife: "In past lives you lived in protective family environments, avoiding responsibility.", lesson: "Karmic lesson: accepting responsibility and building something that outlasts you.", gift: "Gift brought: emotional sensitivity, ability to nurture, deep understanding of feelings." }
  },
  {
    fa: { mission: "مأموریت روح: نوآوری، خدمت به بشریت و شکستن قوالب کهنه. از قدرت فردی به آزادی جمعی.", pastLife: "در زندگی‌های قبل در قدرت بودید — پادشاه یا رهبر. از قدرت برای کنترل دیگران استفاده کردید.", lesson: "درس کارمیک: رها کردن کنترل و خدمت بدون توقع.", gift: "هدیه آورده‌شده: کاریزما، توانایی رهبری، اثرگذاری عمیق بر دیگران." },
    en: { mission: "Soul mission: innovation, service to humanity, breaking old molds. From individual power toward collective freedom.", pastLife: "In past lives you were in power — a king or leader. You used power to control others.", lesson: "Karmic lesson: releasing control and serving without expectation.", gift: "Gift brought: charisma, leadership ability, power to deeply impact others." }
  },
  {
    fa: { mission: "مأموریت روح: شفقت بی‌قید، اتحاد با کل هستی و خدمت معنوی. از تحلیل به شهود.", pastLife: "در زندگی‌های قبل دانشمند یا تحلیلگر بودید. احساسات را ضعف می‌دانستید.", lesson: "درس کارمیک: تسلیم شدن و پذیرفتن جریان زندگی.", gift: "هدیه آورده‌شده: تیزبینی، منطق قوی، توانایی حل مشکلات پیچیده." },
    en: { mission: "Soul mission: unconditional compassion, union with existence, spiritual service. From analysis toward intuition.", pastLife: "In past lives you were a scientist or analyst. You saw emotions as weakness.", lesson: "Karmic lesson: surrendering and trusting the flow of life.", gift: "Gift brought: sharp perception, strong logic, ability to solve complex problems." }
  }
];

// Chiron by sign
export const CHIRON_SIGNS = [
  { wound_fa: "زخم هویت و خودبودن", wound_en: "Wound of identity and being yourself", heal_fa: "شفا: پذیرفتن خود بدون شرط", heal_en: "Healing: unconditional self-acceptance" },
  { wound_fa: "زخم ارزش و کفایت", wound_en: "Wound of worth and adequacy", heal_fa: "شفا: ساختن ارزش از درون", heal_en: "Healing: building worth from within" },
  { wound_fa: "زخم ارتباط و شنیده شدن", wound_en: "Wound of communication and being heard", heal_fa: "شفا: بیان صادقانه و گوش دادن عمیق", heal_en: "Healing: honest expression and deep listening" },
  { wound_fa: "زخم تعلق و احساس امنیت", wound_en: "Wound of belonging and feeling safe", heal_fa: "شفا: ساختن خانه درونی", heal_en: "Healing: building an inner home" },
  { wound_fa: "زخم دیده شدن و محبوبیت", wound_en: "Wound of visibility and love", heal_fa: "شفا: ابراز قلب باز بدون ترس از رد شدن", heal_en: "Healing: open-hearted expression without fear of rejection" },
  { wound_fa: "زخم کمال و کافی بودن", wound_en: "Wound of perfection and being enough", heal_fa: "شفا: خدمت به دیگران و پذیرفتن نقص", heal_en: "Healing: serving others and accepting imperfection" },
  { wound_fa: "زخم روابط و طرد شدن", wound_en: "Wound of relationships and rejection", heal_fa: "شفا: ساختن روابط برابر و عادلانه", heal_en: "Healing: building equal and fair relationships" },
  { wound_fa: "زخم قدرت، کنترل و اعتماد", wound_en: "Wound of power, control and trust", heal_fa: "شفا: رها کردن و اعتماد به فرآیند تحول", heal_en: "Healing: letting go and trusting transformation" },
  { wound_fa: "زخم ایمان و معنا", wound_en: "Wound of faith and meaning", heal_fa: "شفا: یافتن فلسفه زندگی شخصی", heal_en: "Healing: finding your personal philosophy" },
  { wound_fa: "زخم موفقیت و ارزشمندی اجتماعی", wound_en: "Wound of success and social worth", heal_fa: "شفا: تعریف موفقیت از درون نه از بیرون", heal_en: "Healing: defining success from within, not outside" },
  { wound_fa: "زخم تعلق به جمع و پذیرفته شدن", wound_en: "Wound of belonging and acceptance", heal_fa: "شفا: پذیرفتن تفاوت و منحصربه‌فرد بودن", heal_en: "Healing: embracing difference and uniqueness" },
  { wound_fa: "زخم مرزها و از دست دادن خود", wound_en: "Wound of boundaries and losing self", heal_fa: "شفا: مرز سالم و اتصال به معنویت", heal_en: "Healing: healthy boundaries and spiritual connection" }
];

// House 12 past life themes
export const HOUSE12_THEMES = [
  { fa: "در زندگی قبل جنگجو یا پیشگام بودید. انرژی تهاجمی ناتمام اکنون به‌صورت ترس از شروع یا خشم فروخورده نمایان می‌شود.", en: "In a past life you were a warrior or pioneer. Unfinished aggressive energy now appears as fear of starting or suppressed anger." },
  { fa: "در زندگی قبل کشاورز یا صنعتگر بودید. به چیزهایی که داشتید چسبیدید. آزادی از طریق رها کردن وابستگی مادی می‌آید.", en: "In a past life you were a farmer or craftsman. You clung to what you had. Freedom comes through releasing material attachment." },
  { fa: "در زندگی قبل معلم یا نویسنده بودید. کلماتی که ناگفته ماند اکنون به‌صورت مشکل در ارتباط یا ترس از بیان نمایان می‌شود.", en: "In a past life you were a teacher or writer. Words left unsaid now appear as communication issues or fear of expression." },
  { fa: "در زندگی قبل در یک خانواده قدرتمند بودید. پیوندهای خانوادگی کارمیک دارید که باید در این زندگی حل شوند.", en: "In a past life you were born into a powerful family. You have karmic family bonds that must be resolved this lifetime." },
  { fa: "در زندگی قبل هنرمند یا عاشق بودید. عشق ناتمام یا خلاقیت سرکوب‌شده انرژی پنهان این زندگی است.", en: "In a past life you were an artist or lover. Unfinished love or suppressed creativity is the hidden energy of this life." },
  { fa: "در زندگی قبل راهب یا خدمتگزار بودید. روح شما به خدمت عادت دارد اما باید یاد بگیرد که برای خود هم زندگی کند.", en: "In a past life you were a monk or servant. Your soul is accustomed to service but must learn to also live for itself." },
  { fa: "در زندگی قبل دیپلمات یا قاضی بودید. عدالتی که برقرار نشد اکنون به‌صورت نیاز به تعادل در روابط نمایان می‌شود.", en: "In a past life you were a diplomat or judge. Justice never served now appears as a need for balance in relationships." },
  { fa: "در زندگی قبل جادوگر، شامان یا پزشک بودید. قدرت‌های پنهانی دارید که باید مسئولانه به‌کار گرفته شوند.", en: "In a past life you were a shaman or healer. You have hidden powers that must be used responsibly." },
  { fa: "در زندگی قبل کاشف یا ماجراجو بودید. آزادی آن زندگی اکنون به‌صورت عطش معنوی و جستجوی حقیقت نمایان می‌شود.", en: "In a past life you were an explorer or adventurer. That freedom now appears as spiritual thirst and truth-seeking." },
  { fa: "در زندگی قبل حاکم یا سیاستمدار بودید. قدرت بدون خرد کارمای سنگینی ایجاد کرده که در این زندگی پرداخت می‌شود.", en: "In a past life you were a ruler or politician. Power without wisdom created heavy karma being repaid this lifetime." },
  { fa: "در زندگی قبل دانشمند یا مخترع بودید. ایده‌های ناتمام اکنون به‌صورت نبوغ پنهان یا دغدغه‌های اجتماعی نمایان می‌شود.", en: "In a past life you were a scientist or inventor. Unfinished ideas now appear as hidden genius or social concerns." },
  { fa: "در زندگی قبل عارف یا بیمار بودید. درسی از تسلیم شدن به جریان زندگی دارید که در این زندگی راهنمایتان است.", en: "In a past life you were a mystic or someone ill. A lesson from surrendering to life's flow guides you now." }
];

// Part of Fortune by house
export const FORTUNE_HOUSES = [
  "—",
  { fa: "خوشبختی از طریق ابراز وجود و هویت شخصی", en: "Fortune through self-expression and personal identity" },
  { fa: "خوشبختی از طریق ساختن ارزش و امنیت مادی", en: "Fortune through building value and material security" },
  { fa: "خوشبختی از طریق ارتباط، یادگیری و کنجکاوی", en: "Fortune through communication, learning, and curiosity" },
  { fa: "خوشبختی از طریق خانه، خانواده و ریشه‌ها", en: "Fortune through home, family, and roots" },
  { fa: "خوشبختی از طریق خلاقیت، عشق و بازی", en: "Fortune through creativity, love, and play" },
  { fa: "خوشبختی از طریق خدمت، کار و سلامت", en: "Fortune through service, work, and health" },
  { fa: "خوشبختی از طریق روابط و مشارکت", en: "Fortune through relationships and partnership" },
  { fa: "خوشبختی از طریق تحول و منابع مشترک", en: "Fortune through transformation and shared resources" },
  { fa: "خوشبختی از طریق سفر، فلسفه و رشد معنوی", en: "Fortune through travel, philosophy, and spiritual growth" },
  { fa: "خوشبختی از طریق شغل، شهرت و موفقیت اجتماعی", en: "Fortune through career, reputation, and social success" },
  { fa: "خوشبختی از طریق دوستی، جامعه و آرزوها", en: "Fortune through friendship, community, and dreams" },
  { fa: "خوشبختی از طریق خلوت، معنویت و رها کردن", en: "Fortune through solitude, spirituality, and letting go" }
];

// Karmic timeline
export function getKarmicTimeline(lang) {
  const fa = lang === "fa";
  return [
    { age: fa ? "۰–۷" : "0–7",   title: fa ? "تکوین روح" : "Soul Formation",         desc: fa ? "روح در حال تنظیم در جسم جدید است. الگوهای کارمیک از زندگی قبل شروع به شکل گرفتن می‌کنند." : "The soul adjusts to its new body. Karmic patterns from past lives begin forming.", color: "#7986CB" },
    { age: fa ? "۷–۱۴" : "7–14", title: fa ? "بیداری کارمیک" : "Karmic Awakening",   desc: fa ? "اولین چالش‌های کارمیک ظاهر می‌شوند. روابط با والدین آینه‌ای از کارمای قدیمی هستند." : "First karmic challenges appear. Relationships with parents mirror old karma.", color: "#FF8C00" },
    { age: fa ? "۱۴–۲۱" : "14–21", title: fa ? "آزمون هویت" : "Identity Test",       desc: fa ? "روح در جستجوی مأموریت خود است. تنش بین الگوهای قدیمی و راه جدید قوی است." : "The soul searches for its mission. Tension between old patterns and the new path is strong.", color: "#4CAF50" },
    { age: fa ? "۲۱–۲۹" : "21–29", title: fa ? "آزمایش مسیر" : "Path Testing",       desc: fa ? "روح انتخاب‌هایی می‌کند که پایه‌های آینده را می‌سازند. این دوره بسیار حساس است." : "The soul makes choices that build future foundations. This period is highly sensitive.", color: "#00BCD4" },
    { age: fa ? "۲۹–۳۰" : "29–30", title: fa ? "🔥 بازگشت اول زحل" : "🔥 First Saturn Return", desc: fa ? "بزرگ‌ترین دوره کارمیک زندگی. هر چه اصیل نیست از بین می‌رود. طراحی مجدد کامل زندگی." : "The greatest karmic period. What is not authentic is destroyed. Complete life redesign.", color: "#9C27B0", highlight: true },
    { age: fa ? "۳۵–۴۲" : "35–42", title: fa ? "بحران میانه عمر" : "Midlife Karmic Crisis", desc: fa ? "اورانوس مقابله‌ای. روح از مسیری که اصیل نباشد ناراضی می‌شود. تغییرات بزرگ." : "Uranus opposition. The soul grows dissatisfied with inauthentic path. Major changes.", color: "#FF4136" },
    { age: fa ? "۴۲–۴۹" : "42–49", title: fa ? "بلوغ روحانی" : "Spiritual Maturity",  desc: fa ? "اگر درس‌های کارمیک یاد گرفته شده باشند، این دوره پر از عمق و خرد است." : "If karmic lessons have been learned, this period is full of depth and wisdom.", color: "#FFD700" },
    { age: fa ? "۵۸–۵۹" : "58–59", title: fa ? "🔥 بازگشت دوم زحل" : "🔥 Second Saturn Return", desc: fa ? "بازنگری در میراث روحانی. آیا مأموریت روح انجام شده؟ دعوت به حکمت و رهاسازی." : "Review of spiritual legacy. Has the soul's mission been fulfilled? Invitation to wisdom and release.", color: "#607D8B", highlight: true },
    { age: fa ? "۶۵+" : "65+",     title: fa ? "حکمت بزرگسالی" : "Elder Wisdom",      desc: fa ? "روح به کمال درس‌های این زندگی می‌رسد. زمان انتقال حکمت به نسل‌های بعدی." : "The soul approaches completion of this life's lessons. Time to pass wisdom to future generations.", color: "#C0C0C0" }
  ];
}

export function buildKarmaReport(planets, houses, year, month, day, hour) {
  const { northNode, southNode } = calcNodes(year, month, day, hour);
  const chiron = calcChiron(year, month, day, hour);
  const pof = calcPartOfFortune(planets.Ascendant || 0, planets.Sun || 0, planets.Moon || 0);
  return {
    northNode, southNode, chiron, pof,
    nnSign: getSign(northNode),
    snSign: getSign(southNode),
    chironSign: getSign(chiron),
    h12Sign: getSign(houses[11] || 0),
    pofHouse: getPofHouse(pof, houses),
  };
}
