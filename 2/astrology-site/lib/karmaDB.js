// ─── Karma & Soul Database ────────────────────────────────────────────────────
// Classical interpretations for: North/South Node, House 12, Saturn, Chiron, Draconic

export const NORTH_NODE_SIGNS = {
  Aries: {
    fa: {
      pastLife: "در زندگی‌های گذشته موجودی وابسته، مطیع و همیشه در حال سازش بودی. هویتت را فدای دیگران کردی و از تصمیم‌گیری مستقل می‌ترسیدی.",
      karma: "کارمای وابستگی بیش از حد به تأیید دیگران. درس نیاموختۀ خودمحوری سالم.",
      soulPath: "در این زندگی باید رهبری، جسارت و اراده شخصی را بیاموزی. مسیر روحت به سمت استقلال و اعتماد به نفس است.",
      lesson: "یاد بگیر که اول خودت را دوست داشته باشی. ترس از تنهایی را رها کن."
    },
    en: {
      pastLife: "In past lives you were dependent, submissive, always compromising. You sacrificed your identity for others and feared independent decisions.",
      karma: "Karma of excessive dependence on others' approval. Unlearned lesson of healthy self-focus.",
      soulPath: "This life calls you to learn leadership, courage, and personal will. Your soul path moves toward independence and self-confidence.",
      lesson: "Learn to love yourself first. Release the fear of being alone."
    }
  },
  Taurus: {
    fa: {
      pastLife: "زندگی‌های گذشته پر از بی‌ثباتی مادی، تغییرات ناگهانی و رها کردن همه چیز بود. به قدرت‌های ماورایی متکی بودی.",
      karma: "کارمای بی‌توجهی به دنیای مادی و جسم فیزیکی.",
      soulPath: "مسیر روحت به سمت ثبات، ارزش‌های مادی، لذت بردن از جسم و طبیعت است.",
      lesson: "یاد بگیر که به آرامی زندگی کنی، لذت‌های ساده را بچشی و برای آینده‌ات بسازی."
    },
    en: {
      pastLife: "Past lives were full of material instability, sudden changes and abandoning everything. You relied on supernatural powers.",
      karma: "Karma of neglecting the material world and physical body.",
      soulPath: "Your soul path moves toward stability, material values, enjoying the body and nature.",
      lesson: "Learn to live slowly, savor simple pleasures, and build for your future."
    }
  },
  Gemini: {
    fa: {
      pastLife: "درس‌دهنده‌ای خردمند بودی که حقیقت را در سکوت می‌جست. فلسفه و اعتقادات جامد داشتی.",
      karma: "کارمای بستن ذهن به یک نگرش واحد و ترس از کنجکاوی.",
      soulPath: "این زندگی برای یادگیری ارتباط، کنجکاوی ذهنی و پذیرش دوگانگی است.",
      lesson: "بپرس، بیاموز، شک کن. ذهنت را باز نگه‌دار."
    },
    en: {
      pastLife: "You were a wise teacher who sought truth in silence. You held rigid philosophies and beliefs.",
      karma: "Karma of closing the mind to one worldview and fear of curiosity.",
      soulPath: "This life is for learning communication, mental curiosity, and accepting duality.",
      lesson: "Question, learn, doubt. Keep your mind open."
    }
  },
  Cancer: {
    fa: {
      pastLife: "زندگی‌های گذشته در خدمت جامعه، حکومت یا اهداف بزرگ بود — اما خانه و خانواده را فراموش کردی.",
      karma: "کارمای سردی عاطفی و دوری از آسیب‌پذیری.",
      soulPath: "مسیر روحت به سمت عشق خانوادگی، مراقبت و احساسات عمیق است.",
      lesson: "اجازه بده دیگران از تو مراقبت کنند. آسیب‌پذیر بودن شجاعت است."
    },
    en: {
      pastLife: "Past lives were in service to society, government, or great goals — but you forgot home and family.",
      karma: "Karma of emotional coldness and avoidance of vulnerability.",
      soulPath: "Your soul path moves toward family love, nurturing, and deep emotions.",
      lesson: "Allow others to care for you. Being vulnerable is courage."
    }
  },
  Leo: {
    fa: {
      pastLife: "عضوی از جمع بودی، خود را در گروه گم کردی و از درخشیدن می‌ترسیدی.",
      karma: "کارمای پنهان کردن استعدادهای خلاقانه و نادیده گرفتن «خود» واقعی.",
      soulPath: "این زندگی برای درخشیدن، خلق کردن و ابراز وجود است.",
      lesson: "قلبت را به دنیا نشان بده. خلاقیتت هدیه‌ای است که باید به اشتراک بگذاری."
    },
    en: {
      pastLife: "You were part of a collective, lost yourself in the group, and feared shining.",
      karma: "Karma of hiding creative talents and ignoring the true self.",
      soulPath: "This life is for shining, creating, and self-expression.",
      lesson: "Show your heart to the world. Your creativity is a gift to share."
    }
  },
  Virgo: {
    fa: {
      pastLife: "هنرمندی رویایی بودی که از جزئیات عملی زندگی فرار می‌کرد. در توهم و ایده‌آل‌گرایی زندگی می‌کردی.",
      karma: "کارمای فرار از مسئولیت‌های روزمره و خدمت به دیگران.",
      soulPath: "مسیر روحت به سمت خدمت، تحلیل دقیق و کمال‌گرایی سالم است.",
      lesson: "در جزئیات خداوند را ببین. خدمت صادقانه روح را تعالی می‌دهد."
    },
    en: {
      pastLife: "You were a dreamy artist who fled practical life details. You lived in illusion and idealism.",
      karma: "Karma of escaping daily responsibilities and service to others.",
      soulPath: "Your soul path moves toward service, precise analysis, and healthy perfectionism.",
      lesson: "See the divine in details. Sincere service elevates the soul."
    }
  },
  Libra: {
    fa: {
      pastLife: "تنها جنگیدی، بر دیگران تسلط یافتی یا زندگی کاملاً خودمحورانه داشتی.",
      karma: "کارمای خودخواهی و بی‌توجهی به نیازهای دیگران.",
      soulPath: "این زندگی برای یادگیری شراکت، عدالت و تعادل در روابط است.",
      lesson: "زیبایی در تعادل است. هم خودت را ببین هم دیگری را."
    },
    en: {
      pastLife: "You fought alone, dominated others, or lived a completely self-centered life.",
      karma: "Karma of selfishness and disregard for others' needs.",
      soulPath: "This life is for learning partnership, justice, and balance in relationships.",
      lesson: "Beauty lies in balance. See both yourself and others."
    }
  },
  Scorpio: {
    fa: {
      pastLife: "در آسایش مادی زندگی کردی، از عمق احساسی می‌ترسیدی و سطحی می‌ماندی.",
      karma: "کارمای اجتناب از تحول و ترس از مرگ و تولد دوباره.",
      soulPath: "مسیر روحت به سمت عمق، تحول، قدرت پنهان و رمزهای هستی است.",
      lesson: "در تاریکی نترس. مرگ چیزی نیست جز تولدی دیگر."
    },
    en: {
      pastLife: "You lived in material comfort, feared emotional depth, and stayed surface-level.",
      karma: "Karma of avoiding transformation and fear of death and rebirth.",
      soulPath: "Your soul path moves toward depth, transformation, hidden power, and mysteries of existence.",
      lesson: "Don't fear the darkness. Death is nothing but another birth."
    }
  },
  Sagittarius: {
    fa: {
      pastLife: "در دام جزئیات و اطلاعات پراکنده بودی. ذهنت را با داده‌ها پر کردی اما معنای بزرگ را از دست دادی.",
      karma: "کارمای نگاه محدود و ترس از ایمان.",
      soulPath: "این زندگی برای یافتن فلسفه شخصی، سفر و جستجوی معنای بزرگ است.",
      lesson: "به چیزی بزرگ‌تر از خودت ایمان داشته باش."
    },
    en: {
      pastLife: "You were trapped in details and scattered information. You filled your mind with data but lost the bigger meaning.",
      karma: "Karma of narrow vision and fear of faith.",
      soulPath: "This life is for finding personal philosophy, travel, and seeking greater meaning.",
      lesson: "Believe in something larger than yourself."
    }
  },
  Capricorn: {
    fa: {
      pastLife: "در احساسات غرق بودی، به خانواده وابسته بودی و مسئولیت‌های دنیوی را نادیده می‌گرفتی.",
      karma: "کارمای فرار از مسئولیت اجتماعی و بلوغ.",
      soulPath: "مسیر روحت به سمت ساختن، رهبری و به دست گرفتن مسئولیت در دنیاست.",
      lesson: "پختگی و انضباط ابزار آزادی روح هستند."
    },
    en: {
      pastLife: "You were drowning in emotions, dependent on family, and ignored worldly responsibilities.",
      karma: "Karma of escaping social responsibility and maturity.",
      soulPath: "Your soul path moves toward building, leadership, and taking responsibility in the world.",
      lesson: "Maturity and discipline are tools of the soul's freedom."
    }
  },
  Aquarius: {
    fa: {
      pastLife: "در مرکز توجه بودی، قدرت شخصی را بیش از حد به کار گرفتی و فردگرایی کور داشتی.",
      karma: "کارمای غرور و جدایی از جمع.",
      soulPath: "این زندگی برای خدمت به بشریت، دوستی و پیوند با جمع است.",
      lesson: "تنها با هم می‌توانیم دنیا را تغییر دهیم."
    },
    en: {
      pastLife: "You were the center of attention, used personal power excessively, and had blind individualism.",
      karma: "Karma of pride and separation from the collective.",
      soulPath: "This life is for serving humanity, friendship, and connecting with the collective.",
      lesson: "Only together can we change the world."
    }
  },
  Pisces: {
    fa: {
      pastLife: "در دنیای مادی و تحلیل عقلانی محبوس بودی. از رازها و روحانیت می‌گریختی.",
      karma: "کارمای بی‌اعتنایی به ابعاد غیرمادی وجود.",
      soulPath: "مسیر روحت به سمت ایمان، عرفان، شفقت و اتصال به کل هستی است.",
      lesson: "رها شدن در دریای هستی، غرق شدن نیست — آزاد شدن است."
    },
    en: {
      pastLife: "You were imprisoned in the material world and rational analysis. You fled mysteries and spirituality.",
      karma: "Karma of ignoring the non-material dimensions of existence.",
      soulPath: "Your soul path moves toward faith, mysticism, compassion, and connection to the whole of existence.",
      lesson: "Surrendering to the ocean of existence is not drowning — it is liberation."
    }
  }
};

