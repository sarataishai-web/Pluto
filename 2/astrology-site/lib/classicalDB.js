// ─── Classical Astrology Interpretations Database ────────────────────────────
// For every planet × sign × house combination

export const PLANET_IN_SIGN = {
  Sun: {
    Aries:       { fa: "خورشید در حمل: شخصیتی پرانرژی، پیشرو و جسور. رهبری ذاتی، اراده قوی و گاهی بی‌حوصلگی. نیاز به استقلال و اقدام فوری.", en: "Sun in Aries: High energy, pioneering, courageous. Natural leader, strong will, sometimes impatient. Needs independence and immediate action." },
    Taurus:      { fa: "خورشید در ثور: آرام، قابل‌اعتماد و لذت‌بر. پشتکار زیاد، علاقه به زیبایی و راحتی. گاهی انعطاف‌ناپذیر اما وفادار.", en: "Sun in Taurus: Calm, reliable, pleasure-seeking. Great persistence, love of beauty and comfort. Sometimes inflexible but loyal." },
    Gemini:      { fa: "خورشید در جوزا: کنجکاو، باهوش و چندجانبه. ارتباط‌گر عالی، ذهن سریع، نیاز به تنوع.", en: "Sun in Gemini: Curious, intelligent, versatile. Excellent communicator, quick mind, needs variety." },
    Cancer:      { fa: "خورشید در سرطان: احساساتی عمیق، مراقب و وفادار. وابستگی شدید به خانه و خانواده، شهود قوی.", en: "Sun in Cancer: Deeply emotional, nurturing, loyal. Strong attachment to home and family, powerful intuition." },
    Leo:         { fa: "خورشید در اسد: کاریزماتیک، سخاوتمند و خلاق. نیاز به تأیید و قدردانی، رهبری طبیعی با قلبی بزرگ.", en: "Sun in Leo: Charismatic, generous, creative. Needs appreciation and recognition, natural leader with a big heart." },
    Virgo:       { fa: "خورشید در سنبله: تحلیل‌گر، دقیق و خدمتگزار. توجه به جزئیات، کمال‌گرایی، نگرانی بیش از حد.", en: "Sun in Virgo: Analytical, precise, service-oriented. Attention to detail, perfectionism, tendency to worry." },
    Libra:       { fa: "خورشید در میزان: عدالت‌خواه، دیپلمات و زیبایی‌دوست. نیاز به تعادل در روابط، تصمیم‌گیری دشوار.", en: "Sun in Libra: Justice-seeking, diplomatic, beauty-loving. Needs balance in relationships, difficulty making decisions." },
    Scorpio:     { fa: "خورشید در عقرب: عمیق، قوی و تحول‌آفرین. شدت احساسات، قدرت ذهنی، جذابیت مرموز.", en: "Sun in Scorpio: Deep, powerful, transformative. Intensity of emotions, mental power, mysterious magnetism." },
    Sagittarius: { fa: "خورشید در قوس: آزاداندیش، خوش‌بین و فلسفی. عشق به سفر و یادگیری، گاهی بی‌قرار.", en: "Sun in Sagittarius: Free-thinking, optimistic, philosophical. Love of travel and learning, sometimes restless." },
    Capricorn:   { fa: "خورشید در جدی: جاه‌طلب، منضبط و مسئول. صبر زیاد، پشتکار برای رسیدن به اهداف بلندمدت.", en: "Sun in Capricorn: Ambitious, disciplined, responsible. Great patience and persistence toward long-term goals." },
    Aquarius:    { fa: "خورشید در دلو: مستقل، نوآور و انسان‌دوست. تفکر اصیل، نیاز به آزادی، گاهی سرد.", en: "Sun in Aquarius: Independent, innovative, humanitarian. Original thinking, needs freedom, sometimes detached." },
    Pisces:      { fa: "خورشید در حوت: حساس، خلاق و روحانی. همدلی عمیق، تخیل قوی، نیاز به انزوا.", en: "Sun in Pisces: Sensitive, creative, spiritual. Deep empathy, strong imagination, need for solitude." }
  },
  Moon: {
    Aries:       { fa: "ماه در حمل: واکنش‌های احساسی سریع و شدید. نیاز به استقلال عاطفی، بی‌صبری، اما صداقت احساسی.", en: "Moon in Aries: Fast, intense emotional reactions. Needs emotional independence, impatient but emotionally honest." },
    Taurus:      { fa: "ماه در ثور: امنیت عاطفی از طریق ثبات مادی. آرام، وفادار، نیاز به روتین و راحتی.", en: "Moon in Taurus: Emotional security through material stability. Calm, loyal, needs routine and comfort." },
    Gemini:      { fa: "ماه در جوزا: احساسات متغیر و هوشمند. ارتباط برای پردازش احساسات، نیاز به تنوع عاطفی.", en: "Moon in Gemini: Variable, intellectual emotions. Communicates to process feelings, needs emotional variety." },
    Cancer:      { fa: "ماه در سرطان: ماه در خانه‌اش. احساسات عمیق، شهود قوی، نیاز شدید به امنیت.", en: "Moon in Cancer: Moon in its home. Deep emotions, strong intuition, intense need for security." },
    Leo:         { fa: "ماه در اسد: نیاز عاطفی به قدردانی. احساسات گرم و سخاوتمند، نمایشی بودن.", en: "Moon in Leo: Emotional need for appreciation. Warm, generous feelings, tendency toward drama." },
    Virgo:       { fa: "ماه در سنبله: احساسات از طریق خدمت بیان می‌شود. تمایل به نگرانی، نیاز به نظم برای آرامش.", en: "Moon in Virgo: Emotions expressed through service. Tendency to worry, needs order for peace." },
    Libra:       { fa: "ماه در میزان: نیاز عاطفی به هماهنگی و روابط. احساسات متعادل، نیاز به همراه.", en: "Moon in Libra: Emotional need for harmony and relationships. Balanced feelings, needs partnership." },
    Scorpio:     { fa: "ماه در عقرب: ماه در وبال. احساسات شدید، عمیق و مخفی. حافظه احساسی قوی.", en: "Moon in Scorpio: Moon in fall. Intense, deep, hidden emotions. Strong emotional memory." },
    Sagittarius: { fa: "ماه در قوس: آزادی عاطفی، خوش‌بینی. نیاز به گستردگی، ترس از محدودیت.", en: "Moon in Sagittarius: Emotional freedom, optimism. Needs expansiveness, fears restriction." },
    Capricorn:   { fa: "ماه در جدی: ماه در هبوط. احساسات کنترل‌شده، نیاز به کنترل عاطفی، ترس از آسیب‌پذیری.", en: "Moon in Capricorn: Moon in detriment. Controlled emotions, needs emotional control, fears vulnerability." },
    Aquarius:    { fa: "ماه در دلو: احساسات از طریق عقل پردازش می‌شود. نیاز به فضا، دوستی مهم‌تر از عشق.", en: "Moon in Aquarius: Emotions processed through intellect. Needs space, friendship more important than romance." },
    Pisces:      { fa: "ماه در حوت: احساسات بسیار حساس و همدل. جذب احساسات دیگران، نیاز به تنهایی برای شارژ.", en: "Moon in Pisces: Highly sensitive, empathic emotions. Absorbs others' feelings, needs solitude to recharge." }
  }
};

