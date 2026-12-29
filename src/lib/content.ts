export type Locale = "fa" | "en";
export type Section = "about" | "experiences" | "destinations" | "portfolio";

export const SECTIONS: Section[] = [
  "about",
  "experiences",
  "destinations",
  "portfolio",
];

export const WHATSAPP = "98XXXXXXXXXX"; // Replace with the real number

type Card = { title: string; text: string };

export type Dict = {
  nav: Record<Section | "contact" | "home", string>;
  tag: string;
  hero: string;
  cta: string;
  more: string;
  next: string;
  sub: string;
  p2: string;
  i1: string;
  i2: string;
  l1: string;
  l2: string;
  pt: string;
  qh: string;
  q: string;
  qn: string;
  pb: string;

  sec: Record<
    Section,
    {
      title: string;
      text: string;
      words: [string, string];
      cards: Card[];
    }
  >;

  form: {
    name: string;
    type: string;
    place: string;
    date: string;
    guests: string;
    send: string;
    options: string[];
  };

  contact: {
    title: string;
    text: string;
  };

  services: {
    title: string;
    text: string;
    groups: {
      en: string;
      title: string;
      items: string[];
    }[];
  };

  about: {
    title: string;
    tagline: string;
    storyTitle: string;
    storyText: string[];
    meaning: string;
    meaningSub: string;
    quote: string;
    quoteSub: string;
    stepsTitle: string;
    steps: Card[];
    ctaTitle: string;
    ctaText: string;
  };
};