export const SOUTH_NODE_SIGNS = {
  Aries:       { fa: "استعداد ذاتی در رهبری و جسارت — اما باید از خودمحوری بیش از حد فاصله بگیری.", en: "Natural talent in leadership and courage — but must distance from excessive self-centeredness." },
  Taurus:      { fa: "ثبات و صبر طبیعی — اما باید از تنبلی و تعلق مادی رها شوی.", en: "Natural stability and patience — but must release laziness and material attachment." },
  Gemini:      { fa: "ذهن تیز و توانایی ارتباط — اما باید از پراکنده‌گویی و سطحی بودن دوری کنی.", en: "Sharp mind and communication ability — but must avoid scattered thinking and superficiality." },
  Cancer:      { fa: "مراقبت و شهود عاطفی — اما باید از وابستگی به گذشته و خانواده رها شوی.", en: "Caring and emotional intuition — but must release attachment to past and family." },
  Leo:         { fa: "خلاقیت و کاریزما — اما باید از نمایش و توجه‌طلبی فاصله بگیری.", en: "Creativity and charisma — but must distance from performance and attention-seeking." },
  Virgo:       { fa: "دقت و تحلیل — اما باید از کمال‌گرایی افراطی و نقد بیش از حد رها شوی.", en: "Precision and analysis — but must release extreme perfectionism and excessive criticism." },
  Libra:       { fa: "ذوق و توانایی در روابط — اما باید از ناتوانی در تصمیم‌گیری و تأیید‌طلبی دور شوی.", en: "Taste and relationship ability — but must move away from indecisiveness and approval-seeking." },
  Scorpio:     { fa: "عمق و قدرت شهودی — اما باید از کنترل‌گری و انتقام‌جویی رها شوی.", en: "Depth and intuitive power — but must release control and revenge-seeking." },
  Sagittarius: { fa: "ایمان و بینش گسترده — اما باید از افراط در آزادی و بی‌مسئولیتی دور شوی.", en: "Faith and broad vision — but must move away from excess freedom and irresponsibility." },
  Capricorn:   { fa: "انضباط و ساختار — اما باید از سردی عاطفی و کنترل بیش از حد رها شوی.", en: "Discipline and structure — but must release emotional coldness and excessive control." },
  Aquarius:    { fa: "نوآوری و استقلال — اما باید از بریدن از احساسات و سردی در روابط دور شوی.", en: "Innovation and independence — but must move away from detachment from emotions and coldness in relationships." },
  Pisces:      { fa: "شهود و همدلی — اما باید از فرار از واقعیت و قربانی بودن رها شوی.", en: "Intuition and empathy — but must release escapism and victimhood." }
};