export const PLANET_IN_HOUSE = {
  Sun: {
    1: { fa: "خورشید در خانه ۱: شخصیت قوی و قابل‌توجه. هویت مستقل، اعتماد‌به‌نفس، نیاز به دیده شدن.", en: "Sun in House 1: Strong, notable personality. Independent identity, self-confidence, need to be seen." },
    2: { fa: "خورشید در خانه ۲: هویت از طریق دارایی. ارزش‌های مادی مهم، استعداد کسب درآمد.", en: "Sun in House 2: Identity through possessions. Material values important, talent for earning." },
    3: { fa: "خورشید در خانه ۳: هویت از طریق ارتباط. ذهن روشن، مهارت نوشتن و صحبت.", en: "Sun in House 3: Identity through communication. Bright mind, writing and speaking talent." },
    4: { fa: "خورشید در خانه ۴: خانه و خانواده مرکز زندگی. هویت عمیقاً به ریشه‌ها گره خورده.", en: "Sun in House 4: Home and family at life's center. Identity deeply tied to roots." },
    5: { fa: "خورشید در خانه ۵: خلاقیت و عشق درخشنده. استعداد هنری، عشق به زندگی و لذت.", en: "Sun in House 5: Shining creativity and love. Artistic talent, love of life and pleasure." },
    6: { fa: "خورشید در خانه ۶: هویت از طریق کار و خدمت. سلامت مهم، کمال‌گرایی در کار.", en: "Sun in House 6: Identity through work and service. Health important, perfectionism at work." },
    7: { fa: "خورشید در خانه ۷: هویت از طریق روابط. نیاز به شریک، شکوفایی در ازدواج.", en: "Sun in House 7: Identity through relationships. Needs partner, flourishes in marriage." },
    8: { fa: "خورشید در خانه ۸: جذب رمز و تحول. قدرت پنهان، میراث مهم، علاقه به مرگ و تولد.", en: "Sun in House 8: Drawn to mystery and transformation. Hidden power, inheritance important, interest in death and rebirth." },
    9: { fa: "خورشید در خانه ۹: هویت از طریق فلسفه و سفر. استاد معنوی، عشق به یادگیری.", en: "Sun in House 9: Identity through philosophy and travel. Spiritual teacher, love of learning." },
    10: { fa: "خورشید در خانه ۱۰: شهرت و موفقیت حرفه‌ای. نیاز به دیده شدن در جامعه، رهبری.", en: "Sun in House 10: Fame and professional success. Needs to be seen in society, leadership." },
    11: { fa: "خورشید در خانه ۱۱: هویت از طریق گروه. دوستی‌های مهم، آرمان‌های اجتماعی.", en: "Sun in House 11: Identity through group. Important friendships, social ideals." },
    12: { fa: "خورشید در خانه ۱۲: هویت پنهان. نیاز به انزوا، رشد از طریق تنهایی روحانی.", en: "Sun in House 12: Hidden identity. Needs solitude, growth through spiritual isolation." }
  },
  Venus: {
    1: { fa: "زهره در خانه ۱: جذابیت طبیعی و ظاهر دلپذیر. زیبایی‌دوست، دیپلمات، محبوب.", en: "Venus in House 1: Natural charm and pleasant appearance. Beauty-loving, diplomatic, likeable." },
    2: { fa: "زهره در خانه ۲: استعداد کسب درآمد از طریق هنر. لذت از تجملات، ارزش‌گذاری به زیبایی.", en: "Venus in House 2: Talent earning through art. Enjoys luxury, values beauty." },
    5: { fa: "زهره در خانه ۵: عشق‌های رمانتیک و شاد. خلاقیت هنری، لذت از روابط.", en: "Venus in House 5: Romantic, joyful loves. Artistic creativity, pleasure in relationships." },
    7: { fa: "زهره در خانه ۷: ازدواج خوش‌شانس. شریک زیبا و هنرمند، روابط هماهنگ.", en: "Venus in House 7: Lucky marriage. Beautiful, artistic partner, harmonious relationships." },
    8: { fa: "زهره در خانه ۸: عشق عمیق و تحول‌آفرین. جذابیت مرموز، ارث و منابع مشترک.", en: "Venus in House 8: Deep, transformative love. Mysterious attraction, inheritance and shared resources." },
    10: { fa: "زهره در خانه ۱۰: موفقیت از طریق هنر و زیبایی. شهرت در زمینه‌های هنری.", en: "Venus in House 10: Success through art and beauty. Fame in artistic fields." }
  },
  Mars: {
    1: { fa: "مریخ در خانه ۱: انرژی زیاد و قاطعیت. جسارت ذاتی، تمایل به رقابت.", en: "Mars in House 1: High energy and decisiveness. Natural boldness, competitive tendency." },
    4: { fa: "مریخ در خانه ۴: تعارض خانوادگی یا انرژی قوی در خانه. مادر قوی، ساختن خانه با تلاش.", en: "Mars in House 4: Family conflict or strong home energy. Strong mother, building home with effort." },
    7: { fa: "مریخ در خانه ۷: شریک قوی یا تعارض در روابط. کشش جنسی قوی، رقابت با شریک.", en: "Mars in House 7: Strong partner or conflict in relationships. Strong sexual attraction, competing with partner." },
    10: { fa: "مریخ در خانه ۱۰: جاه‌طلبی حرفه‌ای قوی. کار سخت، رقابت در محل کار، موفقیت.", en: "Mars in House 10: Strong professional ambition. Hard work, competition at workplace, success." }
  }
};