export const DICT: Record<Locale, Dict> = {
  // ==========================================
  // PERSIAN
  // ==========================================
  fa: {
    nav: {
      home: "خانه",
      about: "درباره ما",
      experiences: "خدمات",
      destinations: "مقاصد",
      portfolio: "نمونه‌کارها",
      contact: "تماس",
    },

    tag: "تشریفات لوکس عروسی و مراسم",
    hero: "جشنی که شایسته‌ی لحظه‌های شماست؛ از ایران تا استانبول، ازمیر و قبرس شمالی.",
    cta: "درخواست مشاوره",
    more: "مشاهده‌ی بیشتر",
    next: "صفحه‌ی بعد",
    sub: "لحظه‌هایی برای احساس کردن، نه فقط دیدن",
    p2: "هر جزئیات با دقت و ذوق طراحی می‌شود تا مراسم شما همان‌قدر که زیباست، دل‌نشین هم باشد.",
    i1: "برای کسانی که به جشن‌های اصیل، گردهمایی‌های سنجیده و طراحی‌ای باور دارند که همان‌قدر که زیباست، دل‌نشین هم هست.",
    i2: "رویکردی مبتنی بر تجربه برای برنامه‌ریزی عروسی و مراسم، ریشه‌دار در داستان، سبک و طراحی آگاهانه. ژیوار در ایران، ترکیه و قبرس شمالی مراسم‌هایی لوکس و باوقار می‌آفریند.",
    l1: "جشن‌های اصیل",
    l2: "گردهمایی‌های سنجیده",
    pt: "جشن‌هایی که ساخته‌ایم",
    qh: "چشم‌انداز",
    q: "ژیوار یکی از خلاق‌ترین و دقیق‌ترین مجموعه‌هایی بود که تا امروز با آن همکاری کرده‌ام.",
    qn: "نام مشتری",
    pb: "مشاهده‌ی نمونه‌کارها",

    sec: {
      about: {
        title: "درباره‌ی ژیوار",
        text: "ژیوار با نگاهی دقیق به جزئیات و درک اهمیت لحظه‌های خاص، هر مراسم را به تجربه‌ای ماندگار تبدیل می‌کند.",
        words: ["جشن", "زندگی"],
        cards: [
          {
            title: "نگاه ژیوار",
            text: "ما باور داریم هر جشن باید بازتابی از داستان و هویت میزبان آن باشد.",
          },
          {
            title: "فلسفه‌ی ما",
            text: "توجه به جزئیات، درک سلیقه‌ی شما و خلق تجربه‌ای که در خاطر می‌ماند.",
          },
        ],
      },

      experiences: {
        title: "خدمات",
        text: "عروسی، تولد، ایونت و هر مراسمی که به پذیرایی یا دکور نیاز دارد؛ کامل یا جداگانه.",
        words: ["طراحی", "طعم"],
        cards: [
          {
            title: "عروسی",
            text: "طراحی و اجرای کامل مراسم عقد و عروسی.",
          },
          {
            title: "تولد و ایونت",
            text: "جشن‌های خصوصی و رویدادهای ویژه.",
          },
          {
            title: "دکور",
            text: "طراحی و اجرای دکور به‌صورت مستقل.",
          },
          {
            title: "پذیرایی",
            text: "منوی خاص و خوردنی‌های متفاوت، به‌صورت مستقل.",
          },
        ],
      },

      destinations: {
        title: "مقاصد",
        text: "فعالیت در سراسر ایران، استانبول و ازمیر و قبرس شمالی؛ با باغ‌ها و مکان‌های منتخب.",
        words: ["سفر", "مکان"],
        cards: [
          {
            title: "ایران",
            text: "همه‌ی شهرها و باغ‌های منتخب.",
          },
          {
            title: "استانبول و ازمیر",
            text: "عروسی در ترکیه با هماهنگی کامل.",
          },
          {
            title: "قبرس شمالی",
            text: "جشن‌هایی در کنار دریا.",
          },
        ],
      },

      portfolio: {
        title: "نمونه‌کارها",
        text: "مراسم‌هایی که ساخته‌ایم؛ هر کدام با داستان و جزئیات خودش.",
        words: ["قاب", "خاطره"],
        cards: [],
      },
    },

    form: {
      name: "نام",
      type: "نوع مراسم",
      place: "مکان",
      date: "تاریخ تقریبی",
      guests: "تعداد مهمان",
      send: "ارسال در واتساپ",
      options: ["عروسی", "تولد", "ایونت", "دکور", "پذیرایی"],
    },

    contact: {
      title: "ارتباط با ما",
      text: "برای مشاوره، فرم را پر کنید؛ پیام آماده در واتساپ باز می‌شود.",
    },

    services: {
      title: "خدمات ژیوار",
      text: "از طراحی و برنامه‌ریزی تا اجرا و پذیرایی؛ هر جزئیات با دقت و متناسب با سبک مراسم شما شکل می‌گیرد.",
      groups: [
        {
          en: "Weddings, Engagements & Bale Boroon",
          title: "عروسی، نامزدی و بله‌برون",
          items: [
            "طراحی و اجرای مراسم عقد و عروسی",
            "برگزاری مراسم نامزدی و بله‌برون",
            "مدیریت و اجرای کامل مراسم",
          ],
        },
        {
          en: "Birthdays & Private Parties",
          title: "تولد، مهمانی و جشن‌های خصوصی",
          items: [
            "برگزاری جشن تولد و سالگرد",
            "مهمانی‌های خصوصی و خانوادگی",
            "جشن‌های ویژه و مناسبت‌های خاص",
          ],
        },
        {
          en: "Events",
          title: "ایونت",
          items: [
            "طراحی و اجرای انواع ایونت",
            "برگزاری رویدادها و گردهمایی‌ها",
            "هماهنگی و مدیریت کامل مراحل اجرا",
          ],
        },
        {
          en: "Event Design & Decor",
          title: "طراحی و دکور مراسم",
          items: [
            "طراحی فضای مراسم و چیدمان",
            "گل‌آرایی و طراحی میزها",
            "اجرای دکور به‌صورت مستقل",
          ],
        },
        {
          en: "Catering & Hospitality",
          title: "پذیرایی و کترینگ",
          items: [
            "طراحی منوی پذیرایی",
            "سرو غذا و نوشیدنی",
            "میزهای پذیرایی و فینگرفود",
          ],
        },
        {
          en: "Entertainment & Music",
          title: "سرگرمی و موسیقی",
          items: [
            "هماهنگی موسیقی زنده و DJ",
            "برنامه‌های سرگرمی و اجرای هنری",
            "طراحی فضای موسیقی و سرگرمی",
          ],
        },
        {
          en: "Planning & Coordination",
          title: "برنامه‌ریزی و هماهنگی",
          items: [
            "برنامه‌ریزی و مدیریت جزئیات مراسم",
            "هماهنگی تأمین‌کنندگان و عوامل اجرایی",
            "نظارت بر روند اجرا تا پایان مراسم",
          ],
        },
      ],
    },

    about: {
      title: "درباره‌ی ژیوار",
      tagline: "هر جشن، روایتی تازه از زندگی",
      storyTitle: "داستان ژیوار",
      storyText: [
        "ژیوار در سال ۱۳۹۳ با نگاهی متفاوت به دنیای مراسم و جشن‌ها شکل گرفت؛ با این باور که هر جشن، بازتابی از داستان، سلیقه و لحظه‌های منحصربه‌فرد میزبان آن است.",
        "نام ژیوار، واژه‌ای کردی به معنای «زندگی» و «زندگیِ نو» است؛ مفهومی که به نگاه ما به هر آغاز تازه و هر خاطره ماندگار معنا می‌بخشد.",
        "ما در ژیوار، هر مراسم را تجربه‌ای مستقل می‌دانیم؛ تجربه‌ای که با شناخت داستان و سلیقه میزبان شکل می‌گیرد و در هر جزئیات، هویت او را بازتاب می‌دهد.",
      ],
      meaning: "ژیوار",
      meaningSub: "زندگی · زندگیِ نو",
      quote: "در ژیوار، شما یک خاطره با خودتان می‌برید.",
      quoteSub: "ارزش یک جشن، تنها به آنچه دیده می‌شود نیست؛ به احساسی است که در دل‌ها باقی می‌ماند.",

      stepsTitle: "از نخستین گفت‌وگو تا آخرین لحظه، همراه شما هستیم",
      steps: [
        {
          title: "شنیدن و شناختن",
          text: "پیش از هر چیز، داستان، سلیقه و انتظارات شما را می‌شنویم تا درک روشنی از آنچه در ذهن دارید به دست آوریم.",
        },
        {
          title: "شکل‌دادن به چشم‌انداز",
          text: "خواسته‌ها و ایده‌های شما را به طرحی منسجم تبدیل می‌کنیم؛ طرحی که بازتابی از سلیقه و هویت شما باشد.",
        },
        {
          title: "هماهنگی و نظارت",
          text: "تمام جزئیات و عوامل اجرایی را هماهنگ می‌کنیم تا هر بخش در زمان مناسب و با دقت پیش برود.",
        },
        {
          title: "حضور در لحظه",
          text: "در تمام مسیر اجرا همراه شما هستیم تا بدون دغدغه، از جشن خود لذت ببرید و لحظه‌هایی ماندگار بسازید.",
        },
      ],

      ctaTitle: "بیایید جشن شما را بسازیم",
      ctaText: "رؤیای شما، با دقت و ذوق به واقعیت.",
    },
  },

  // ==========================================
  // ENGLISH
  // ==========================================
  en: {
    nav: {
      home: "Home",
      about: "About",
      experiences: "Experiences",
      destinations: "Destinations",
      portfolio: "Portfolio",
      contact: "Contact",
    },

    tag: "Luxury Wedding & Event Planning",
    hero: "Celebrations worthy of your moments, from Iran to Istanbul, Izmir and Northern Cyprus.",
    cta: "Request a consultation",
    more: "Discover more",
    next: "Next page",
    sub: "Moments made to be felt, not just seen",
    p2: "Every detail is composed with care, so your celebration feels as good as it looks.",
    i1: "For those who believe in authentic celebrations, considered gatherings, and design that feels as good as it looks.",
    i2: "An experience-first approach to wedding and event planning, rooted in story, style and intentional design. We curate boutique luxury occasions across Iran, Türkiye and Northern Cyprus.",
    l1: "Authentic Celebrations",
    l2: "Considered Gatherings",
    pt: "Stories we’ve told",
    qh: "Visionary",
    q: "Jivar is one of the most visionary and detail-obsessed planners we’ve had the pleasure of working with.",
    qn: "Client Name",
    pb: "View Portfolio",

    sec: {
      about: {
        title: "About Jivar",
        text: "With a thoughtful approach to detail and an understanding of what makes each moment meaningful, Jivar turns celebrations into lasting experiences.",
        words: ["Celebration", "Life"],
        cards: [
          {
            title: "The Jivar Approach",
            text: "We believe every celebration should reflect the story and identity of its host.",
          },
          {
            title: "Our Philosophy",
            text: "Understanding your style, caring for every detail and creating experiences that stay with you.",
          },
        ],
      },

      experiences: {
        title: "Experiences",
        text: "Weddings, birthdays, events, and any occasion needing catering or décor, together or separately.",
        words: ["Design", "Taste"],
        cards: [
          {
            title: "Weddings",
            text: "Full design and production of ceremonies and receptions.",
          },
          {
            title: "Birthdays & Events",
            text: "Private parties and special occasions.",
          },
          {
            title: "Décor",
            text: "Stand-alone décor design and installation.",
          },
          {
            title: "Catering",
            text: "Distinctive menus, offered on their own.",
          },
        ],
      },

      destinations: {
        title: "Destinations",
        text: "Across Iran, Istanbul, Izmir and Northern Cyprus, with hand-picked gardens and venues.",
        words: ["Travel", "Places"],
        cards: [
          {
            title: "Iran",
            text: "Every city, with selected gardens.",
          },
          {
            title: "Istanbul & Izmir",
            text: "Weddings in Türkiye, fully coordinated.",
          },
          {
            title: "Northern Cyprus",
            text: "Seaside celebrations.",
          },
        ],
      },

      portfolio: {
        title: "Portfolio",
        text: "Celebrations we’ve created, each with its own story and details.",
        words: ["Frames", "Memories"],
        cards: [],
      },
    },

    form: {
      name: "Name",
      type: "Occasion",
      place: "Location",
      date: "Approximate date",
      guests: "Guests",
      send: "Send via WhatsApp",
      options: ["Wedding", "Birthday", "Event", "Décor", "Catering"],
    },

    contact: {
      title: "Contact",
      text: "Fill in the form and a ready message opens in WhatsApp.",
    },

    services: {
      title: "Jivar Services",
      text: "From planning and design to production and hospitality, every detail is thoughtfully shaped around your celebration.",
      groups: [
        {
          en: "Weddings, Engagements & Bale Boroon",
          title: "Weddings, Engagements & Bale Boroon",
          items: [
            "Wedding and marriage ceremony planning",
            "Engagement and Bale Boroon celebrations",
            "Complete ceremony planning and production",
          ],
        },
        {
          en: "Birthdays & Private Parties",
          title: "Birthdays & Private Parties",
          items: [
            "Birthday and anniversary celebrations",
            "Private and family gatherings",
            "Special occasions and private celebrations",
          ],
        },
        {
          en: "Events",
          title: "Events",
          items: [
            "Event concept, planning and production",
            "Event gatherings and special occasions",
            "Full coordination and on-site management",
          ],
        },
        {
          en: "Event Design & Decor",
          title: "Event Design & Décor",
          items: [
            "Event styling and spatial design",
            "Floral arrangements and table styling",
            "Stand-alone décor design and installation",
          ],
        },
        {
          en: "Catering & Hospitality",
          title: "Catering & Hospitality",
          items: [
            "Customized catering menus",
            "Food and beverage service",
            "Reception tables and finger food",
          ],
        },
        {
          en: "Entertainment & Music",
          title: "Entertainment & Music",
          items: [
            "Live music and DJ arrangements",
            "Entertainment and artistic performances",
            "Music and entertainment production",
          ],
        },
        {
          en: "Planning & Coordination",
          title: "Planning & Coordination",
          items: [
            "Detailed event planning and management",
            "Vendor and production team coordination",
            "On-site supervision throughout the event",
          ],
        },
      ],
    },

    about: {
      title: "About Jivar",
      tagline: "Every celebration, a new story",
      storyTitle: "Our Story",
      storyText: [
        "Jivar was founded in 2014 (1393) with a different perspective on celebrations: the belief that every occasion should reflect the story, taste and individuality of its host.",
        "Jivar is a Kurdish word meaning “life” and “a new life” — a concept that gives meaning to every new beginning and every lasting memory.",
        "We see each celebration as its own story, shaped around the people behind it. By understanding your vision and personal style, we create an experience that feels distinctly yours.",
      ],
      meaning: "JIVAR",
      meaningSub: "Life · A new life",
      quote: "With Jivar, you take a memory home.",
      quoteSub: "A celebration is measured not only by what is seen, but by the feeling that remains long after it ends.",

      stepsTitle: "By your side from the first conversation to the final moment",
      steps: [
        {
          title: "Listen & Understand",
          text: "We begin by listening to your story, style and expectations, gaining a clear understanding of the experience you envision.",
        },
        {
          title: "Shape the Vision",
          text: "We turn your ideas and wishes into a cohesive plan that reflects your personal style and identity.",
        },
        {
          title: "Coordinate & Oversee",
          text: "We coordinate every detail and every contributor, ensuring each element comes together seamlessly and on time.",
        },
        {
          title: "Be Present in the Moment",
          text: "We stay by your side throughout the celebration, so you can relax, enjoy your day and create lasting memories.",
        },
      ],

      ctaTitle: "Let’s create your celebration",
      ctaText: "Your vision, thoughtfully brought to life.",
    },
  },
};