export const CHIRON_SIGNS = {
  Aries:       { fa: { wound: "زخم هویت — احساس می‌کنی حق نداری وجود داشته باشی یا رهبری کنی.", healing: "شفا از طریق پذیرش خود و ابراز وجود جسورانه." }, en: { wound: "Identity wound — feeling you have no right to exist or lead.", healing: "Healing through self-acceptance and courageous self-expression." } },
  Taurus:      { fa: { wound: "زخم ارزشمندی — احساس بی‌ارزشی مادی یا جسمی.", healing: "شفا از طریق لذت بردن از جسم و ایجاد امنیت مادی." }, en: { wound: "Worth wound — feeling materially or physically worthless.", healing: "Healing through enjoying the body and creating material security." } },
  Gemini:      { fa: { wound: "زخم ارتباط — ترس از اینکه صدایت شنیده نشود.", healing: "شفا از طریق نوشتن، صحبت کردن و بیان خلاقانه." }, en: { wound: "Communication wound — fear of your voice not being heard.", healing: "Healing through writing, speaking, and creative expression." } },
  Cancer:      { fa: { wound: "زخم مادر و امنیت — احساس بی‌خانه‌مانی یا نبود مراقبت.", healing: "شفا از طریق ایجاد خانه درونی و مراقبت از دیگران." }, en: { wound: "Mother and security wound — feeling homeless or uncared for.", healing: "Healing through creating an inner home and caring for others." } },
  Leo:         { fa: { wound: "زخم خلاقیت — ترس از دیده شدن یا قضاوت شدن.", healing: "شفا از طریق درخشیدن بدون ترس از قضاوت." }, en: { wound: "Creativity wound — fear of being seen or judged.", healing: "Healing through shining without fear of judgment." } },
  Virgo:       { fa: { wound: "زخم کمال — احساس ناکافی بودن و نقص دائمی.", healing: "شفا از طریق پذیرش کمال در ناکمالی." }, en: { wound: "Perfection wound — feeling perpetually inadequate and flawed.", healing: "Healing through accepting perfection in imperfection." } },
  Libra:       { fa: { wound: "زخم روابط — ترس از طرد شدن یا تنها ماندن.", healing: "شفا از طریق روابط متعادل و احترام به خود." }, en: { wound: "Relationship wound — fear of rejection or being alone.", healing: "Healing through balanced relationships and self-respect." } },
  Scorpio:     { fa: { wound: "زخم قدرت — تجربه خیانت عمیق یا سوء استفاده از قدرت.", healing: "شفا از طریق بازیابی قدرت درونی و اعتماد دوباره." }, en: { wound: "Power wound — experiencing deep betrayal or power abuse.", healing: "Healing through reclaiming inner power and trusting again." } },
  Sagittarius: { fa: { wound: "زخم معنا — احساس پوچی یا بی‌هدفی.", healing: "شفا از طریق یافتن فلسفه شخصی و هدف روحانی." }, en: { wound: "Meaning wound — feeling emptiness or purposelessness.", healing: "Healing through finding personal philosophy and spiritual purpose." } },
  Capricorn:   { fa: { wound: "زخم پدر و اقتدار — احساس شکست در چشمان جامعه.", healing: "شفا از طریق تعریف موفقیت بر اساس ارزش‌های شخصی." }, en: { wound: "Father and authority wound — feeling failure in society's eyes.", healing: "Healing through defining success by personal values." } },
  Aquarius:    { fa: { wound: "زخم تعلق — احساس بیگانگی از جمع و متفاوت بودن.", healing: "شفا از طریق پذیرش تفاوت به عنوان هدیه." }, en: { wound: "Belonging wound — feeling alienated from the collective and different.", healing: "Healing through accepting difference as a gift." } },
  Pisces:      { fa: { wound: "زخم روح — احساس جدایی از خداوند یا منبع هستی.", healing: "شفا از طریق تسلیم و اعتماد به جریان الهی." }, en: { wound: "Soul wound — feeling separated from God or the source of existence.", healing: "Healing through surrender and trust in the divine flow." } }
};