export const ASPECTS_CLASSICAL = {
  "Sun-Moon": {
    conjunction: { fa: "خورشید مقارن ماه: شخصیت و احساسات یکپارچه. اراده و احساس در یک راستا، تمرکز قوی.", en: "Sun conjunct Moon: Personality and emotions unified. Will and feeling aligned, strong focus." },
    opposition: { fa: "خورشید مقابل ماه: تنش بین اراده و احساس. نیاز به تعادل بین خواسته‌های متضاد.", en: "Sun opposite Moon: Tension between will and feelings. Need to balance conflicting desires." },
    trine: { fa: "خورشید مثلث ماه: هماهنگی طبیعی بین عقل و احساس. سلامت روحی خوب.", en: "Sun trine Moon: Natural harmony between mind and emotion. Good psychological health." },
    square: { fa: "خورشید مربع ماه: تعارض درونی بین خواسته‌ها. چالش ادغام ذهن و دل.", en: "Sun square Moon: Inner conflict between wants. Challenge of integrating mind and heart." }
  },
  "Sun-Venus": {
    conjunction: { fa: "خورشید مقارن زهره: شخصیت دلپذیر و هنری. محبوبیت طبیعی، خلاقیت زیبا.", en: "Sun conjunct Venus: Pleasant, artistic personality. Natural popularity, beautiful creativity." },
    trine: { fa: "خورشید مثلث زهره: استعداد هنری و روابط آسان. خوش‌شانسی در عشق.", en: "Sun trine Venus: Artistic talent and easy relationships. Lucky in love." }
  },
  "Sun-Mars": {
    conjunction: { fa: "خورشید مقارن مریخ: اراده و انرژی فوق‌العاده. جاه‌طلبی، جسارت، اما گاهی تهاجمی.", en: "Sun conjunct Mars: Extraordinary will and energy. Ambition, courage, but sometimes aggressive." },
    square: { fa: "خورشید مربع مریخ: تعارض بین خواسته و عمل. انرژی زیاد نیاز به کانال‌سازی دارد.", en: "Sun square Mars: Conflict between desire and action. Excess energy needs channeling." }
  },
  "Venus-Mars": {
    conjunction: { fa: "زهره مقارن مریخ: کشش جنسی قوی. عشق و شور ترکیب می‌شوند، روابط پرانرژی.", en: "Venus conjunct Mars: Strong sexual attraction. Love and passion combine, energetic relationships." },
    trine: { fa: "زهره مثلث مریخ: هماهنگی عشق و شور. روابط عاشقانه و هیجان‌انگیز.", en: "Venus trine Mars: Harmony of love and passion. Romantic and exciting relationships." },
    square: { fa: "زهره مربع مریخ: تنش بین عشق و خواسته. کشش قوی اما تعارض در روابط.", en: "Venus square Mars: Tension between love and desire. Strong attraction but conflict in relationships." }
  },
  "Moon-Saturn": {
    conjunction: { fa: "ماه مقارن زحل: احساسات محدودشده. سردی عاطفی در کودکی، مسئولیت‌پذیری عاطفی.", en: "Moon conjunct Saturn: Restricted emotions. Emotional coolness in childhood, emotional responsibility." },
    square: { fa: "ماه مربع زحل: احساس محدودیت عاطفی. ترس از رد شدن، احتیاط عاطفی.", en: "Moon square Saturn: Feeling emotional restriction. Fear of rejection, emotional caution." },
    trine: { fa: "ماه مثلث زحل: ثبات عاطفی از طریق ساختار. پختگی احساسی، قابل‌اعتماد.", en: "Moon trine Saturn: Emotional stability through structure. Emotional maturity, reliability." }
  },
  "Jupiter-Saturn": {
    conjunction: { fa: "مشتری مقارن زحل: توازن بین گسترش و محدودیت. کار سخت با نتایج بزرگ.", en: "Jupiter conjunct Saturn: Balance between expansion and limitation. Hard work with big results." },
    opposition: { fa: "مشتری مقابل زحل: کشمکش بین خوش‌بینی و احتیاط. نوسان بین فرصت و محدودیت.", en: "Jupiter opposite Saturn: Struggle between optimism and caution. Oscillation between opportunity and limitation." }
  }
};

