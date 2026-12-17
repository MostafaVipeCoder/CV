import type { SiteContent } from './types';

/**
 * Built-in content. The dashboard (/#/admin) overrides this with whatever
 * is saved in Supabase, or in this browser when Supabase is unavailable.
 */
export const defaultContent: SiteContent = {
  version: 2,
  profile: {
    name: { en: 'Abdullah Shaban', ar: 'عبدالله شعبان' },
    role: { en: 'Programs & Operations · Trainer & MSME Mentor', ar: 'البرامج والعمليات · مدرّب ومرشد للمشروعات الصغيرة' },
    headline: {
      en: 'I turn messy operations into [clear, simple systems] — and teach teams to own them.',
      ar: 'أحوّل العمليات المعقّدة إلى [أنظمة واضحة وبسيطة] — وأعلّم الفرق كيف تديرها بنفسها.',
    },
    intro: {
      en: 'For 8 years I have worked in Upper Egypt’s entrepreneurship ecosystem: I design and run entrepreneurship programs, mentor small businesses, and build the tools and data workflows behind them.',
      ar: 'من 8 سنين وأنا أعمل في منظومة ريادة الأعمال في صعيد مصر: أصمّم برامج ريادة الأعمال وأديرها، وأرشد المشروعات الصغيرة، وأبني الأدوات ومسارات البيانات التي تقوم عليها.',
    },
    about: {
      en: [
        'I believe personal development is the foundation of business development. Every system I build starts with understanding — of the people, the process, and the numbers.',
        'My work bridges traditional operations and modern AI: I design tools that remove repetitive work, surface the right data, and make decisions easier to explain.',
        'Teaching is part of the delivery. A tool nobody understands is a tool nobody uses — so I document, train, and simplify until the answer is obvious.',
      ],
      ar: [
        'أؤمن أن التطوير الشخصي هو أساس تطوير الأعمال. كل نظام أبنيه يبدأ بالفهم: فهم الناس، والعملية، والأرقام.',
        'عملي يربط بين العمليات التقليدية والذكاء الاصطناعي الحديث: أصمم أدوات تزيل العمل المتكرر، وتُظهر البيانات الصحيحة، وتجعل القرارات أسهل في الشرح.',
        'التعليم جزء من التسليم. الأداة التي لا يفهمها أحد لا يستخدمها أحد، لذلك أوثّق وأدرّب وأبسّط حتى تصبح الإجابة واضحة.',
      ],
    },
    philosophy: {
      en: 'Continuous learning is the ultimate key to survival and evolution.',
      ar: 'التعلّم المستمر هو المفتاح الحقيقي للبقاء والتطوّر.',
    },
    location: { en: 'Minya, Egypt', ar: 'المنيا، مصر' },
    availability: {
      en: 'Open to consulting & training engagements',
      ar: 'متاح لمشاريع الاستشارات والتدريب',
    },
    photo: '/assets/abdullah.png',
    email: 'abdullah.shaban165@gmail.com',
    phone: '+20 112 049 2320',
    linkedin: 'https://www.linkedin.com/in/abdullah-shaban-fouad/',
    cvUrl: '/assets/Abdullah_Shaban_CV.pdf',
  },
  stats: [
    { id: 's1', value: { en: '8 yrs', ar: '8 سنوات' }, label: { en: 'in the startup ecosystem', ar: 'في منظومة ريادة الأعمال' } },
    { id: 's2', value: { en: '45', ar: '45' }, label: { en: 'startups in Founder Camp', ar: 'شركة ناشئة في Founder Camp' } },
    { id: 's3', value: { en: '80+', ar: '+80' }, label: { en: 'founders trained', ar: 'رائد أعمال تدرّبوا' } },
    { id: 's4', value: { en: '5,000+', ar: '+5,000' }, label: { en: 'members served', ar: 'عضو تمت خدمتهم' } },
  ],
  experience: [
    {
      id: 'e1',
      role: { en: 'Program Designer, Trainer & MSME Mentor', ar: 'مصمّم برامج ومدرّب ومرشد للمشروعات الصغيرة' },
      org: { en: 'Athar Accelerator', ar: 'مسرّعة أثر' },
      period: { en: '2025 – Present', ar: '2025 – حتى الآن' },
      points: {
        en: [
          'Designed and run Founder Camp, an entrepreneurship program in Creativa (Ministry of Communications & IT): 4 cohorts so far, 45 startups and 80+ participants.',
          'Built the program track and curriculum, and coordinated about 20 mentors and experts.',
          'Train participants on using AI in education and work.',
          'Mentor micro, small and medium enterprises (MSMEs) in Assiut with Save the Children (2026), after a similar program with Plan International Egypt (2025).',
        ],
        ar: [
          'صمّمت وأدير Founder Camp، برنامج لريادة الأعمال ضمن مشروع كرياتيفا التابع لوزارة الاتصالات: 4 دفعات حتى الآن، 45 شركة ناشئة وأكثر من 80 مشاركًا.',
          'بنيت مسار البرنامج ومنهجه، ونسّقت مع حوالي 20 مرشدًا وخبيرًا.',
          'أدرّب المشاركين على استخدام الذكاء الاصطناعي في التعليم والعمل.',
          'أرشد المشروعات متناهية الصغر والصغيرة والمتوسطة في أسيوط مع هيئة إنقاذ الطفولة (2026)، بعد برنامج مشابه مع بلان إنترناشونال مصر (2025).',
        ],
      },
      tags: { en: ['Program design', 'Mentoring', 'Training'], ar: ['تصميم البرامج', 'الإرشاد', 'التدريب'] },
    },
    {
      id: 'e2',
      role: { en: 'Hub Manager, Cloud Coworking / Campus', ar: 'مدير كلاود كووركينج / كامبس' },
      org: { en: 'Athar Accelerator', ar: 'مسرّعة أثر' },
      period: { en: '2020 – Present', ar: '2020 – حتى الآن' },
      points: {
        en: [
          'Took over the whole hub when it joined Athar in 2020: operations, finances, strategy, a team of eight and 5,000+ clients.',
          'Grew the membership base by 25% and launched a data-driven loyalty program that grew 12.5×.',
          'Ran community meetups for entrepreneurs focused on skills learning and experience sharing.',
          'Rebranded the community as Campus in 2026, a peer-consultation platform, and built its tools for meetings, events and mentor training.',
        ],
        ar: [
          'استلمت إدارة المساحة بالكامل بعد انضمامها لأثر في 2020: العمليات والمالية والاستراتيجية وفريق من 8 أفراد وأكثر من 5,000 عميل.',
          'زوّدت قاعدة الأعضاء بنسبة 25%، وأطلقت برنامج ولاء قائمًا على البيانات نما 12.5 ضعفًا.',
          'نظّمت لقاءات لمجتمع رواد الأعمال لتعلّم المهارات وتبادل الخبرات.',
          'أعدت إطلاق المجتمع باسم كامبس في 2026 كمنصة للاستشارات بين الأقران، وبنيت أدواته للاجتماعات والفعاليات وتدريب المرشدين.',
        ],
      },
      tags: { en: ['Community', 'Operations', 'Loyalty'], ar: ['المجتمع', 'العمليات', 'الولاء'] },
    },
    {
      id: 'e3',
      role: { en: 'Operations Management Specialist', ar: 'أخصائي إدارة العمليات' },
      org: { en: 'Athar Accelerator', ar: 'مسرّعة أثر' },
      period: { en: 'Jan 2025 – Dec 2025', ar: 'يناير 2025 – ديسمبر 2025' },
      points: {
        en: [
          'Built a unified startup data ecosystem and a service-provider portal used by investors and program providers.',
          'Automated internal workflows with Google Apps Script and AI tools, cutting manual tasks by 40%.',
          'Designed real-time KPI dashboards for 5+ concurrent projects and kept operations compliant with donor policies.',
        ],
        ar: [
          'بنيت منظومة بيانات موحّدة للشركات الناشئة وبوابة لمقدّمي الخدمات يستخدمها المستثمرون ومقدّمو البرامج.',
          'أتمتة سير العمل الداخلي باستخدام Google Apps Script وأدوات الذكاء الاصطناعي، وتقليل المهام اليدوية بنسبة 40%.',
          'صمّمت لوحات مؤشرات أداء لحظية لأكثر من 5 مشاريع متزامنة، وحافظت على التزام العمليات بسياسات الجهات المانحة.',
        ],
      },
      tags: { en: ['Data ecosystems', 'Automation', 'Reporting'], ar: ['منظومات البيانات', 'الأتمتة', 'التقارير'] },
    },
    {
      id: 'e4',
      role: { en: 'Freelance Trainer, Digital Transformation', ar: 'مدرّب حر في التحول الرقمي' },
      org: { en: 'Coptic Evangelical Organization (CEOSS)', ar: 'الهيئة القبطية الإنجيلية للخدمات الاجتماعية' },
      period: { en: '2025 – Present', ar: '2025 – حتى الآن' },
      points: {
        en: ['Train and upskill rural village communities in Minya, far from city services, on digital transformation and everyday digital tools.'],
        ar: ['أدرّب وأؤهّل المجتمعات في قرى المنيا البعيدة عن المدينة على التحول الرقمي والأدوات الرقمية اليومية.'],
      },
      tags: { en: ['Training', 'Digital inclusion'], ar: ['التدريب', 'الشمول الرقمي'] },
    },
    {
      id: 'e5',
      role: { en: 'Executive Assistant & Operations Coordinator', ar: 'مساعد تنفيذي ومنسّق عمليات' },
      org: { en: 'Heaven Scents (UAE, remote)', ar: 'هيفن سينتس (الإمارات، عن بُعد)' },
      period: { en: 'Apr 2026 – Aug 2026', ar: 'أبريل 2026 – أغسطس 2026' },
      points: {
        en: ['Oversaw daily operations and shipping partners across 10 countries in the Gulf, Levant and North Africa.'],
        ar: ['أشرفت على العمليات اليومية وشركاء الشحن في 10 دول في الخليج والشام وشمال أفريقيا.'],
      },
      tags: { en: ['Operations', 'Logistics'], ar: ['العمليات', 'الشحن'] },
    },
    {
      id: 'e6',
      role: { en: 'Administrative Officer', ar: 'مسؤول إداري' },
      org: { en: 'Cloud Coworking', ar: 'كلاود كووركينج' },
      period: { en: '2018 – 2020', ar: '2018 – 2020' },
      points: {
        en: ['Ran administration and bookings, and automated client registration and check-in, cutting onboarding time by 50%.'],
        ar: ['أدرت الشؤون الإدارية والحجوزات، وأتمتة تسجيل العملاء ودخولهم فقلّ وقت التسجيل للنصف.'],
      },
      tags: { en: ['Operations', 'Automation'], ar: ['العمليات', 'الأتمتة'] },
    },
  ],
  education: [
    {
      id: 'ed1',
      kind: 'degree',
      title: { en: 'Bachelor of Science, Mathematics', ar: 'بكالوريوس العلوم، رياضيات' },
      org: { en: 'Minya University', ar: 'جامعة المنيا' },
      period: { en: '2022', ar: '2022' },
      note: { en: '', ar: '' },
      url: '',
    },
  ],
  skills: [
    {
      id: 'k1',
      title: { en: 'Operations', ar: 'العمليات' },
      skills: {
        en: ['Process design', 'Coworking strategy & ROI', 'Customer retention systems', 'Vendor management'],
        ar: ['تصميم العمليات', 'استراتيجية مساحات العمل المشتركة والعائد', 'أنظمة الاحتفاظ بالعملاء', 'إدارة الموردين'],
      },
    },
    {
      id: 'k2',
      title: { en: 'AI & Automation', ar: 'الذكاء الاصطناعي والأتمتة' },
      skills: {
        en: ['AI workflow automation', 'Google Apps Script', 'Custom web tools', 'Supabase'],
        ar: ['أتمتة سير العمل بالذكاء الاصطناعي', 'Google Apps Script', 'أدوات ويب مخصّصة', 'Supabase'],
      },
    },
    {
      id: 'k3',
      title: { en: 'Data & Clarity', ar: 'البيانات والوضوح' },
      skills: {
        en: ['KPI dashboards', 'Data ecosystems', 'Reporting automation', 'Documentation'],
        ar: ['لوحات مؤشرات الأداء', 'منظومات البيانات', 'أتمتة التقارير', 'التوثيق'],
      },
    },
    {
      id: 'k4',
      title: { en: 'Teaching & Mentoring', ar: 'التعليم والإرشاد' },
      skills: {
        en: ['Program & curriculum design', 'Entrepreneurship training', 'MSME mentoring', 'Mentor coordination', 'AI in education'],
        ar: ['تصميم البرامج والمناهج', 'تدريب ريادة الأعمال', 'إرشاد المشروعات الصغيرة', 'تنسيق المرشدين', 'الذكاء الاصطناعي في التعليم'],
      },
    },
  ],
  projects: [
    {
      id: 'p0',
      title: { en: 'Founder Camp', ar: 'Founder Camp' },
      problem: {
        en: 'Early-stage founders in Creativa needed a practical path from idea to a working business, with mentors who could guide them.',
        ar: 'كان رواد الأعمال في بداية الطريق داخل كرياتيفا يحتاجون مسارًا عمليًا من الفكرة إلى مشروع قائم، مع مرشدين يوجّهونهم.',
      },
      solution: {
        en: 'An entrepreneurship program I designed: a clear track and curriculum, hands-on sessions and about 20 mentors and experts.',
        ar: 'برنامج لريادة الأعمال صمّمته: مسار ومنهج واضحان، وجلسات تطبيقية، وحوالي 20 مرشدًا وخبيرًا.',
      },
      result: {
        en: '4 cohorts so far, 45 startups and 80+ participants.',
        ar: '4 دفعات حتى الآن، 45 شركة ناشئة وأكثر من 80 مشاركًا.',
      },
      tags: { en: ['Program design', 'Entrepreneurship', 'Mentoring'], ar: ['تصميم البرامج', 'ريادة الأعمال', 'الإرشاد'] },
      image: '/assets/founder-camp.svg',
      url: '',
    },
    {
      id: 'p1',
      title: { en: "Egypt's Startup Data Ecosystem", ar: 'منظومة بيانات الشركات الناشئة في مصر' },
      problem: {
        en: 'Investors and program providers had no single, trustworthy view of the Egyptian startup landscape.',
        ar: 'لم يكن لدى المستثمرين ومقدّمي البرامج مصدر واحد موثوق لفهم مشهد الشركات الناشئة في مصر.',
      },
      solution: {
        en: 'A unified platform with a contributor portal so data stays fresh and grows from the ecosystem itself.',
        ar: 'منصة موحّدة مع بوابة للمساهمين تُبقي البيانات محدّثة وتنمو من داخل المنظومة نفسها.',
      },
      result: {
        en: 'Now a primary reference for investors and accelerator programs.',
        ar: 'أصبحت مرجعًا أساسيًا للمستثمرين وبرامج التسريع.',
      },
      tags: { en: ['Data', 'Ecosystem', 'Platform'], ar: ['بيانات', 'منظومة', 'منصة'] },
      image: 'https://images.unsplash.com/photo-1748609160056-7b95f30041f0?auto=format&fit=crop&w=1080&q=80',
      url: '',
    },
    {
      id: 'p2',
      title: { en: 'AI-Powered Loyalty Engine', ar: 'محرّك ولاء مدعوم بالذكاء الاصطناعي' },
      problem: {
        en: 'A coworking space had no structured way to reward and retain repeat members.',
        ar: 'لم تكن لدى مساحة العمل المشتركة طريقة منظّمة لمكافأة الأعضاء الدائمين والاحتفاظ بهم.',
      },
      solution: {
        en: 'An automated rewards and referral system with AI-assisted member insights.',
        ar: 'نظام مكافآت وإحالات مؤتمت مع رؤى عن الأعضاء بمساعدة الذكاء الاصطناعي.',
      },
      result: { en: '12.5× growth in the loyalty-driven revenue stream.', ar: 'نمو 12.5 ضعفًا في الإيرادات القادمة من برنامج الولاء.' },
      tags: { en: ['AI', 'Retention', 'Revenue'], ar: ['ذكاء اصطناعي', 'احتفاظ', 'إيرادات'] },
      image: 'https://images.unsplash.com/photo-1761195696590-3490ea770aa1?auto=format&fit=crop&w=1080&q=80',
      url: '',
    },
    {
      id: 'p3',
      title: { en: 'Internal Project Management Suite', ar: 'منظومة داخلية لإدارة المشاريع' },
      problem: {
        en: 'Project updates were scattered across chats, sheets and emails.',
        ar: 'كانت تحديثات المشاريع مبعثرة بين المحادثات والجداول والبريد الإلكتروني.',
      },
      solution: {
        en: 'One dashboard that unifies tasks, owners and status across departments.',
        ar: 'لوحة واحدة تجمع المهام والمسؤولين والحالة عبر كل الأقسام.',
      },
      result: { en: 'Faster status reporting and fewer follow-up meetings.', ar: 'تقارير حالة أسرع واجتماعات متابعة أقل.' },
      tags: { en: ['Custom tool', 'Productivity'], ar: ['أداة مخصّصة', 'إنتاجية'] },
      image: 'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1080&q=80',
      url: '',
    },
  ],
  services: [
    {
      id: 'sv1',
      icon: 'compass',
      title: { en: 'Operations Clarity Audit', ar: 'تدقيق وضوح العمليات' },
      summary: {
        en: 'I map how work actually flows in your team and show — in plain language — where time and money leak.',
        ar: 'أرسم خريطة لسير العمل الفعلي في فريقك، وأوضّح بلغة بسيطة أين يضيع الوقت والمال.',
      },
      forWho: { en: 'Founders and managers of growing teams', ar: 'المؤسسون ومديرو الفرق النامية' },
      deliverables: {
        en: ['Process map', 'Prioritized fix list', '1-hour walkthrough session'],
        ar: ['خريطة العمليات', 'قائمة تحسينات مرتّبة حسب الأولوية', 'جلسة شرح لمدة ساعة'],
      },
      duration: { en: '1–2 weeks', ar: '1–2 أسبوع' },
    },
    {
      id: 'sv2',
      icon: 'workflow',
      title: { en: 'AI & Workflow Automation', ar: 'الأتمتة بالذكاء الاصطناعي' },
      summary: {
        en: 'Custom tools that remove repetitive work, built as small MVPs and improved with your team’s feedback.',
        ar: 'أدوات مخصّصة تزيل العمل المتكرر، تُبنى كنماذج أولية صغيرة وتتحسّن بملاحظات فريقك.',
      },
      forWho: { en: 'Teams drowning in manual data entry and reporting', ar: 'الفرق الغارقة في إدخال البيانات والتقارير اليدوية' },
      deliverables: {
        en: ['Working automation / web tool', 'Documentation', 'Handover training'],
        ar: ['أداة أتمتة / ويب جاهزة للعمل', 'توثيق كامل', 'تدريب عند التسليم'],
      },
      duration: { en: '2–6 weeks', ar: '2–6 أسابيع' },
    },
    {
      id: 'sv3',
      icon: 'bar-chart',
      title: { en: 'Dashboards & Reporting', ar: 'لوحات المتابعة والتقارير' },
      summary: {
        en: 'KPI dashboards that answer the questions you actually ask — no clutter, no guesswork.',
        ar: 'لوحات مؤشرات أداء تجيب عن الأسئلة التي تهمّك فعلًا، بلا زحام ولا تخمين.',
      },
      forWho: { en: 'Leaders who need decisions backed by clear data', ar: 'القادة الذين يحتاجون قرارات مبنية على بيانات واضحة' },
      deliverables: {
        en: ['KPI definition workshop', 'Live dashboard', 'Reporting automation'],
        ar: ['ورشة لتحديد مؤشرات الأداء', 'لوحة متابعة مباشرة', 'أتمتة التقارير'],
      },
      duration: { en: '1–3 weeks', ar: '1–3 أسابيع' },
    },
    {
      id: 'sv4',
      icon: 'graduation-cap',
      title: { en: 'Training & Mentorship', ar: 'التدريب والإرشاد' },
      summary: {
        en: 'Workshops and 1:1 mentoring on AI tools, operations and building internal systems.',
        ar: 'ورش عمل وإرشاد فردي في أدوات الذكاء الاصطناعي والعمليات وبناء الأنظمة الداخلية.',
      },
      forWho: { en: 'Teams, students and early-career operators', ar: 'الفرق والطلاب والمهنيون في بداية مسيرتهم' },
      deliverables: {
        en: ['Tailored curriculum', 'Hands-on sessions', 'Reference material'],
        ar: ['منهج مصمّم حسب احتياجك', 'جلسات تطبيقية', 'مواد مرجعية'],
      },
      duration: { en: 'Flexible', ar: 'مرن' },
    },
  ],
  testimonials: [
    {
      id: 't1',
      quote: {
        en: "Abdullah doesn't just manage data; he builds the infrastructure for investment decisions — and explains it so everyone can use it.",
        ar: 'عبدالله لا يدير البيانات فقط، بل يبني البنية التي تُتخذ عليها قرارات الاستثمار، ويشرحها بطريقة يستطيع الجميع استخدامها.',
      },
      name: { en: 'Board Member', ar: 'عضو مجلس إدارة' },
      role: { en: 'Regional Accelerator', ar: 'مسرّعة أعمال إقليمية' },
    },
    {
      id: 't2',
      quote: {
        en: 'The automation roadmap cut our manual workload by 40%, and the team actually understood it from day one.',
        ar: 'خطة الأتمتة خفّضت العمل اليدوي لدينا بنسبة 40%، والفريق فهمها من اليوم الأول.',
      },
      name: { en: 'CEO', ar: 'رئيس تنفيذي' },
      role: { en: 'Growth-stage SME', ar: 'شركة صغيرة في مرحلة النمو' },
    },
  ],
  learning: [
    {
      id: 'l1',
      topic: { en: 'AI agents for operations', ar: 'وكلاء الذكاء الاصطناعي للعمليات' },
      note: { en: 'Building small agents that handle routine requests.', ar: 'بناء وكلاء صغار يتولّون الطلبات الروتينية.' },
    },
    {
      id: 'l2',
      topic: { en: 'Instructional design', ar: 'التصميم التعليمي' },
      note: { en: 'Making training sessions shorter and stickier.', ar: 'جعل الجلسات التدريبية أقصر وأرسخ في الذهن.' },
    },
  ],
};