export const SATURN_SIGNS = {
  Aries:       { fa: { lesson: "یادگیری عمل بدون تکانه — جسارت متعادل.", karma: "کارمای عجله و خشم کنترل نشده از زندگی‌های گذشته." }, en: { lesson: "Learning action without impulse — balanced courage.", karma: "Karma of haste and uncontrolled anger from past lives." } },
  Taurus:      { fa: { lesson: "ایجاد امنیت مادی از طریق صبر و تلاش مداوم.", karma: "کارمای اسراف و وابستگی به دارایی‌های دیگران." }, en: { lesson: "Creating material security through patience and consistent effort.", karma: "Karma of extravagance and dependence on others' resources." } },
  Gemini:      { fa: { lesson: "یادگیری ارتباط عمیق و متفکرانه.", karma: "کارمای دروغ و استفاده از کلام برای فریب." }, en: { lesson: "Learning deep and thoughtful communication.", karma: "Karma of lying and using words for deception." } },
  Cancer:      { fa: { lesson: "ایجاد امنیت عاطفی از درون، نه از دیگران.", karma: "کارمای خودخواهی عاطفی یا سردی در خانواده." }, en: { lesson: "Creating emotional security from within, not from others.", karma: "Karma of emotional selfishness or coldness in family." } },
  Leo:         { fa: { lesson: "رهبری از قلب، نه از ترس.",karma: "کارمای سوء استفاده از قدرت و خودنمایی." }, en: { lesson: "Leading from the heart, not from fear.", karma: "Karma of power abuse and showing off." } },
  Virgo:       { fa: { lesson: "خدمت واقعی بدون نقد و انتقاد بیش از حد.", karma: "کارمای قضاوت و نقد بیش از حد دیگران." }, en: { lesson: "True service without excessive criticism.", karma: "Karma of judging and over-criticizing others." } },
  Libra:       { fa: { lesson: "ایجاد روابط عادلانه از طریق صداقت.", karma: "کارمای بی‌عدالتی در روابط و ازدواج." }, en: { lesson: "Creating fair relationships through honesty.", karma: "Karma of injustice in relationships and marriage." } },
  Scorpio:     { fa: { lesson: "استفاده از قدرت برای شفا، نه کنترل.", karma: "کارمای دستکاری، خیانت و استفاده از قدرت پنهان." }, en: { lesson: "Using power for healing, not control.", karma: "Karma of manipulation, betrayal, and using hidden power." } },
  Sagittarius: { fa: { lesson: "مسئولیت‌پذیری در برابر باورها و کلام.", karma: "کارمای تعصب مذهبی یا اشاعه باورهای نادرست." }, en: { lesson: "Responsibility toward beliefs and words.", karma: "Karma of religious fanaticism or spreading false beliefs." } },
  Capricorn:   { fa: { lesson: "رهبری با یکپارچگی، نه ترس.", karma: "کارمای استبداد، کنترل‌گری و سردی." }, en: { lesson: "Leadership with integrity, not fear.", karma: "Karma of tyranny, control, and coldness." } },
  Aquarius:    { fa: { lesson: "خدمت به جمع با حفظ هویت شخصی.", karma: "کارمای انزوا و طرد اجتماعی." }, en: { lesson: "Serving the collective while maintaining personal identity.", karma: "Karma of isolation and social rejection." } },
  Pisces:      { fa: { lesson: "ایجاد مرز بین عشق و از دست دادن خود.", karma: "کارمای فداکاری ناسالم و خود را قربانی کردن." }, en: { lesson: "Creating boundary between love and losing self.", karma: "Karma of unhealthy sacrifice and victimhood." } }
};