// Life timeline based on transits
export const LIFE_TIMELINE_PERIODS = [
  {
    title_fa: "دوره اول زندگی (۰-۷)", title_en: "First Life Period (0-7)",
    planet: "Moon", theme_fa: "شکل‌گیری امنیت عاطفی و پیوند با مادر", theme_en: "Formation of emotional security and mother bond",
    love_fa: "الگوهای عاطفی از خانواده شکل می‌گیرد", love_en: "Emotional patterns formed by family",
    career_fa: "هنوز زود است", career_en: "Too early",
    money_fa: "وابستگی کامل", money_en: "Complete dependence"
  },
  {
    title_fa: "دوره رشد (۷-۱۴)", title_en: "Growth Period (7-14)",
    planet: "Mercury", theme_fa: "یادگیری، ارتباط و شکل‌گیری هویت اجتماعی", theme_en: "Learning, communication and forming social identity",
    love_fa: "اولین علاقه‌های کودکانه", love_en: "First childhood crushes",
    career_fa: "کشف استعدادها", career_en: "Discovering talents",
    money_fa: "اول پس‌انداز کوچک", money_en: "First small savings"
  },
  {
    title_fa: "بیداری (۱۴-۲۱)", title_en: "Awakening (14-21)",
    planet: "Venus/Mars", theme_fa: "بیداری احساسی، جنسی و آغاز روابط", theme_en: "Emotional, sexual awakening and beginning of relationships",
    love_fa: "اولین عشق‌های جدی و زخم‌های اولیه", love_en: "First serious loves and early wounds",
    career_fa: "انتخاب مسیر تحصیلی", career_en: "Choosing educational path",
    money_fa: "اول درآمد مستقل", career_en: "First independent income"
  },
  {
    title_fa: "ساختن (۲۱-۲۹)", title_en: "Building (21-29)",
    planet: "Saturn", theme_fa: "ساختن پایه‌های زندگی قبل از بازگشت زحل", theme_en: "Building life foundations before Saturn return",
    love_fa: "روابط جدی، آزمایش تعهد", love_en: "Serious relationships, testing commitment",
    career_fa: "شروع مسیر حرفه‌ای واقعی", career_en: "Starting real career path",
    money_fa: "اول پس‌انداز جدی", money_en: "First serious savings"
  },
  {
    title_fa: "محاکمه زحل (۲۷-۳۰)", title_en: "Saturn's Trial (27-30)",
    planet: "Saturn Return", theme_fa: "مهم‌ترین نقطه کارمیک — زحل به جای تولدش برمی‌گردد", theme_en: "Most important karmic point — Saturn returns to birth position",
    love_fa: "ازدواج یا جدایی جدی، تعهد یا آزادی", love_en: "Marriage or serious separation, commitment or freedom",
    career_fa: "تغییر یا تثبیت مسیر شغلی", career_en: "Career path change or consolidation",
    money_fa: "اول بحران یا ثبات مالی جدی", money_en: "First financial crisis or serious stability"
  },
  {
    title_fa: "شکوفایی (۳۰-۳۸)", title_en: "Flourishing (30-38)",
    planet: "Jupiter", theme_fa: "اوج فعالیت و شکوفایی پس از بازگشت زحل", theme_en: "Peak activity and flourishing after Saturn return",
    love_fa: "ثبات روابط یا تجربه‌های جدید", love_en: "Relationship stability or new experiences",
    career_fa: "اوج رشد حرفه‌ای", career_en: "Peak professional growth",
    money_fa: "بهترین دوره درآمد", money_en: "Best income period"
  },
  {
    title_fa: "بحران میانسالی (۳۸-۴۵)", title_en: "Midlife Crisis (38-45)",
    planet: "Uranus Opposition", theme_fa: "اورانوس مقابل — بازتعریف هویت و هدف", theme_en: "Uranus opposition — redefining identity and purpose",
    love_fa: "تحول در روابط، بازتعریف عشق", love_en: "Relationship transformation, redefining love",
    career_fa: "تغییر مسیر یا بحران شغلی", career_en: "Career change or crisis",
    money_fa: "بازنگری مالی", money_en: "Financial reassessment"
  },
  {
    title_fa: "پختگی (۴۵-۵۵)", title_en: "Maturity (45-55)",
    planet: "Chiron Return", theme_fa: "شفای زخم‌های عمیق — بازگشت کایرون در سن ۴۹-۵۱", theme_en: "Healing deep wounds — Chiron return at 49-51",
    love_fa: "عشق پختیده و آگاهانه", love_en: "Mature and conscious love",
    career_fa: "اوج حکمت حرفه‌ای", career_en: "Peak professional wisdom",
    money_fa: "برداشت از سرمایه‌گذاری‌ها", money_en: "Harvesting from investments"
  },
  {
    title_fa: "خرد (۵۵-۶۵)", title_en: "Wisdom (55-65)",
    planet: "Saturn Return 2", theme_fa: "دومین بازگشت زحل — پختگی روح", theme_en: "Second Saturn return — soul's maturity",
    love_fa: "روابط عمیق بر اساس خرد", love_en: "Deep relationships based on wisdom",
    career_fa: "رهبری و منتورینگ", career_en: "Leadership and mentoring",
    money_fa: "برنامه‌ریزی بازنشستگی", money_en: "Retirement planning"
  }
];