export const HOUSE_12_PLANETS = {
  Sun:     { fa: { meaning: "خورشید در خانه ۱۲: روح برای شناخت خود نه از طریق جهان، بلکه از طریق انزوا و درون‌نگری آمده.", pastLife: "در زندگی قبل رهبر یا چهره‌ای برجسته بودی که از قدرت سوء استفاده کرد." }, en: { meaning: "Sun in House 12: The soul came to know itself not through the world, but through solitude and introspection.", pastLife: "In the previous life you were a leader or prominent figure who misused power." } },
  Moon:    { fa: { meaning: "ماه در خانه ۱۲: احساسات عمیقی داری که مدفون شده‌اند. مادر یا زنانه‌ات زخم‌خورده است.", pastLife: "در زندگی قبل احساساتت را پنهان کردی تا دیگران را محافظت کنی." }, en: { meaning: "Moon in House 12: You have deep buried emotions. Your mother or feminine is wounded.", pastLife: "In past life you hid your emotions to protect others." } },
  Mercury: { fa: { meaning: "عطارد در خانه ۱۲: ذهن به رازها و لایه‌های پنهان واقعیت علاقه دارد.", pastLife: "در زندگی قبل دانشی پنهان داشتی — جادوگر، کاهن یا نگهبان رازها بودی." }, en: { meaning: "Mercury in House 12: Mind is drawn to secrets and hidden layers of reality.", pastLife: "In past life you held hidden knowledge — a magician, priest, or keeper of secrets." } },
  Venus:   { fa: { meaning: "زهره در خانه ۱۲: عشق پنهان، از دست دادن محبوب یا عشق‌های ممنوع کارما می‌سازند.", pastLife: "در زندگی قبل عشق یا هنری را رها کردی یا ممنوع شد." }, en: { meaning: "Venus in House 12: Hidden love, loss of beloved, or forbidden loves create karma.", pastLife: "In past life you abandoned or were forbidden from a love or art." } },
  Mars:    { fa: { meaning: "مریخ در خانه ۱۲: خشم پنهان شده است. انرژی در پس‌زمینه می‌جوشد.", pastLife: "در زندگی قبل جنگجو، سرباز یا کسی بودی که آسیب رساند." }, en: { meaning: "Mars in House 12: Anger has been hidden. Energy boils in the background.", pastLife: "In past life you were a warrior, soldier, or someone who caused harm." } },
  Jupiter: { fa: { meaning: "مشتری در خانه ۱۲: روح از طریق ایمان پنهان و رشد روحانی شکوفا می‌شود.", pastLife: "در زندگی قبل معلم معنوی یا راهب بودی." }, en: { meaning: "Jupiter in House 12: Soul flourishes through hidden faith and spiritual growth.", pastLife: "In past life you were a spiritual teacher or monk." } },
  Saturn:  { fa: { meaning: "زحل در خانه ۱۲: محدودیت‌های پنهان از زندگی‌های گذشته. ترس‌های عمیق بدون دلیل آشکار.", pastLife: "در زندگی قبل در زندان، تبعید یا محدودیت شدید بودی." }, en: { meaning: "Saturn in House 12: Hidden limitations from past lives. Deep fears without apparent reason.", pastLife: "In past life you were in prison, exile, or severe restriction." } },
  Uranus:  { fa: { meaning: "اورانوس در خانه ۱۲: انقلابی پنهان هستی. جرقه‌های بیداری روحانی ناگهانی.", pastLife: "در زندگی قبل انقلابگر یا کسی بودی که نظم موجود را زیر سؤال برد." }, en: { meaning: "Uranus in House 12: You are a hidden revolutionary. Flashes of sudden spiritual awakening.", pastLife: "In past life you were a revolutionary or someone who questioned existing order." } },
  Neptune: { fa: { meaning: "نپتون در خانه ۱۲: اتصال عمیق به ناخودآگاه جمعی و دنیاهای غیرمادی.", pastLife: "در زندگی قبل صوفی، شاعر عارف یا روح‌بین بودی." }, en: { meaning: "Neptune in House 12: Deep connection to collective unconscious and non-material worlds.", pastLife: "In past life you were a mystic, poet-sage, or clairvoyant." } },
  Pluto:   { fa: { meaning: "پلوتون در خانه ۱۲: تحول از طریق مواجهه با تاریک‌ترین لایه‌های وجود.", pastLife: "در زندگی قبل با مرگ، قدرت پنهان یا رازهای سیاه سروکار داشتی." }, en: { meaning: "Pluto in House 12: Transformation through facing the darkest layers of existence.", pastLife: "In past life you dealt with death, hidden power, or dark secrets." } }
};