// Relocation chart city interpretations
export const RELOCATION_CITIES = [
  { name: "London", fa: "لندن", lat: 51.507, lon: -0.128, 
    theme_fa: "کار، موقعیت اجتماعی، محافظه‌کاری",
    theme_en: "Work, social status, conservatism",
    love_fa: "روابط رسمی‌تر، عشق دیرتر", love_en: "More formal relationships, love comes later",
    career_fa: "فرصت‌های کاری بسیار خوب، رقابت زیاد", career_en: "Very good work opportunities, high competition",
    money_fa: "درآمد خوب اما هزینه زندگی بالا", money_en: "Good income but high cost of living",
    energy: "♄ Saturn" },
  { name: "Paris", fa: "پاریس", lat: 48.857, lon: 2.352,
    theme_fa: "عشق، هنر، زیبایی، فرهنگ",
    theme_en: "Love, art, beauty, culture",
    love_fa: "عشق‌های رمانتیک و عمیق، شریک هنرمند", love_en: "Romantic deep loves, artistic partner",
    career_fa: "هنر، مد، غذا، فرهنگ بهترین", career_en: "Art, fashion, food, culture are best",
    money_fa: "ثروت از طریق هنر و خلاقیت", money_en: "Wealth through art and creativity",
    energy: "♀ Venus" },
  { name: "New York", fa: "نیویورک", lat: 40.713, lon: -74.006,
    theme_fa: "جاه‌طلبی، موفقیت، سرعت",
    theme_en: "Ambition, success, speed",
    love_fa: "روابط پرانرژی اما گاهی سطحی", love_en: "High-energy but sometimes superficial relationships",
    career_fa: "بهترین شهر برای جاه‌طلبان", career_en: "Best city for ambitious people",
    money_fa: "پول زیاد اما نیاز به تلاش شدید", money_en: "Big money but requires intense effort",
    energy: "☉ Sun/♂ Mars" },
  { name: "Tokyo", fa: "توکیو", lat: 35.689, lon: 139.692,
    theme_fa: "نظم، تکنولوژی، تعالی",
    theme_en: "Order, technology, excellence",
    love_fa: "روابط محتاطانه، احترام متقابل", love_en: "Cautious relationships, mutual respect",
    career_fa: "فناوری، مهندسی، دقت حرفه‌ای", career_en: "Technology, engineering, professional precision",
    money_fa: "ثبات مالی و درآمد منظم", money_en: "Financial stability and regular income",
    energy: "♂ Mars/♄ Saturn" },
  { name: "Bali", fa: "بالی", lat: -8.340, lon: 115.092,
    theme_fa: "روحانیت، شفا، آرامش",
    theme_en: "Spirituality, healing, peace",
    love_fa: "عشق معنوی و آرام", love_en: "Spiritual and peaceful love",
    career_fa: "شفادهندگی، معنویت، خلاقیت", career_en: "Healing, spirituality, creativity",
    money_fa: "هزینه پایین، آزادی بیشتر", money_en: "Low cost, more freedom",
    energy: "♆ Neptune" },
  { name: "Dubai", fa: "دبی", lat: 25.204, lon: 55.271,
    theme_fa: "ثروت، جاه‌طلبی، نمایش",
    theme_en: "Wealth, ambition, display",
    love_fa: "روابط مبتنی بر موقعیت اجتماعی", love_en: "Status-based relationships",
    career_fa: "تجارت، مالیه، ساختمان عالی", career_en: "Business, finance, construction excellent",
    money_fa: "فرصت‌های مالی استثنایی", money_en: "Exceptional financial opportunities",
    energy: "☉ Sun/♃ Jupiter" },
  { name: "Amsterdam", fa: "آمستردام", lat: 52.370, lon: 4.895,
    theme_fa: "آزادی، خلاقیت، نوآوری",
    theme_en: "Freedom, creativity, innovation",
    love_fa: "روابط آزاد و پذیرنده", love_en: "Free and accepting relationships",
    career_fa: "هنر، فناوری، کارآفرینی", career_en: "Art, technology, entrepreneurship",
    money_fa: "درآمد خوب با کیفیت زندگی بالا", money_en: "Good income with high quality of life",
    energy: "♅ Uranus" },
  { name: "Istanbul", fa: "استانبول", lat: 41.008, lon: 28.978,
    theme_fa: "پل شرق و غرب، تاریخ، فرهنگ",
    theme_en: "Bridge of East and West, history, culture",
    love_fa: "عشق‌های پرشور و فرهنگی", love_en: "Passionate cultural loves",
    career_fa: "تجارت، گردشگری، هنر", career_en: "Trade, tourism, art",
    money_fa: "فرصت‌های خوب با نوسان ارزی", money_en: "Good opportunities with currency fluctuation",
    energy: "☿ Mercury" },
  { name: "Sydney", fa: "سیدنی", lat: -33.869, lon: 151.209,
    theme_fa: "آزادی، طبیعت، خوش‌بینی",
    theme_en: "Freedom, nature, optimism",
    love_fa: "روابط صادق و دوستانه", love_en: "Honest and friendly relationships",
    career_fa: "محیط‌زیست، فناوری، آموزش", career_en: "Environment, technology, education",
    money_fa: "درآمد خوب با کیفیت زندگی عالی", money_en: "Good income with excellent quality of life",
    energy: "♃ Jupiter" },
  { name: "Vienna", fa: "وین", lat: 48.208, lon: 16.373,
    theme_fa: "موسیقی، هنر، فلسفه",
    theme_en: "Music, art, philosophy",
    love_fa: "عشق‌های عمیق و هنری", love_en: "Deep and artistic loves",
    career_fa: "موسیقی، فلسفه، پزشکی، دیپلماسی", career_en: "Music, philosophy, medicine, diplomacy",
    money_fa: "ثبات مالی با کیفیت زندگی بالا", money_en: "Financial stability with high quality of life",
    energy: "♀ Venus/♃ Jupiter" },
  { name: "Vancouver", fa: "ونکوور", lat: 49.283, lon: -123.121,
    theme_fa: "طبیعت، آزادی، سلامت",
    theme_en: "Nature, freedom, health",
    love_fa: "روابط آرام و طبیعت‌محور", love_en: "Calm, nature-centered relationships",
    career_fa: "فناوری، محیط‌زیست، هنر", career_en: "Technology, environment, art",
    money_fa: "هزینه بالا اما درآمد خوب", money_en: "High cost but good income",
    energy: "☽ Moon" },
  { name: "Singapore", fa: "سنگاپور", lat: 1.352, lon: 103.820,
    theme_fa: "نظم، ثروت، موفقیت",
    theme_en: "Order, wealth, success",
    love_fa: "روابط منظم و هدفمند", love_en: "Organized and purposeful relationships",
    career_fa: "مالیه، تجارت، فناوری", career_en: "Finance, trade, technology",
    money_fa: "یکی از بهترین محیط‌های مالی جهان", money_en: "One of the best financial environments in the world",
    energy: "♂ Mars/♄ Saturn" },
];