export const KARMIC_ASPECTS = {
  "Saturn-North Node": {
    fa: "زحل بر گره قمری شمالی: مسیر روحت با درس‌های سنگین زحلی گره خورده. مسئولیت‌پذیری کلید تکامل روح توست.",
    en: "Saturn conjunct/aspecting North Node: Your soul path is tied to heavy Saturnian lessons. Responsibility is the key to your soul's evolution."
  },
  "Pluto-North Node": {
    fa: "پلوتون بر گره قمری: تحول رادیکال شرط پیشروی روح توست. از تاریکی نترس.",
    en: "Pluto aspecting North Node: Radical transformation is the condition for your soul's progress. Don't fear the darkness."
  },
  "Saturn-Chiron": {
    fa: "زحل و کایرون: زخم‌های قدیمی ساختار زندگیت را شکل داده‌اند. شفا از طریق پذیرش محدودیت‌ها.",
    en: "Saturn and Chiron: Old wounds have shaped your life's structure. Healing comes through accepting limitations."
  },
  "Neptune-South Node": {
    fa: "نپتون بر گره قمری جنوبی: در زندگی‌های قبل در توهم، فداکاری یا فرار از واقعیت زیستی.",
    en: "Neptune on South Node: In past lives you lived in illusion, sacrifice, or escape from reality."
  }
};

// Soul path timeline milestones based on progressions and major transits
export const SOUL_MILESTONES = [
  { age: 7,  fa: "اول پیشروی قمری — اولین تحول هویت احساسی", en: "First lunar progression — first transformation of emotional identity" },
  { age: 12, fa: "مشتری به خانه اول — بازگشت به خود واقعی", en: "Jupiter return — return to true self" },
  { age: 21, fa: "اول بازگشت اورانوسی (مربع) — بیداری هویت مستقل", en: "First Uranus square — awakening of independent identity" },
  { age: 27, fa: "بازگشت زحل — اول محاکمه روح و مسئولیت کارمیک", en: "Saturn return — first soul reckoning and karmic responsibility" },
  { age: 29, fa: "پیشروی قمری دوم — تحول عمیق احساسی و خانوادگی", en: "Second lunar progression — deep emotional and family transformation" },
  { age: 38, fa: "مقابله اورانوسی — بحران میانسالی و بازتعریف هدف روح", en: "Uranus opposition — midlife crisis and redefinition of soul purpose" },
  { age: 42, fa: "نپتون مربع نپتون — بیداری روحانی و زیر سؤال بردن ایمان", en: "Neptune square Neptune — spiritual awakening and questioning of faith" },
  { age: 49, fa: "کایرون ریترن — بازگشت به زخم اولیه برای شفای نهایی", en: "Chiron return — return to original wound for final healing" },
  { age: 54, fa: "دوم بازگشت زحل — پختگی روح و درک عمیق‌تر کارما", en: "Second Saturn return — soul's maturity and deeper understanding of karma" },
  { age: 84, fa: "بازگشت اورانوسی — تکمیل چرخه آزادی و انقلاب روح", en: "Uranus return — completion of the cycle of freedom and soul revolution" }
];
