const IMG_BRAND = 'assets/brand-identity.jpg';
const IMG_WEB = 'assets/web-ui.jpg';
const IMG_FILM = 'assets/studio-camera.jpg';

const PROJ_BRAND = 'assets/proj-brand.jpg';
const PROJ_WEB = 'assets/proj-web.jpg';
const PROJ_MKT = 'assets/proj-marketing.jpg';

const SEO = {
  en: {
    home: ['47 Agency | Digital Marketing & Software Development', '47 Agency is an Istanbul-based digital agency providing strategic digital marketing, custom software development, and AI solutions for businesses worldwide.'],
    about: ['About 47 Agency | Digital Growth & Technology', 'Learn about 47 Agency, an Istanbul-based agency combining digital marketing, software development, and AI solutions to help businesses grow.'],
    services: ['Digital Marketing, Software & AI Services | 47 Agency', 'Explore digital marketing, paid advertising, SEO, website development, CRM, ERP, e-commerce, and AI automation services from 47 Agency.'],
    work: ['Our Work & Digital Projects | 47 LAB', 'Explore selected digital projects, creative concepts, marketing campaigns, and software solutions developed by 47 Agency.'],
    process: ['Our Process | 47 Agency', 'Discover the 47 Agency project process, from discovery and strategy to execution, optimization, and business growth.'],
    insights: ['Digital Marketing & Technology Insights | 47 Agency', 'Explore practical insights on digital marketing, software development, AI automation, and business growth.']
  },
  ar: {
    home: ['47 Agency | التسويق الرقمي وتطوير البرمجيات', 'وكالة رقمية مقرها إسطنبول تقدم التسويق الرقمي الاستراتيجي وتطوير البرمجيات المخصصة وحلول الذكاء الاصطناعي للشركات حول العالم.'],
    about: ['عن 47 Agency | النمو الرقمي والتقنية', 'تعرّف على 47 Agency، وكالة مقرها إسطنبول تجمع بين التسويق الرقمي وتطوير البرمجيات وحلول الذكاء الاصطناعي لمساعدة الشركات على النمو.'],
    services: ['خدمات التسويق الرقمي والبرمجيات والذكاء الاصطناعي | 47 Agency', 'استكشف خدمات التسويق الرقمي والإعلانات المدفوعة وSEO وتطوير المواقع وCRM وERP والتجارة الإلكترونية وأتمتة الذكاء الاصطناعي.'],
    work: ['أعمالنا والمشاريع الرقمية | 47 LAB', 'استكشف مجموعة مختارة من المشاريع الرقمية والمفاهيم الإبداعية والحملات التسويقية والحلول البرمجية من 47 Agency.'],
    process: ['آلية العمل | 47 Agency', 'تعرّف على مراحل تنفيذ المشاريع في 47 Agency من الاكتشاف والتخطيط إلى التنفيذ والتحسين والنمو.'],
    insights: ['رؤى التسويق الرقمي والتقنية | 47 Agency', 'مقالات عملية حول التسويق الرقمي وتطوير البرمجيات وأتمتة الذكاء الاصطناعي ونمو الأعمال.']
  },
  tr: {
    home: ['47 Agency | Dijital Pazarlama ve Yazılım Geliştirme', '47 Agency; dünya genelindeki işletmelere stratejik dijital pazarlama, özel yazılım geliştirme ve yapay zeka çözümleri sunan İstanbul merkezli bir dijital ajanstır.'],
    about: ['47 Agency Hakkında | Dijital Büyüme ve Teknoloji', 'İstanbul merkezli 47 Agency’nin dijital pazarlama, yazılım geliştirme ve yapay zeka çözümlerini nasıl bir araya getirdiğini keşfedin.'],
    services: ['Dijital Pazarlama, Yazılım ve Yapay Zeka Hizmetleri | 47 Agency', '47 Agency’nin dijital pazarlama, ücretli reklamcılık, SEO, web geliştirme, CRM, ERP, e-ticaret ve yapay zeka otomasyonu hizmetlerini inceleyin.'],
    work: ['Çalışmalarımız ve Dijital Projeler | 47 LAB', '47 Agency tarafından geliştirilen seçilmiş dijital projeleri, yaratıcı konseptleri, pazarlama kampanyalarını ve yazılım çözümlerini keşfedin.'],
    process: ['Sürecimiz | 47 Agency', 'Keşif ve stratejiden uygulamaya, optimizasyona ve iş büyümesine kadar 47 Agency proje sürecini keşfedin.'],
    insights: ['Dijital Pazarlama ve Teknoloji İçgörüleri | 47 Agency', 'Dijital pazarlama, yazılım geliştirme, yapay zeka otomasyonu ve iş büyümesi üzerine pratik içgörüler.']
  }
};

const COPY = {
  en: {
    preloaderTag: 'STRATEGY · TECHNOLOGY · GROWTH',
    navHome: 'Home', navAbout: 'About', navServices: 'Services', navWork: 'Our Work', navProcess: 'Process', navInsights: 'Insights',
    ctaStart: 'Start a Project', startYourProj: 'Start Your Project', heroSecCta: 'Explore Our Services',
    heroEye: 'Digital Marketing · Software Development · AI Solutions',
    heroH1: 'Digital Growth, Software & AI Solutions Built for Business',
    heroSub: 'We help businesses grow through strategic digital marketing, performance-driven advertising, custom software development, and AI-powered solutions. From building your digital presence to improving business operations, we create solutions that move your business forward.',
    whoEye: 'Who We Are', whoH2: 'One Agency. Three Areas of Expertise',
    whoSub: 'We bring digital marketing, software development, and AI solutions together to help businesses attract customers, improve operations, and build for long-term growth.',
    whoCards: [
      ['01', 'Digital Marketing', 'Strategic advertising, creative content, SEO, and digital marketing solutions designed to attract customers and drive measurable growth.'],
      ['02', 'Software Development', 'Custom websites, web applications, CRM, ERP, and business management systems built around your business needs.'],
      ['03', 'AI Solutions', 'AI-powered assistants, intelligent automation, and custom solutions that simplify workflows and improve efficiency.'],
      ['04', 'Business-Focused Solutions', 'Practical digital and technical solutions designed to solve real business challenges and support long-term growth.']
    ],
    platEye: 'Platforms & Technologies', platH2: 'Built for Modern Businesses',
    platSub: 'Marketing platforms and modern technologies selected around your business objectives.',
    mktPlatformsLabel: 'Marketing Platforms', techStackLabel: 'Technology Stack',
    stmtEye: 'Our Approach', stmtH2: 'Strategy, Technology & Growth. All Under One Roof',
    svcEye: 'Our Services', svcH2: 'Three Divisions. One Agency', viewAllSvc: 'View All Services',
    divMarketing: 'Digital Marketing', divSoftware: 'Software Development', divAI: 'AI Solutions',
    homeServices: [
      ['01', 'Digital Marketing', 'Paid advertising, social media management, content creation, SEO, landing pages, conversion optimization, and marketing analytics.'],
      ['02', 'Software Development', 'Custom websites, web applications, e-commerce platforms, CRM systems, ERP systems, and business software.'],
      ['03', 'AI Solutions', 'AI assistants, intelligent agents, workflow automation, custom AI applications, and business data analytics.']
    ],
    solEye: 'Digital Solutions', solH2: 'Solutions That Drive Business Growth', exploreWork: 'Explore Our Work',
    solutions: [
      ['01', 'Performance Marketing', 'Strategic paid advertising campaigns designed to attract qualified customers, improve conversions, and support business growth.'],
      ['02', 'Websites & Web Applications', 'Professional digital experiences built around your brand, customers, and business objectives.'],
      ['03', 'E-commerce Solutions', 'Online stores and commerce platforms designed to improve customer experience and support sales growth.'],
      ['04', 'CRM & ERP Systems', 'Custom business management systems that connect teams, organize information, and simplify daily operations.'],
      ['05', 'Business Automation', 'Automated workflows that reduce repetitive tasks and improve operational efficiency.'],
      ['06', 'AI-Powered Solutions', 'Intelligent assistants and custom AI applications designed to solve specific business challenges.']
    ],
    appEye: 'Our Approach', appH2: 'Explore Our Areas of Expertise',
    approachTabs: [
      { key: 'marketing', label: 'Digital Marketing', h: 'Strategic Marketing for Business Growth', d: 'We help businesses reach the right audience through strategic advertising, creative content, SEO, and continuous campaign optimization.', pts: ['Paid advertising and customer acquisition', 'Creative content and digital presence', 'Tracking, analytics, and conversion optimization'], img: IMG_FILM },
      { key: 'software', label: 'Software Development', h: 'Custom Software Built Around Your Business', d: 'We design and develop websites, web applications, and custom business systems tailored to your operations.', pts: ['Websites and e-commerce platforms', 'CRM, ERP, and business management systems', 'Custom integrations and web applications'], img: IMG_WEB },
      { key: 'ai', label: 'AI Solutions', h: 'Intelligent Automation for Modern Businesses', d: 'We build intelligent assistants and automated workflows that reduce repetitive tasks and improve business efficiency.', pts: ['AI agents and assistants', 'Workflow and process automation', 'Custom AI applications and analytics'], img: IMG_BRAND }
    ],
    workEye: '47 LAB · Selected Work', workH2: 'Selected Projects & Creative Work',
    workSub: 'Explore a selection of digital projects, creative concepts, marketing campaigns, and software solutions developed by 47 Agency.',
    exploreLab: 'Explore 47 LAB',
    filters: [['all', 'All'], ['Digital Marketing', 'Digital Marketing'], ['Software Development', 'Software Development'], ['Branding', 'Branding'], ['Design', 'Design'], ['Digital', 'Digital']],
    indEye: 'Industries', indH2: 'Industries We Help Grow',
    indSub: 'We work with businesses across different industries, developing marketing strategies and digital solutions tailored to their commercial goals.',
    industries: [
      ['01', 'E-commerce & Retail', 'Digital marketing, e-commerce development, and conversion optimization for online stores and retail brands.'],
      ['02', 'Real Estate', 'Lead generation campaigns, property websites, CRM systems, and digital marketing solutions for real estate businesses.'],
      ['03', 'Professional Services', 'Strategic digital marketing and custom software solutions for service-based companies.'],
      ['04', 'Technology & SaaS', 'Customer acquisition strategies, product websites, and software development for technology businesses.'],
      ['05', 'Hospitality & Restaurants', 'Digital presence, creative content, advertising campaigns, and customer acquisition for hospitality businesses.'],
      ['06', 'B2B Businesses', 'Lead generation, business websites, CRM systems, and workflow automation for B2B companies.']
    ],
    methEye: 'The 47 Method', methH2: 'Four Phases. One Clear Direction', exploreProc: 'Explore Our Process',
    phases: [
      ['PHASE 01', 'Discovery & Research', 'We start by understanding your business, objectives, audience, and current challenges to identify the right opportunities.', ['Business discovery', 'Market and competitor research', 'Current situation assessment', 'Project requirements']],
      ['PHASE 02', 'Strategy & Planning', 'We develop a clear strategy, define project priorities, establish KPIs, and create an execution roadmap.', ['Strategic planning', 'Project roadmap', 'KPI definition', 'Creative and technical planning']],
      ['PHASE 03', 'Execution & Development', 'Our team brings the strategy to life through campaign execution, creative production, software development, and testing.', ['Campaign execution', 'Creative production', 'Software development', 'Quality assurance']],
      ['PHASE 04', 'Optimization & Growth', 'We review performance, identify improvements, and optimize the solution to support sustainable business growth.', ['Performance monitoring', 'Testing and optimization', 'Reporting', 'Continuous improvement']]
    ],
    reachEye: '47 Agency · Global Reach', reachH2: 'Building Digital Growth Without Borders',
    reachSub: 'Based in Istanbul, we work with businesses across the Middle East, the Gulf region, and international markets.',
    insEye: '47 Insights', insH2: 'Insights on Digital Growth & Technology',
    insSub: 'Explore practical insights, strategies, and perspectives on digital marketing, software development, and AI-powered business solutions.',
    browseIns: 'Browse All Insights',
    articles: [
      { cat: 'Digital Marketing', title: 'Why Better Marketing Tracking Matters for Business Growth', desc: 'Explore how reliable conversion tracking and first-party data can help businesses understand campaign performance and make better marketing decisions.', featured: true },
      { cat: 'Software Development', title: 'When Does Your Business Need Custom Software?', desc: 'Explore the signs that your business has outgrown generic tools and how custom software can improve operations.' },
      { cat: 'AI & Automation', title: 'How AI Automation Can Improve Business Operations', desc: 'Explore practical ways businesses can use AI-powered automation to reduce repetitive tasks and improve efficiency.' }
    ],
    faqEye: 'Frequently Asked Questions', faqH2: 'Questions We Hear Before Every Project', faqCta: 'Ask Us a Question',
    faqs: [
      ['What services does 47 Agency provide?', 'We provide digital marketing, software development, and AI solutions. Our services include paid advertising, SEO, content creation, websites, e-commerce platforms, CRM and ERP systems, and business automation.'],
      ['Where is 47 Agency based?', '47 Agency is based in Istanbul, Türkiye, and works with businesses across the Middle East, the Gulf region, and international markets.'],
      ['How can I start a project?', 'You can contact us through our project inquiry form or email us at info@47agency.site. Our team will review your requirements and discuss the next steps.'],
      ['Do you work with international clients?', 'Yes. We work remotely with businesses across different markets and time zones.'],
      ['Do you offer monthly marketing services?', 'Yes. We offer ongoing digital marketing services, including paid advertising, social media management, content creation, SEO, and performance reporting.'],
      ['Do you develop custom software?', 'Yes. We develop websites, web applications, e-commerce platforms, CRM systems, ERP systems, and custom business management software.'],
      ['How much does a project cost?', 'Project pricing depends on the scope, complexity, timeline, and specific business requirements. Contact us to receive a tailored proposal.'],
      ['How long does a project take?', 'Project timelines depend on the scope and complexity of the work. We define the expected timeline during the planning stage.'],
      ['Do clients own their custom software?', 'Software ownership, source code access, licensing, and delivery terms are defined in the project agreement.'],
      ['Can you work with our existing team?', 'Yes. We can collaborate with internal marketing, creative, technical, and operations teams.']
    ],
    cntEye: 'Start a Project', cntH2: "Let's Talk About Your Next Project",
    cntSub: "Tell us about your business, goals, and challenges. Let's explore how we can help.",
    modSub: 'Tell us about your business, goals, and challenges. Our team will review your inquiry and discuss how we can help.',
    lblEmail: 'Email', lblLocation: 'Location', valLocation: 'Istanbul, Türkiye',
    ftH3: "Let's build what's next",
    ftDesc: '47 Agency helps businesses grow through strategic digital marketing, custom software development, and AI-powered solutions.',
    ftPages: 'Pages', ftCap: 'Capabilities', ftFollow: 'Follow', ftServices: 'Services', ftSocial: 'Social Media', ftContact: 'Contact',
    capPaidAds: 'Paid Advertising', capSeo: 'SEO & Analytics',
    ftBrandLine: 'Strategy, Technology & Growth. All Under One Roof',
    abtEye: 'About 47 Agency', abtH1: 'A Digital Agency Built to Move Businesses Forward',
    abtSub: '47 Agency is a digital marketing and software development agency helping businesses strengthen their digital presence, reach new customers, and improve operations through strategic marketing, custom software, and AI-powered solutions.',
    abtSub2: 'Based in Istanbul, we combine creative thinking, strategic planning, and technical expertise to build practical solutions for regional and international businesses.',
    abtExpEye: 'Our Expertise',
    abtPillars: [
      ['01 · Digital Marketing', 'Digital Marketing', 'We develop strategic marketing campaigns that help businesses reach the right audiences, generate demand, and improve commercial performance.'],
      ['02 · Software Development', 'Software Development', 'We build websites, web applications, e-commerce platforms, and custom business systems designed around real operational needs.'],
      ['03 · AI Solutions', 'AI Solutions', 'We develop intelligent assistants, automated workflows, and custom AI applications that help businesses work more efficiently.']
    ],
    abtPhiEye: 'Our Philosophy', abtPhiH2: 'Technology and marketing should work together.',
    abtPhiSub: 'We believe that effective digital solutions start with understanding the business, identifying its challenges, and building the right strategy for long-term growth.',
    whyEye: 'Why 47 Agency', whyH2: 'Built Around Your Business',
    whySub: 'We combine marketing strategy, creative execution, and software development to build solutions around your business objectives.',
    whyItems: [
      ['01', 'Strategic Thinking', 'We start with your business goals before recommending solutions.'],
      ['02', 'Integrated Expertise', 'Marketing, creative, software, and AI capabilities working together.'],
      ['03', 'Custom Solutions', 'Solutions tailored to your business rather than generic templates.'],
      ['04', 'Clear Communication', 'Defined project scopes, transparent communication, and structured execution.'],
      ['05', 'Long-Term Growth', 'A focus on building sustainable digital capabilities and improving business performance.']
    ],
    abtClose: 'Based in Istanbul. Working With Businesses Worldwide',
    spEye: '47 Agency · Services', spH1: 'Three Divisions. One Agency',
    spSub: 'From customer acquisition to custom software and intelligent automation, our services are designed to help businesses grow and operate more effectively.',
    serviceDivisions: [
      {
        tone: 'inset-dark fluted', code: '01 / Digital Marketing', title: 'Digital Marketing That Drives Growth',
        desc: 'We combine strategy, creativity, advertising, and data to help businesses attract customers, strengthen their digital presence, and improve marketing performance.',
        cta: 'Discuss Your Marketing Project',
        items: [
          ['Paid Advertising', 'Strategic advertising campaigns across Meta, Google, TikTok, LinkedIn, and Snapchat.'],
          ['Social Media Management', 'Social media strategy, content planning, publishing, community management, and account development.'],
          ['Content Creation', 'Creative content production, advertising creatives, visual assets, and monthly content packages.'],
          ['Search Engine Optimization', 'SEO strategies designed to improve organic visibility, search rankings, and qualified website traffic.'],
          ['AEO & GEO', 'Answer Engine Optimization and Generative Engine Optimization to improve brand visibility across AI-powered search experiences.'],
          ['Landing Page Development', 'Conversion-focused landing pages designed around campaign objectives and customer journeys.'],
          ['Conversion Rate Optimization', 'Data-driven improvements to websites, landing pages, and customer journeys.'],
          ['Tracking & Analytics', 'Conversion tracking, server-side tracking integrations, campaign measurement, analytics dashboards, and performance reporting.'],
          ['Branding & Creative Direction', 'Visual identities, brand guidelines, creative systems, and consistent digital brand experiences.']
        ]
      },
      {
        tone: 'band-light', code: '02 / Software Development', title: 'Custom Software Built for Your Business',
        desc: 'We design and develop digital products, websites, and business systems tailored to your goals, workflows, and operational requirements.',
        cta: 'Discuss Your Software Project',
        items: [
          ['Website Development', 'Professional business websites built around brand identity, user experience, performance, and business objectives.'],
          ['Web Applications', 'Custom web applications designed to solve specific business problems and support daily operations.'],
          ['E-commerce Development', 'Online stores and custom commerce platforms designed for seamless shopping experiences and scalable operations.'],
          ['CRM Systems', 'Custom customer relationship management systems for organizing leads, sales pipelines, customer data, and team activities.'],
          ['ERP Systems', 'Business management platforms connecting operations, finance, employees, projects, and internal workflows.'],
          ['Business Management Systems', 'Custom internal systems designed to centralize information and improve operational efficiency.'],
          ['API Integrations', 'Connecting payment gateways, CRM platforms, inventory systems, and third-party business tools.'],
          ['Web & Mobile Applications', 'Custom digital applications developed around specific business and user requirements.']
        ]
      },
      {
        tone: 'inset-dark fluted', code: '03 / AI Solutions', title: 'Intelligent Solutions for Modern Businesses',
        desc: 'We build AI-powered tools and automation systems that simplify workflows, reduce repetitive tasks, and improve business operations.',
        cta: 'Discuss Your AI Project',
        items: [
          ['AI Agents & Assistants', 'Custom AI assistants designed to support business tasks, customer interactions, and internal operations.'],
          ['AI Chatbots', 'Intelligent conversational solutions for customer support, lead qualification, and information retrieval.'],
          ['Workflow Automation', 'Automating repetitive business processes and connecting tools to improve operational efficiency.'],
          ['AI-Powered Analytics', 'Transforming business data into useful insights for planning and decision-making.'],
          ['Custom AI Applications', 'AI-powered applications developed around specific business requirements and operational challenges.'],
          ['AI Integrations', 'Integrating AI capabilities into existing websites, applications, and business management systems.']
        ]
      }
    ],
    labEye: '47 LAB', labH1: 'Ideas Into Digital Experiences',
    labSub: 'A collection of selected projects, creative concepts, marketing campaigns, and digital solutions developed by 47 Agency.',
    prEye: 'Our Process', prH1: 'Four Phases. One Clear Direction',
    prSub: 'Every project starts with understanding the business. Our process combines research, strategic planning, execution, and continuous optimization to deliver solutions aligned with your objectives.',
    prStmt: 'From Understanding Your Needs to Delivering Solutions',
    inEye: '47 Insights', inH1: 'Digital Growth, Technology & Business Insights',
    inSub: 'Practical perspectives on digital marketing, software development, AI, and the strategies shaping modern businesses.',
    form: {
      name: 'Full Name', namePh: 'Enter your full name',
      company: 'Company Name', companyPh: 'Enter your company name',
      email: 'Email Address', emailPh: 'Enter your email address',
      website: 'Website (Optional)', websitePh: 'Your website or social media page',
      service: 'Service Interested In',
      services: ['Digital Marketing', 'Software Development', 'AI Solutions', 'Multiple Services', 'Not Sure Yet'],
      budget: 'Project Budget (Optional)',
      budgets: ['$1,500–$3,000', '$3,000–$5,000', '$5,000–$10,000', '$10,000+', 'Discuss Later'],
      details: 'Project Details', detailsPh: 'Tell us about your business, project requirements, goals, and expected timeline.',
      submit: 'Submit Project Inquiry',
      previewNotice: 'Preview mode — no live form endpoint is connected yet. Please email info@47agency.site directly or connect your backend to submit inquiries.'
    },
    conceptNote: 'An independent concept project developed by 47 Agency to explore creative and technical solutions.',
    internalNote: 'An internal project developed by 47 Agency to support its own business operations and digital capabilities.',
    typeLabels: { 'Client Project': 'Client Project', 'Internal Project': 'Internal Project', 'Concept Project': 'Concept Project', 'Demo Project': 'Demo Project' }
  },
  ar: {
    preloaderTag: 'استراتيجية · تقنية · نمو',
    navHome: 'الرئيسية', navAbout: 'عن الوكالة', navServices: 'الخدمات', navWork: 'أعمالنا', navProcess: 'آلية العمل', navInsights: 'المقالات',
    ctaStart: 'ابدأ مشروعك', startYourProj: 'ابدأ مشروعك', heroSecCta: 'استكشف خدماتنا',
    heroEye: 'التسويق الرقمي · تطوير البرمجيات · حلول الذكاء الاصطناعي',
    heroH1: 'نمو رقمي وبرمجيات وحلول ذكاء اصطناعي مبنية للأعمال',
    heroSub: 'نساعد الشركات على النمو من خلال التسويق الرقمي الاستراتيجي، والإعلانات الموجهة بالأداء، وتطوير البرمجيات المخصصة، وحلول الذكاء الاصطناعي. من بناء حضورك الرقمي إلى تطوير عملياتك، نبتكر حلولاً تدفع عملك للأمام.',
    whoEye: 'من نحن', whoH2: 'وكالة واحدة. ثلاثة مجالات خبرة',
    whoSub: 'نجمع بين التسويق الرقمي وتطوير البرمجيات وحلول الذكاء الاصطناعي لمساعدة الشركات على جذب العملاء وتحسين العمليات وتحقيق نمو طويل الأمد.',
    whoCards: [
      ['01', 'التسويق الرقمي', 'إعلانات استراتيجية ومحتوى إبداعي وتحسين محركات البحث وحلول تسويق رقمي مصممة لجذب العملاء وتحقيق نمو ملموس.'],
      ['02', 'تطوير البرمجيات', 'مواقع مخصصة وتطبيقات ويب وأنظمة إدارة علاقات العملاء وتخطيط الموارد والأنظمة الإدارية المصممة وفق احتياجات عملك.'],
      ['03', 'حلول الذكاء الاصطناعي', 'مساعدون أذكياء وأتمتة ذكية وحلول مخصصة تبسّط سير العمل وترفع كفاءة العمليات.'],
      ['04', 'حلول موجهة للأعمال', 'حلول رقمية وتقنية عملية مصممة لمعالجة تحديات الأعمال الحقيقية ودعم النمو المستدام.']
    ],
    platEye: 'المنصات والتقنيات', platH2: 'مبنية للشركات الحديثة',
    platSub: 'منصات تسويق وتقنيات حديثة يتم اختيارها بما يخدم أهداف عملك.',
    mktPlatformsLabel: 'منصات التسويق', techStackLabel: 'الحزمة التقنية',
    stmtEye: 'منهجنا', stmtH2: 'استراتيجية وتقنية ونمو تحت سقف واحد',
    svcEye: 'خدماتنا', svcH2: 'ثلاثة أقسام. وكالة واحدة', viewAllSvc: 'عرض جميع الخدمات',
    divMarketing: 'التسويق الرقمي', divSoftware: 'تطوير البرمجيات', divAI: 'حلول الذكاء الاصطناعي',
    homeServices: [
      ['01', 'التسويق الرقمي', 'الإعلانات المدفوعة، إدارة شبكات التواصل، صناعة المحتوى، تحسين محركات البحث، صفحات الهبوط، تحسين التحويلات، وتحليلات التسويق.'],
      ['02', 'تطوير البرمجيات', 'مواقع مخصصة، تطبيقات ويب، منصات تجارة إلكترونية، أنظمة CRM وERP، وبرمجيات إدارة الأعمال.'],
      ['03', 'حلول الذكاء الاصطناعي', 'مساعدو الذكاء الاصطناعي، الوكلاء الأذكياء، أتمتة سير العمل، تطبيقات الذكاء الاصطناعي المخصصة، وتحليل بيانات الأعمال.']
    ],
    solEye: 'الحلول الرقمية', solH2: 'حلول تدفع نمو الأعمال', exploreWork: 'استكشف أعمالنا',
    solutions: [
      ['01', 'التسويق بالأداء', 'حملات إعلانية مدفوعة مصممة لجذب عملاء مؤهلين وتحسين التحويلات ودعم نمو الأعمال.'],
      ['02', 'المواقع وتطبيقات الويب', 'تجارب رقمية احترافية مبنية حول علامتك التجارية وعملائك وأهدافك التجارية.'],
      ['03', 'حلول التجارة الإلكترونية', 'متاجر إلكترونية ومنصات بيع مصممة لتحسين تجربة العميل ودعم نمو المبيعات.'],
      ['04', 'أنظمة CRM وERP', 'أنظمة إدارة أعمال مخصصة تربط الفرق وتنظّم البيانات وتبسّط العمليات اليومية.'],
      ['05', 'أتمتة الأعمال', 'مسارات عمل مؤتمتة تقلل المهام المتكررة وترفع الكفاءة التشغيلية.'],
      ['06', 'حلول مدعومة بالذكاء الاصطناعي', 'مساعدون أذكياء وتطبيقات مخصصة لمعالجة تحديات محددة في عملك.']
    ],
    appEye: 'منهجنا', appH2: 'استكشف مجالات خبرتنا',
    approachTabs: [
      { key: 'marketing', label: 'التسويق الرقمي', h: 'تسويق استراتيجي لنمو الأعمال', d: 'نساعد الشركات على الوصول للجمهور المناسب عبر الإعلانات الاستراتيجية والمحتوى الإبداعي وتحسين محركات البحث وتحسين الحملات المستمر.', pts: ['الإعلانات المدفوعة واستحواذ العملاء', 'المحتوى الإبداعي والحضور الرقمي', 'التتبع والتحليلات وتحسين التحويلات'], img: IMG_FILM },
      { key: 'software', label: 'تطوير البرمجيات', h: 'برمجيات مخصصة مبنية حول عملك', d: 'نصمّم ونطوّر المواقع وتطبيقات الويب وأنظمة الأعمال المخصصة بما يلائم عملياتك.', pts: ['المواقع ومنصات التجارة الإلكترونية', 'أنظمة CRM وERP وإدارة الأعمال', 'التكاملات المخصصة وتطبيقات الويب'], img: IMG_WEB },
      { key: 'ai', label: 'حلول الذكاء الاصطناعي', h: 'أتمتة ذكية للشركات الحديثة', d: 'نبني مساعدين أذكياء ومسارات عمل مؤتمتة لتقليل المهام المتكررة ورفع كفاءة الأعمال.', pts: ['مساعدو ووكلاء الذكاء الاصطناعي', 'أتمتة العمليات وسير العمل', 'تطبيقات وتحليلات ذكاء اصطناعي مخصصة'], img: IMG_BRAND }
    ],
    workEye: '47 LAB · أعمال مختارة', workH2: 'مشاريع مختارة وأعمال إبداعية',
    workSub: 'استكشف مجموعة مختارة من المشاريع الرقمية والمفاهيم الإبداعية والحملات التسويقية والحلول البرمجية من تطوير 47 Agency.',
    exploreLab: 'استكشف 47 LAB',
    filters: [['all', 'الكل'], ['Digital Marketing', 'التسويق الرقمي'], ['Software Development', 'تطوير البرمجيات'], ['Branding', 'الهوية البصرية'], ['Design', 'التصميم'], ['Digital', 'رقمي']],
    indEye: 'القطاعات', indH2: 'القطاعات التي نساعدها على النمو',
    indSub: 'نعمل مع شركات من مختلف القطاعات ونطوّر استراتيجيات تسويق وحلولاً رقمية مصممة لأهدافها التجارية.',
    industries: [
      ['01', 'التجارة الإلكترونية والتجزئة', 'التسويق الرقمي وتطوير المتاجر وتحسين التحويلات لعلامات التجارة والتجزئة.'],
      ['02', 'العقارات', 'حملات توليد العملاء المحتملين ومواقع العقارات وأنظمة CRM والحلول الرقمية.'],
      ['03', 'الخدمات المهنية', 'تسويق رقمي استراتيجي وحلول برمجية مخصصة للشركات الخدمية.'],
      ['04', 'التقنية والبرمجيات كخدمة', 'استراتيجيات استحواذ العملاء ومواقع المنتجات وتطوير البرمجيات لشركات التقنية.'],
      ['05', 'الضيافة والمطاعم', 'الحضور الرقمي والمحتوى الإبداعي والحملات الإعلانية واستحواذ العملاء لقطاع الضيافة.'],
      ['06', 'شركات B2B', 'توليد العملاء المحتملين ومواقع الأعمال وأنظمة CRM وأتمتة سير العمل.']
    ],
    methEye: 'منهجية 47', methH2: 'أربع مراحل. اتجاه واضح واحد', exploreProc: 'استكشف آلية العمل',
    phases: [
      ['المرحلة 01', 'الاكتشاف والبحث', 'نبدأ بفهم عملك وأهدافك وجمهورك وتحدياتك الحالية لتحديد الفرص المناسبة.', ['اكتشاف الأعمال', 'دراسة السوق والمنافسين', 'تقييم الوضع الحالي', 'متطلبات المشروع']],
      ['المرحلة 02', 'الاستراتيجية والتخطيط', 'نضع استراتيجية واضحة ونحدد الأولويات ومؤشرات الأداء وخارطة طريق التنفيذ.', ['التخطيط الاستراتيجي', 'خارطة طريق المشروع', 'تحديد مؤشرات الأداء', 'التخطيط الإبداعي والتقني']],
      ['المرحلة 03', 'التنفيذ والتطوير', 'نحوّل الاستراتيجية إلى واقع عبر تنفيذ الحملات والإنتاج الإبداعي وتطوير البرمجيات والاختبار.', ['تنفيذ الحملات', 'الإنتاج الإبداعي', 'تطوير البرمجيات', 'ضمان الجودة']],
      ['المرحلة 04', 'التحسين والنمو', 'نراقب الأداء ونقيّم النتائج ونحدد فرص التحسين لدعم نمو مستدام للأعمال.', ['مراقبة الأداء', 'الاختبار والتحسين', 'إعداد التقارير', 'التحسين المستمر']]
    ],
    reachEye: '47 Agency · وصول عالمي', reachH2: 'نبني نمواً رقمياً بلا حدود',
    reachSub: 'انطلاقاً من مقرنا في إسطنبول، نعمل مع الشركات في الشرق الأوسط والخليج والأسواق العالمية.',
    insEye: 'رؤى 47', insH2: 'مقالات في النمو الرقمي والتقنية',
    insSub: 'استكشف رؤى عملية واستراتيجيات حول التسويق الرقمي وتطوير البرمجيات وحلول الذكاء الاصطناعي للأعمال.',
    browseIns: 'تصفح جميع المقالات',
    articles: [
      { cat: 'التسويق الرقمي', title: 'لماذا يُعد تتبّع التسويق الدقيق أساسياً لنمو الأعمال؟', desc: 'تعرّف على كيف يساعد تتبّع التحويلات الموثوق وبيانات الطرف الأول في فهم أداء الحملات واتخاذ قرارات أفضل.', featured: true },
      { cat: 'تطوير البرمجيات', title: 'متى يحتاج عملك إلى برمجيات مخصصة؟', desc: 'اكتشف العلامات التي تشير إلى تجاوز عملك للأدوات الجاهزة وكيف تحسّن البرمجيات المخصصة العمليات.' },
      { cat: 'الذكاء الاصطناعي والأتمتة', title: 'كيف تحسّن أتمتة الذكاء الاصطناعي عمليات الشركات؟', desc: 'طرق عملية لاستخدام الأتمتة المدعومة بالذكاء الاصطناعي في تقليل المهام المتكررة ورفع الكفاءة.' }
    ],
    faqEye: 'الأسئلة الشائعة', faqH2: 'أسئلة نسمعها قبل كل مشروع', faqCta: 'اسألنا سؤالاً',
    faqs: [
      ['ما الخدمات التي تقدمها 47 Agency؟', 'نقدم التسويق الرقمي وتطوير البرمجيات وحلول الذكاء الاصطناعي، وتشمل الإعلانات المدفوعة وSEO وصناعة المحتوى والمواقع والمتاجر وأنظمة CRM وERP وأتمتة الأعمال.'],
      ['أين يقع مقر 47 Agency؟', 'يقع مقرنا في إسطنبول، تركيا، ونعمل مع الشركات في الشرق الأوسط والخليج والأسواق العالمية.'],
      ['كيف يمكنني بدء مشروع؟', 'يمكنك التواصل معنا عبر نموذج طلب المشروع أو مراسلتنا على info@47agency.site ليراجع فريقنا متطلباتك ويناقش الخطوات التالية.'],
      ['هل تعملون مع عملاء دوليين؟', 'نعم، نعمل عن بُعد مع شركات في مختلف الأسواق والمناطق الزمنية.'],
      ['هل تقدمون خدمات تسويق شهرية؟', 'نعم، نقدم خدمات تسويق رقمي مستمرة تشمل الإعلانات المدفوعة وإدارة التواصل وصناعة المحتوى وSEO وتقارير الأداء.'],
      ['هل تطوّرون برمجيات مخصصة؟', 'نعم، نطوّر المواقع وتطبيقات الويب ومنصات التجارة الإلكترونية وأنظمة CRM وERP وبرامج إدارة الأعمال المخصصة.'],
      ['كم تبلغ تكلفة المشروع؟', 'تعتمد التكلفة على النطاق والتعقيد والجدول الزمني ومتطلبات العمل. تواصل معنا للحصول على عرض مخصص.'],
      ['كم يستغرق تنفيذ المشروع؟', 'تعتمد المدة على حجم العمل وتعقيده، ويتم تحديد الجدول الزمني خلال مرحلة التخطيط.'],
      ['هل يمتلك العميل البرمجيات المخصصة؟', 'تُحدّد ملكية البرمجيات والوصول إلى الشفرة المصدرية وشروط الترخيص والتسليم في اتفاقية المشروع.'],
      ['هل يمكنكم التعاون مع فريقنا الحالي؟', 'نعم، يمكننا التعاون مع فرق التسويق والإبداع والتقنية والعمليات لديكم.']
    ],
    cntEye: 'ابدأ مشروعك', cntH2: 'لنتحدث عن مشروعك القادم',
    cntSub: 'أخبرنا عن عملك وأهدافك وتحدياتك، ولنستكشف كيف يمكننا المساعدة.',
    modSub: 'أخبرنا عن عملك وأهدافك وتحدياتك. سيراجع فريقنا طلبك ويتواصل معك لمناقشة الخطوات التالية.',
    lblEmail: 'البريد الإلكتروني', lblLocation: 'الموقع', valLocation: 'إسطنبول، تركيا',
    ftH3: 'لنبني الخطوة القادمة',
    ftDesc: 'تساعد 47 Agency الشركات على النمو من خلال التسويق الرقمي الاستراتيجي وتطوير البرمجيات المخصصة وحلول الذكاء الاصطناعي.',
    ftPages: 'الصفحات', ftCap: 'القدرات', ftFollow: 'تابعنا', ftServices: 'الخدمات', ftSocial: 'التواصل الاجتماعي', ftContact: 'تواصل معنا',
    capPaidAds: 'الإعلانات المدفوعة', capSeo: 'تحسين محركات البحث والتحليلات',
    ftBrandLine: 'استراتيجية وتقنية ونمو تحت سقف واحد',
    abtEye: 'عن 47 Agency', abtH1: 'وكالة رقمية مبنية لدفع الأعمال للأمام',
    abtSub: '47 Agency هي وكالة تسويق رقمي وتطوير برمجيات تساعد الشركات على تعزيز حضورها الرقمي والوصول إلى عملاء جدد وتحسين العمليات عبر التسويق الاستراتيجي والبرمجيات المخصصة والذكاء الاصطناعي.',
    abtSub2: 'من مقرنا في إسطنبول، نجمع بين التفكير الإبداعي والتخطيط الاستراتيجي والخبرة التقنية لبناء حلول عملية للشركات الإقليمية والدولية.',
    abtExpEye: 'خبراتنا',
    abtPillars: [
      ['01 · التسويق الرقمي', 'التسويق الرقمي', 'نطوّر حملات تسويقية استراتيجية تساعد الشركات على الوصول للجمهور المناسب وتوليد الطلب وتحسين الأداء التجاري.'],
      ['02 · تطوير البرمجيات', 'تطوير البرمجيات', 'نبني المواقع وتطبيقات الويب ومنصات التجارة الإلكترونية وأنظمة الأعمال المصممة وفق الاحتياجات الفعلية.'],
      ['03 · حلول الذكاء الاصطناعي', 'حلول الذكاء الاصطناعي', 'نطوّر مساعدين أذكياء ومسارات عمل مؤتمتة وتطبيقات ذكاء اصطناعي تساعد الشركات على العمل بكفاءة أعلى.']
    ],
    abtPhiEye: 'فلسفتنا', abtPhiH2: 'يجب أن تعمل التقنية والتسويق معاً.',
    abtPhiSub: 'نؤمن بأن الحلول الرقمية الفعالة تبدأ بفهم العمل وتحديد تحدياته وبناء الاستراتيجية الصحيحة لنمو طويل الأمد.',
    whyEye: 'لماذا 47 Agency', whyH2: 'مبنية حول عملك',
    whySub: 'نجمع بين استراتيجية التسويق والتنفيذ الإبداعي وتطوير البرمجيات لبناء حلول تتمحور حول أهداف عملك.',
    whyItems: [
      ['01', 'تفكير استراتيجي', 'نبدأ بأهداف عملك قبل اقتراح الحلول.'],
      ['02', 'خبرة متكاملة', 'التسويق والإبداع والبرمجيات والذكاء الاصطناعي في تناغم واحد.'],
      ['03', 'حلول مخصصة', 'حلول مصممة لعملك بدلاً من القوالب الجاهزة.'],
      ['04', 'تواصل واضح', 'نطاق عمل محدد وتواصل شفاف وتنفيذ منظم.'],
      ['05', 'نمو طويل الأمد', 'تركيز على بناء قدرات رقمية مستدامة وتحسين الأداء التجاري.']
    ],
    abtClose: 'مقرنا في إسطنبول. نعمل مع الشركات حول العالم',
    spEye: '47 Agency · الخدمات', spH1: 'ثلاثة أقسام. وكالة واحدة',
    spSub: 'من استحواذ العملاء إلى البرمجيات المخصصة والأتمتة الذكية، صُممت خدماتنا لمساعدة الشركات على النمو والعمل بكفاءة أكبر.',
    serviceDivisions: [
      {
        tone: 'inset-dark fluted', code: '01 / التسويق الرقمي', title: 'تسويق رقمي يدفع النمو',
        desc: 'نجمع بين الاستراتيجية والإبداع والإعلانات والبيانات لمساعدة الشركات على جذب العملاء وتعزيز حضورها الرقمي وتحسين أداء التسويق.',
        cta: 'ناقش مشروعك التسويقي',
        items: [
          ['الإعلانات المدفوعة', 'حملات إعلانية استراتيجية عبر Meta وGoogle وTikTok وLinkedIn وSnapchat.'],
          ['إدارة شبكات التواصل', 'استراتيجية المحتوى والتخطيط والنشر وإدارة المجتمع وتنمية الحسابات.'],
          ['صناعة المحتوى', 'إنتاج محتوى إبداعي وتصاميم إعلانية وأصول بصرية وباقات محتوى شهرية.'],
          ['تحسين محركات البحث (SEO)', 'استراتيجيات لتحسين الظهور العضوي والترتيب وجذب زيارات مؤهلة.'],
          ['AEO وGEO', 'تحسين الظهور في محركات الإجابة ومحركات البحث المدعومة بالذكاء الاصطناعي.'],
          ['تطوير صفحات الهبوط', 'صفحات هبوط موجهة للتحويل مصممة حول أهداف الحملات ورحلة العميل.'],
          ['تحسين معدل التحويل (CRO)', 'تحسينات مبنية على البيانات للمواقع وصفحات الهبوط ورحلات العملاء.'],
          ['التتبع والتحليلات', 'تتبع التحويلات وتكاملات التتبع من جهة الخادم ولوحات التحليلات وتقارير الأداء.'],
          ['الهوية والإخراج الإبداعي', 'هويات بصرية وأدلة إرشادية وأنظمة إبداعية متسقة عبر المنصات الرقمية.']
        ]
      },
      {
        tone: 'band-light', code: '02 / تطوير البرمجيات', title: 'برمجيات مخصصة مبنية لعملك',
        desc: 'نصمم ونطوّر المنتجات الرقمية والمواقع وأنظمة الأعمال المصممة وفق أهدافك وسير عملك.',
        cta: 'ناقش مشروعك البرمجي',
        items: [
          ['تطوير المواقع', 'مواقع احترافية مبنية حول الهوية وتجربة المستخدم والأداء وأهداف العمل.'],
          ['تطبيقات الويب', 'تطبيقات مخصصة لحل مشكلات تجارية محددة ودعم العمليات اليومية.'],
          ['تطوير التجارة الإلكترونية', 'متاجر ومنصات بيع مصممة لتجربة تسوق سلسة وقابلية للتوسع.'],
          ['أنظمة CRM', 'أنظمة لإدارة العملاء والعملاء المحتملين ومسارات المبيعات وأنشطة الفريق.'],
          ['أنظمة ERP', 'منصات تربط العمليات والمالية والموظفين والمشاريع وسير العمل الداخلي.'],
          ['أنظمة إدارة الأعمال', 'أنظمة داخلية مخصصة لمركزية المعلومات ورفع الكفاءة التشغيلية.'],
          ['تكاملات API', 'ربط بوابات الدفع وأنظمة CRM والمخزون والأدوات الخارجية.'],
          ['تطبيقات الويب والموبايل', 'تطبيقات رقمية مخصصة مبنية وفق متطلبات العمل والمستخدم.']
        ]
      },
      {
        tone: 'inset-dark fluted', code: '03 / حلول الذكاء الاصطناعي', title: 'حلول ذكية للشركات الحديثة',
        desc: 'نبني أدوات وأنظمة أتمتة مدعومة بالذكاء الاصطناعي لتبسيط سير العمل وتقليل المهام المتكررة.',
        cta: 'ناقش مشروع الذكاء الاصطناعي',
        items: [
          ['وكلاء ومساعدو AI', 'مساعدون مخصصون لدعم مهام الأعمال والتفاعل مع العملاء والعمليات الداخلية.'],
          ['روبوتات المحادثة (Chatbots)', 'حلول محادثة ذكية لدعم العملاء وتأهيل العملاء المحتملين واسترجاع المعلومات.'],
          ['أتمتة سير العمل', 'أتمتة العمليات المتكررة وربط الأدوات لتحسين الكفاءة التشغيلية.'],
          ['التحليلات المدعومة بـ AI', 'تحويل بيانات الأعمال إلى رؤى عملية للتخطيط واتخاذ القرار.'],
          ['تطبيقات AI المخصصة', 'تطبيقات مبنية حول متطلبات تجارية وتشغيلية محددة.'],
          ['تكاملات الذكاء الاصطناعي', 'دمج قدرات الذكاء الاصطناعي في المواقع والتطبيقات والأنظمة الحالية.']
        ]
      }
    ],
    labEye: '47 LAB', labH1: 'أفكار تتحول إلى تجارب رقمية',
    labSub: 'مجموعة من المشاريع المختارة والمفاهيم الإبداعية والحملات التسويقية والحلول الرقمية التي طوّرتها 47 Agency.',
    prEye: 'آلية العمل', prH1: 'أربع مراحل. اتجاه واضح واحد',
    prSub: 'كل مشروع يبدأ بفهم العمل. تجمع عمليتنا بين البحث والتخطيط الاستراتيجي والتنفيذ والتحسين المستمر لتقديم حلول متوافقة مع أهدافك.',
    prStmt: 'من فهم احتياجاتك إلى تسليم الحلول',
    inEye: 'رؤى 47', inH1: 'رؤى في النمو الرقمي والتقنية والأعمال',
    inSub: 'منظورات عملية حول التسويق الرقمي وتطوير البرمجيات والذكاء الاصطناعي والاستراتيجيات التي تشكّل الأعمال الحديثة.',
    form: {
      name: 'الاسم الكامل', namePh: 'أدخل اسمك الكامل',
      company: 'اسم الشركة', companyPh: 'أدخل اسم الشركة',
      email: 'البريد الإلكتروني', emailPh: 'أدخل بريدك الإلكتروني',
      website: 'الموقع الإلكتروني (اختياري)', websitePh: 'موقعك أو صفحتك على التواصل الاجتماعي',
      service: 'الخدمة المطلوبة',
      services: ['التسويق الرقمي', 'تطوير البرمجيات', 'حلول الذكاء الاصطناعي', 'عدة خدمات', 'غير متأكد بعد'],
      budget: 'الميزانية المتوقعة (اختياري)',
      budgets: ['$1,500–$3,000', '$3,000–$5,000', '$5,000–$10,000', '$10,000+', 'المناقشة لاحقاً'],
      details: 'تفاصيل المشروع', detailsPh: 'أخبرنا عن عملك ومتطلبات المشروع وأهدافك والجدول الزمني المتوقع.',
      submit: 'إرسال طلب المشروع',
      previewNotice: 'وضع المعاينة — لم يتم ربط خادم إرسال مباشر بعد. يرجى مراسلة info@47agency.site مباشرة أو ربط النموذج بالخادم.'
    },
    conceptNote: 'مشروع مفهومي مستقل طوّرته 47 Agency لاستكشاف حلول إبداعية وتقنية.',
    internalNote: 'مشروع داخلي طوّرته 47 Agency لدعم عملياتها وقدراتها الرقمية.',
    typeLabels: { 'Client Project': 'مشروع عميل', 'Internal Project': 'مشروع داخلي', 'Concept Project': 'مشروع مفهومي', 'Demo Project': 'مشروع تجريبي' }
  },
  tr: {
    preloaderTag: 'STRATEJİ · TEKNOLOJİ · BÜYÜME',
    navHome: 'Ana Sayfa', navAbout: 'Hakkımızda', navServices: 'Hizmetler', navWork: 'Çalışmalarımız', navProcess: 'Süreç', navInsights: 'İçgörüler',
    ctaStart: 'Proje Başlat', startYourProj: 'Projenizi Başlatın', heroSecCta: 'Hizmetlerimizi Keşfedin',
    heroEye: 'Dijital Pazarlama · Yazılım Geliştirme · Yapay Zeka',
    heroH1: 'İşletmeler İçin Dijital Büyüme, Yazılım ve Yapay Zeka Çözümleri',
    heroSub: 'Stratejik dijital pazarlama, performans odaklı reklamcılık, özel yazılım geliştirme ve yapay zeka çözümleriyle işletmelerin büyümesine yardımcı oluyoruz.',
    whoEye: 'Biz Kimiz', whoH2: 'Tek Ajans. Üç Uzmanlık Alanı',
    whoSub: 'Müşteri kazanmak, operasyonları iyileştirmek ve uzun vadeli büyüme oluşturmak için dijital pazarlama, yazılım geliştirme ve yapay zeka çözümlerini bir araya getiriyoruz.',
    whoCards: [
      ['01', 'Dijital Pazarlama', 'Müşteri çekmek ve ölçülebilir büyüme sağlamak için stratejik reklamcılık, yaratıcı içerik ve SEO çözümleri.'],
      ['02', 'Yazılım Geliştirme', 'İş ihtiyaçlarınıza göre tasarlanmış özel web siteleri, web uygulamaları, CRM, ERP ve yönetim sistemleri.'],
      ['03', 'Yapay Zeka Çözümleri', 'İş akışlarını basitleştiren ve verimliliği artıran akıllı asistanlar ve otomasyon çözümleri.'],
      ['04', 'İş Odaklı Çözümler', 'Gerçek iş zorluklarını çözmek ve uzun vadeli büyümeyi desteklemek için pratik dijital çözümler.']
    ],
    platEye: 'Platformlar ve Teknolojiler', platH2: 'Modern İşletmeler İçin Tasarlandı',
    platSub: 'İş hedeflerinize göre seçilmiş pazarlama platformları ve modern teknolojiler.',
    mktPlatformsLabel: 'Pazarlama Platformları', techStackLabel: 'Teknoloji Yığını',
    stmtEye: 'Yaklaşımımız', stmtH2: 'Strateji, Teknoloji ve Büyüme. Tek Çatı Altında',
    svcEye: 'Hizmetlerimiz', svcH2: 'Üç Bölüm. Tek Ajans', viewAllSvc: 'Tüm Hizmetleri Gör',
    divMarketing: 'Dijital Pazarlama', divSoftware: 'Yazılım Geliştirme', divAI: 'Yapay Zeka Çözümleri',
    homeServices: [
      ['01', 'Dijital Pazarlama', 'Ücretli reklamcılık, sosyal medya yönetimi, içerik üretimi, SEO, açılış sayfaları, dönüşüm optimizasyonu ve pazarlama analitiği.'],
      ['02', 'Yazılım Geliştirme', 'Özel web siteleri, web uygulamaları, e-ticaret platformları, CRM, ERP ve iş yazılımları.'],
      ['03', 'Yapay Zeka Çözümleri', 'Yapay zeka asistanları, akıllı ajanlar, iş akışı otomasyonu, özel AI uygulamaları ve veri analitiği.']
    ],
    solEye: 'Dijital Çözümler', solH2: 'İş Büyümesini Destekleyen Çözümler', exploreWork: 'Çalışmalarımızı Keşfedin',
    solutions: [
      ['01', 'Performans Pazarlaması', 'Nitelikli müşteri çekmek ve dönüşümleri artırmak için stratejik ücretli reklam kampanyaları.'],
      ['02', 'Web Siteleri ve Uygulamalar', 'Markanız ve iş hedefleriniz etrafında oluşturulmuş profesyonel dijital deneyimler.'],
      ['03', 'E-Ticaret Çözümleri', 'Müşteri deneyimini ve satış büyümesini destekleyen çevrimiçi mağazalar.'],
      ['04', 'CRM ve ERP Sistemleri', 'Ekipleri birleştiren ve günlük operasyonları kolaylaştıran özel yönetim sistemleri.'],
      ['05', 'İş Otomasyonu', 'Tekrarlayan görevleri azaltan ve operasyonel verimliliği artıran otomatik iş akışları.'],
      ['06', 'Yapay Zeka Destekli Çözümler', 'Belirli iş zorluklarını çözmek için akıllı asistanlar ve özel AI uygulamaları.']
    ],
    appEye: 'Yaklaşımımız', appH2: 'Uzmanlık Alanlarımızı Keşfedin',
    approachTabs: [
      { key: 'marketing', label: 'Dijital Pazarlama', h: 'İş Büyümesi İçin Stratejik Pazarlama', d: 'Stratejik reklamcılık, yaratıcı içerik, SEO ve sürekli kampanya optimizasyonu ile doğru kitleye ulaşın.', pts: ['Ücretli reklamcılık ve müşteri kazanımı', 'Yaratıcı içerik ve dijital varlık', 'Takip, analitik ve dönüşüm optimizasyonu'], img: IMG_FILM },
      { key: 'software', label: 'Yazılım Geliştirme', h: 'İşinize Özel Geliştirilen Yazılım', d: 'Operasyonlarınıza uygun web siteleri, web uygulamaları ve özel iş sistemleri tasarlıyor ve geliştiriyoruz.', pts: ['Web siteleri ve e-ticaret platformları', 'CRM, ERP ve yönetim sistemleri', 'Özel entegrasyonlar ve web uygulamaları'], img: IMG_WEB },
      { key: 'ai', label: 'Yapay Zeka Çözümleri', h: 'Modern İşletmeler İçin Akıllı Otomasyon', d: 'Tekrarlayan görevleri azaltan ve verimliliği artıran akıllı asistanlar ve otomatik iş akışları oluşturuyoruz.', pts: ['Yapay zeka ajanları ve asistanları', 'İş akışı ve süreç otomasyonu', 'Özel AI uygulamaları ve analitik'], img: IMG_BRAND }
    ],
    workEye: '47 LAB · Seçilmiş Çalışmalar', workH2: 'Seçilmiş Projeler ve Yaratıcı Çalışmalar',
    workSub: '47 Agency tarafından geliştirilen dijital projeleri, yaratıcı konseptleri, pazarlama kampanyalarını ve yazılım çözümlerini keşfedin.',
    exploreLab: '47 LAB’ı Keşfet',
    filters: [['all', 'Tümü'], ['Digital Marketing', 'Dijital Pazarlama'], ['Software Development', 'Yazılım Geliştirme'], ['Branding', 'Markalama'], ['Design', 'Tasarım'], ['Digital', 'Dijital']],
    indEye: 'Sektörler', indH2: 'Büyümesine Katkı Sağladığımız Sektörler',
    indSub: 'Farklı sektörlerdeki işletmelerle çalışarak ticari hedeflerine uygun pazarlama stratejileri ve dijital çözümler geliştiriyoruz.',
    industries: [
      ['01', 'E-Ticaret ve Perakende', 'Çevrimiçi mağazalar ve perakende markaları için dijital pazarlama, e-ticaret ve dönüşüm optimizasyonu.'],
      ['02', 'Gayrimenkul', 'Gayrimenkul işletmeleri için potansiyel müşteri kampanyaları, emlak siteleri ve CRM sistemleri.'],
      ['03', 'Profesyonel Hizmetler', 'Hizmet odaklı şirketler için stratejik dijital pazarlama ve özel yazılım çözümleri.'],
      ['04', 'Teknoloji ve SaaS', 'Teknoloji işletmeleri için müşteri kazanım stratejileri, ürün siteleri ve yazılım geliştirme.'],
      ['05', 'Otelcilik ve Restoranlar', 'Konaklama ve gastronomi markaları için dijital varlık, içerik ve reklam kampanyaları.'],
      ['06', 'B2B İşletmeler', 'B2B şirketler için potansiyel müşteri kazanımı, kurumsal siteler, CRM ve otomasyon.']
    ],
    methEye: '47 Yöntemi', methH2: 'Dört Aşama. Tek Net Yön', exploreProc: 'Sürecimizi Keşfedin',
    phases: [
      ['AŞAMA 01', 'Keşif ve Araştırma', 'Doğru fırsatları belirlemek için işletmenizi, hedeflerinizi, kitlenizi ve mevcut zorluklarınızı anlamakla başlıyoruz.', ['İş analizi', 'Pazar ve rakip araştırması', 'Mevcut durum değerlendirmesi', 'Proje gereksinimleri']],
      ['AŞAMA 02', 'Strateji ve Planlama', 'Net bir strateji oluşturuyor, öncelikleri, KPI hedeflerini ve uygulama yol haritasını belirliyoruz.', ['Stratejik planlama', 'Proje yol haritası', 'KPI tanımlama', 'Yaratıcı ve teknik planlama']],
      ['AŞAMA 03', 'Uygulama ve Geliştirme', 'Ekibimiz stratejiyi kampanya yürütme, yaratıcı üretim, yazılım geliştirme ve testlerle hayata geçiriyor.', ['Kampanya yönetimi', 'Yaratıcı üretim', 'Yazılım geliştirme', 'Kalite güvence']],
      ['AŞAMA 04', 'Optimizasyon ve Büyüme', 'Sürdürülebilir büyümeyi desteklemek için performansı inceliyor ve çözümü sürekli optimize ediyoruz.', ['Performans izleme', 'Test ve optimizasyon', 'Raporlama', 'Sürekli iyileştirme']]
    ],
    reachEye: '47 Agency · Küresel Erişim', reachH2: 'Sınır Tanımayan Dijital Büyüme',
    reachSub: 'İstanbul merkezli olarak Orta Doğu, Körfez bölgesi ve uluslararası pazarlardaki işletmelerle çalışıyoruz.',
    insEye: '47 İçgörüler', insH2: 'Dijital Büyüme ve Teknoloji İçgörüleri',
    insSub: 'Dijital pazarlama, yazılım geliştirme ve yapay zeka destekli iş çözümleri hakkında pratik perspektifler.',
    browseIns: 'Tüm İçerikleri Gör',
    articles: [
      { cat: 'Dijital Pazarlama', title: 'Daha İyi Pazarlama Takibi İş Büyümesi İçin Neden Önemlidir?', desc: 'Güvenilir dönüşüm takibi ve birinci taraf verilerinin kampanya performansını anlamaya nasıl yardımcı olduğunu keşfedin.', featured: true },
      { cat: 'Yazılım Geliştirme', title: 'İşletmeniz Ne Zaman Özel Yazılıma İhtiyaç Duyar?', desc: 'Genel araçların yetersiz kaldığını gösteren işaretleri ve özel yazılımın operasyonları nasıl iyileştirdiğini inceleyin.' },
      { cat: 'Yapay Zeka ve Otomasyon', title: 'Yapay Zeka Otomasyonu İş Operasyonlarını Nasıl İyileştirir?', desc: 'Tekrarlayan görevleri azaltmak ve verimliliği artırmak için pratik AI otomasyon yöntemleri.' }
    ],
    faqEye: 'Sıkça Sorulan Sorular', faqH2: 'Her Proje Öncesi Duyduğumuz Sorular', faqCta: 'Bize Soru Sorun',
    faqs: [
      ['47 Agency hangi hizmetleri sunuyor?', 'Dijital pazarlama, yazılım geliştirme ve yapay zeka çözümleri sunuyoruz.'],
      ['47 Agency nerede bulunuyor?', 'İstanbul, Türkiye merkezliyiz ve uluslararası pazarlarla çalışıyoruz.'],
      ['Bir projeye nasıl başlayabilirim?', 'Proje talep formumuzu doldurarak veya info@47agency.site adresine e-posta göndererek bize ulaşabilirsiniz.'],
      ['Uluslararası müşterilerle çalışıyor musunuz?', 'Evet, farklı pazarlarda ve zaman dilimlerinde uzaktan çalışıyoruz.'],
      ['Aylık pazarlama hizmetleri sunuyor musunuz?', 'Evet, ücretli reklamcılık, sosyal medya yönetimi, içerik üretimi, SEO ve raporlama sunuyoruz.'],
      ['Özel yazılım geliştiriyor musunuz?', 'Evet, web siteleri, web uygulamaları, e-ticaret, CRM ve ERP sistemleri geliştiriyoruz.'],
      ['Proje maliyetleri ne kadar?', 'Fiyatlandırma kapsam, karmaşıklık ve zaman çizelgesine bağlıdır. Özel teklif için bize ulaşın.'],
      ['Bir proje ne kadar sürer?', 'Süre, işin kapsamına göre planlama aşamasında belirlenir.'],
      ['Müşteriler özel yazılımların sahibi oluyor mu?', 'Mülkiyet, kaynak kodu erişimi ve teslim koşulları proje sözleşmesinde tanımlanır.'],
      ['Mevcut ekibimizle çalışabilir misiniz?', 'Evet, şirket içi pazarlama, kreatif ve teknik ekiplerinizle iş birliği yapabiliriz.']
    ],
    cntEye: 'Proje Başlat', cntH2: 'Bir Sonraki Projenizi Konuşalım',
    cntSub: 'İşletmenizden, hedeflerinizden ve zorluklarınızdan bahsedin. Size nasıl yardımcı olabileceğimizi keşfedelim.',
    modSub: 'İşletmenizden ve hedeflerinizden bahsedin. Ekibimiz talebinizi inceleyip size dönüş yapacaktır.',
    lblEmail: 'E-posta', lblLocation: 'Konum', valLocation: 'İstanbul, Türkiye',
    ftH3: 'Bir sonraki adımı birlikte kuralım',
    ftDesc: '47 Agency; stratejik dijital pazarlama, özel yazılım geliştirme ve yapay zeka çözümleriyle işletmelerin büyümesine yardımcı olur.',
    ftPages: 'Sayfalar', ftCap: 'Yetenekler', ftFollow: 'Takip Et', ftServices: 'Hizmetler', ftSocial: 'Sosyal Medya', ftContact: 'İletişim',
    capPaidAds: 'Ücretli Reklamcılık', capSeo: 'SEO ve Analitik',
    ftBrandLine: 'Strateji, Teknoloji ve Büyüme. Tek Çatı Altında',
    abtEye: '47 Agency Hakkında', abtH1: 'İşletmeleri İleriye Taşımak İçin Kurulan Dijital Ajans',
    abtSub: '47 Agency, stratejik pazarlama, özel yazılım ve yapay zeka çözümleriyle işletmelerin dijital varlıklarını güçlendirmesine yardımcı olan bir ajanstır.',
    abtSub2: 'İstanbul merkezli olarak bölgesel ve uluslararası işletmeler için pratik çözümler geliştiriyoruz.',
    abtExpEye: 'Uzmanlığımız',
    abtPillars: [
      ['01 · Dijital Pazarlama', 'Dijital Pazarlama', 'Doğru kitleye ulaşmak ve ticari performansı iyileştirmek için stratejik kampanyalar geliştiriyoruz.'],
      ['02 · Yazılım Geliştirme', 'Yazılım Geliştirme', 'Gerçek operasyonel ihtiyaçlara göre tasarlanmış web siteleri, uygulamalar ve iş sistemleri geliştiriyoruz.'],
      ['03 · Yapay Zeka Çözümleri', 'Yapay Zeka Çözümleri', 'İşletmelerin daha verimli çalışmasına yardımcı olan akıllı asistanlar ve otomatik iş akışları geliştiriyoruz.']
    ],
    abtPhiEye: 'Felsefemiz', abtPhiH2: 'Teknoloji ve pazarlama birlikte çalışmalıdır.',
    abtPhiSub: 'Etkili dijital çözümlerin, işi anlamak ve uzun vadeli büyüme için doğru stratejiyi kurmakla başladığına inanıyoruz.',
    whyEye: 'Neden 47 Agency', whyH2: 'İşletmenizin Etrafında Şekillendi',
    whySub: 'Pazarlama stratejisini, yaratıcı uygulamayı ve yazılım geliştirmeyi iş hedefleriniz etrafında birleştiriyoruz.',
    whyItems: [
      ['01', 'Stratejik Düşünme', 'Çözüm önermeden önce iş hedeflerinizle başlıyoruz.'],
      ['02', 'Entegre Uzmanlık', 'Pazarlama, tasarım, yazılım ve yapay zeka yetkinlikleri bir arada.'],
      ['03', 'Özel Çözümler', 'Hazır şablonlar yerine işinize özel tasarlanmış çözümler.'],
      ['04', 'Net İletişim', 'Tanımlı proje kapsamları, şeffaf iletişim ve düzenli uygulama.'],
      ['05', 'Uzun Vadeli Büyüme', 'Sürdürülebilir dijital yetkinlikler ve iş performansı odaklı yaklaşım.']
    ],
    abtClose: 'İstanbul Merkezli. Dünya Çapında İşletmelerle Çalışıyoruz',
    spEye: '47 Agency · Hizmetler', spH1: 'Üç Bölüm. Tek Ajans',
    spSub: 'Müşteri kazanımından özel yazılıma ve akıllı otomasyona kadar hizmetlerimiz işletmelerin büyümesine yardımcı olmak için tasarlandı.',
    serviceDivisions: [
      {
        tone: 'inset-dark fluted', code: '01 / Dijital Pazarlama', title: 'Büyümeyi Destekleyen Dijital Pazarlama',
        desc: 'Müşteri çekmek ve pazarlama performansını iyileştirmek için strateji, yaratıcılık, reklamcılık ve veriyi birleştiriyoruz.',
        cta: 'Pazarlama Projenizi Konuşalım',
        items: [
          ['Ücretli Reklamcılık', 'Meta, Google, TikTok, LinkedIn ve Snapchat platformlarında stratejik kampanyalar.'],
          ['Sosyal Medya Yönetimi', 'Sosyal medya stratejisi, içerik planlama, yayınlama ve topluluk yönetimi.'],
          ['İçerik Üretimi', 'Yaratıcı içerik, reklam görselleri ve aylık içerik paketleri.'],
          ['SEO', 'Organik görünürlüğü ve nitelikli trafiği artırmaya yönelik stratejiler.'],
          ['AEO ve GEO', 'Yapay zeka destekli arama deneyimlerinde marka görünürlüğünü artırma.'],
          ['Açılış Sayfası Geliştirme', 'Kampanya hedeflerine göre dönüşüm odaklı açılış sayfaları.'],
          ['Dönüşüm Oranı Optimizasyonu', 'Web siteleri ve müşteri yolculukları için veri odaklı iyileştirmeler.'],
          ['Takip ve Analitik', 'Dönüşüm takibi, sunucu taraflı entegrasyonlar ve performans raporlaması.'],
          ['Markalama ve Kreatif Yönelim', 'Görsel kimlikler, marka kılavuzları ve tutarlı dijital marka deneyimleri.']
        ]
      },
      {
        tone: 'band-light', code: '02 / Yazılım Geliştirme', title: 'İşinize Özel Geliştirilen Yazılım',
        desc: 'Hedeflerinize ve iş akışlarınıza uygun dijital ürünler, web siteleri ve iş sistemleri geliştiriyoruz.',
        cta: 'Yazılım Projenizi Konuşalım',
        items: [
          ['Web Sitesi Geliştirme', 'Marka kimliğine ve iş hedeflerine uygun profesyonel web siteleri.'],
          ['Web Uygulamaları', 'Belirli iş problemlerini çözen özel web uygulamaları.'],
          ['E-Ticaret Geliştirme', 'Kusursuz alışveriş deneyimi sunan özel çevrimiçi mağazalar.'],
          ['CRM Sistemleri', 'Müşteri adaylarını, satış hatlarını ve ekip faaliyetlerini düzenleyen sistemler.'],
          ['ERP Sistemleri', 'Operasyon, finans, çalışanlar ve projeleri birbirine bağlayan platformlar.'],
          ['İş Yönetim Sistemleri', 'Bilgiyi merkezileştiren ve verimliliği artıran özel iç sistemler.'],
          ['API Entegrasyonları', 'Ödeme ağ geçitleri, CRM ve envanter sistemlerini birbirine bağlama.'],
          ['Web ve Mobil Uygulamalar', 'İş ve kullanıcı gereksinimlerine göre geliştirilen özel uygulamalar.']
        ]
      },
      {
        tone: 'inset-dark fluted', code: '03 / Yapay Zeka Çözümleri', title: 'Modern İşletmeler İçin Akıllı Çözümler',
        desc: 'İş akışlarını basitleştiren ve tekrarlayan görevleri azaltan yapay zeka destekli araçlar geliştiriyoruz.',
        cta: 'Yapay Zeka Projenizi Konuşalım',
        items: [
          ['AI Ajanları ve Asistanlar', 'İş görevlerini ve müşteri etkileşimlerini destekleyen özel asistanlar.'],
          ['AI Sohbet Botları', 'Müşteri desteği ve aday nitelendirme için akıllı diyalog çözümleri.'],
          ['İş Akışı Otomasyonu', 'Tekrarlayan iş süreçlerini otomatikleştirerek verimliliği artırma.'],
          ['AI Destekli Analitik', 'İş verilerini karar alma için kullanışlı içgörülere dönüştürme.'],
          ['Özel AI Uygulamaları', 'Belirli operasyonel zorluklara yönelik özel yapay zeka uygulamaları.'],
          ['AI Entegrasyonları', 'Mevcut web sitelerine ve iş sistemlerine yapay zeka entegrasyonu.']
        ]
      }
    ],
    labEye: '47 LAB', labH1: 'Fikirlerden Dijital Deneyimlere',
    labSub: '47 Agency tarafından geliştirilen seçilmiş projeler, yaratıcı konseptler ve dijital çözümler.',
    prEye: 'Sürecimiz', prH1: 'Dört Aşama. Tek Net Yön',
    prSub: 'Her proje işletmeyi anlamakla başlar. Sürecimiz araştırma, strateji, uygulama ve sürekli optimizasyonu birleştirir.',
    prStmt: 'İhtiyaçlarınızı Anlamaktan Çözüm Teslim Etmeye',
    inEye: '47 İçgörüler', inH1: 'Dijital Büyüme, Teknoloji ve İş İçgörüleri',
    inSub: 'Dijital pazarlama, yazılım geliştirme ve yapay zeka üzerine pratik perspektifler.',
    form: {
      name: 'Ad Soyad', namePh: 'Adınızı ve soyadınızı girin',
      company: 'Şirket Adı', companyPh: 'Şirket adınızı girin',
      email: 'E-posta Adresi', emailPh: 'E-posta adresinizi girin',
      website: 'Web Sitesi (İsteğe Bağlı)', websitePh: 'Web siteniz veya sosyal medya sayfanız',
      service: 'İlgilenilen Hizmet',
      services: ['Dijital Pazarlama', 'Yazılım Geliştirme', 'Yapay Zeka Çözümleri', 'Birden Fazla Hizmet', 'Henüz Emin Değilim'],
      budget: 'Proje Bütçesi (İsteğe Bağlı)',
      budgets: ['$1,500–$3,000', '$3,000–$5,000', '$5,000–$10,000', '$10,000+', 'Daha Sonra Görüşelim'],
      details: 'Proje Detayları', detailsPh: 'İşletmenizden, gereksinimlerinizden, hedeflerinizden ve tahmini takviminizden bahsedin.',
      submit: 'Proje Talebi Gönder',
      previewNotice: 'Önizleme modu — canlı form sunucusu henüz bağlı değil. Lütfen doğrudan info@47agency.site adresine yazın.'
    },
    conceptNote: 'Yaratıcı ve teknik çözümleri keşfetmek amacıyla 47 Agency tarafından geliştirilen bağımsız konsept proje.',
    internalNote: '47 Agency’nin kendi operasyonlarını ve dijital yetkinliklerini desteklemek için geliştirilen dahili proje.',
    typeLabels: { 'Client Project': 'Müşteri Projesi', 'Internal Project': 'Dahili Proje', 'Concept Project': 'Konsept Proje', 'Demo Project': 'Demo Proje' }
  }
};

const PROJECTS = [
  { id: 'sw-1', cat: 'Software Development', type: 'Concept Project', title: 'E-commerce Platform & Conversion Tracking', desc: 'A custom online store concept pairing responsive commerce architecture with structured conversion tracking.', img: 'assets/sw-1.jpg' },
  { id: 'sw-2', cat: 'Software Development', type: 'Concept Project', title: 'B2B Business Management & Financial Portal', desc: 'A centralized management interface concept connecting teams, client records, and operational reporting.', img: 'assets/sw-2.jpg' },
  { id: 'dm-1', cat: 'Digital Marketing', type: 'Concept Project', title: 'E-commerce Advertising Campaign', desc: 'Strategic paid advertising direction focused on reaching qualified shoppers and improving conversions.', img: 'assets/dm-1.jpg' },
  { id: 'dm-2', cat: 'Digital Marketing', type: 'Concept Project', title: 'Performance Marketing Campaign', desc: 'Multi-step campaign concept structured around creative testing and audience targeting.', img: 'assets/dm-2.jpg' },
  { id: 'dm-3', cat: 'Digital Marketing', type: 'Concept Project', title: 'Multi-Channel Advertising Campaign', desc: 'Coordinated creative and advertising direction across major social and search platforms.', img: 'assets/dm-3.jpg' },
  { id: 'dm-4', cat: 'Digital Marketing', type: 'Concept Project', title: 'Creative Advertising Strategy', desc: 'Strategic messaging and creative asset planning tailored for commercial campaigns.', img: 'assets/dm-4.jpg' },
  { id: 'dm-5', cat: 'Digital Marketing', type: 'Concept Project', title: 'Digital Campaign Creative Direction', desc: 'Visual storytelling and campaign asset structure designed for digital attention.', img: 'assets/dm-5.jpg' },
  { id: 'br-1', cat: 'Branding', type: 'Concept Project', title: 'Brand Identity Development', desc: 'A cohesive visual identity system built around clear brand positioning and consistency.', img: 'assets/br-1.jpg' },
  { id: 'br-2', cat: 'Branding', type: 'Concept Project', title: 'Visual Identity System', desc: 'Typography, palette, and layout direction crafted for a unified brand presence.', img: 'assets/br-2.jpg' },
  { id: 'br-3', cat: 'Branding', type: 'Concept Project', title: 'Brand Identity Concept', desc: 'Modern brand direction translating business strategy into distinctive visual elements.', img: 'assets/br-3.jpg' },
  { id: 'br-4', cat: 'Branding', type: 'Concept Project', title: 'Brand Creative Direction', desc: 'Art direction and packaging concept exploring minimal, high-contrast aesthetics.', img: 'assets/br-4.jpg' },
  { id: 'br-5', cat: 'Branding', type: 'Concept Project', title: 'Modern Brand Identity Exploration', desc: 'A flexible brand system concept designed for digital-first businesses.', img: 'assets/br-5.jpg' },
  { id: 'ds-1', cat: 'Design', type: 'Concept Project', title: 'Digital Graphic Design System', desc: 'Modular design templates built for clear communication across digital channels.', img: 'assets/ds-1.jpg' },
  { id: 'ds-2', cat: 'Design', type: 'Concept Project', title: 'Creative Visual Communication', desc: 'Focused visual compositions translating core messages into clean graphic assets.', img: 'assets/ds-2.jpg' },
  { id: 'ds-3', cat: 'Design', type: 'Internal Project', title: 'Digital Brand Assets', desc: 'Reusable visual assets developed to support cohesive agency communication.', img: 'assets/ds-3.jpg' },
  { id: 'ds-4', cat: 'Design', type: 'Concept Project', title: 'Campaign Creative Design', desc: 'Adaptable creative layouts prepared for advertising and social publishing.', img: 'assets/ds-4.jpg' },
  { id: 'ds-5', cat: 'Design', type: 'Concept Project', title: 'Digital Design Exploration', desc: 'Contemporary visual layout studies balancing typography, clarity, and contrast.', img: 'assets/ds-5.jpg' },
  { id: 'dg-1', cat: 'Digital', type: 'Internal Project', title: 'Business Website Experience', desc: 'A structured web experience connecting brand narrative, clarity, and usability.', img: 'assets/dg-1.jpg' },
  { id: 'dg-2', cat: 'Digital', type: 'Concept Project', title: 'Modern Website Design', desc: 'Clean, responsive interface direction centered around customer journeys.', img: 'assets/dg-2.jpg' },
  { id: 'dg-3', cat: 'Digital', type: 'Concept Project', title: 'Interactive Brand Experience', desc: 'Interactive web layout exploring smooth transitions and editorial pacing.', img: 'assets/dg-3.jpg' },
  { id: 'dg-4', cat: 'Digital', type: 'Concept Project', title: 'Custom Web Interface', desc: 'Organized interface architecture designed to make complex offerings easy to navigate.', img: 'assets/dg-4.jpg' },
  { id: 'dg-5', cat: 'Digital', type: 'Demo Project', title: 'Digital Brand Experience', desc: 'A digital showcase direction built for modern service and technology brands.', img: 'assets/dg-5.jpg' }
];

let lang = 'en';
let currentView = 'home';
let activeApproach = 'marketing';
let activeHomeFilter = 'all';
let activeWorkFilter = 'all';
let loaderTimer = null;

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4200);
}

function updateSEO() {
  const [title, desc] = SEO[lang][currentView] || SEO[lang].home;
  document.title = title;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', desc);
}

function renderForm(containerId, prefix) {
  const f = COPY[lang].form;
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `
    <div class="field"><label for="${prefix}Name">${f.name}</label><input id="${prefix}Name" type="text" placeholder="${f.namePh}" required /></div>
    <div class="field"><label for="${prefix}Co">${f.company}</label><input id="${prefix}Co" type="text" placeholder="${f.companyPh}" /></div>
    <div class="field"><label for="${prefix}Email">${f.email}</label><input id="${prefix}Email" type="email" placeholder="${f.emailPh}" required /></div>
    <div class="field"><label for="${prefix}Web">${f.website}</label><input id="${prefix}Web" type="text" placeholder="${f.websitePh}" /></div>
    <div class="field"><label for="${prefix}Svc">${f.service}</label><select id="${prefix}Svc">${f.services.map(s => `<option>${s}</option>`).join('')}</select></div>
    <div class="field"><label for="${prefix}Bud">${f.budget}</label><select id="${prefix}Bud">${f.budgets.map(b => `<option>${b}</option>`).join('')}</select></div>
    <div class="field field-full"><label for="${prefix}Det">${f.details}</label><textarea id="${prefix}Det" rows="3" placeholder="${f.detailsPh}"></textarea></div>
    <div class="field field-full"><div class="form-status" id="${prefix}Status"></div></div>
    <div class="field field-full">
      <button type="submit" class="btn-light btn-dark" style="width:${prefix === 'm' ? '100%; justify-content:space-between;' : 'max-content;'}">
        <span class="pill" aria-hidden="true"></span>
        <span>${f.submit}</span>
      </button>
    </div>
  `;
  el.onsubmit = (e) => {
    e.preventDefault();
    const st = document.getElementById(`${prefix}Status`);
    st.className = 'form-status info';
    st.textContent = f.previewNotice;
    showToast(f.previewNotice);
  };
}

function renderWork(gridId, filter, limit) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  const c = COPY[lang];
  let items = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === filter);
  if (limit) items = items.slice(0, limit);
  grid.innerHTML = items.map(p => {
    const note = p.type === 'Internal Project' ? c.internalNote : c.conceptNote;
    const typeLbl = c.typeLabels[p.type] || p.type;
    return `
      <article class="project-card">
        <div class="project-media"><img src="${p.img}" alt="${p.title}" /></div>
        <div class="project-body">
          <div class="project-meta"><span>${p.cat}</span><span class="type-badge">${typeLbl}</span></div>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="project-note">${note}</div>
        </div>
      </article>
    `;
  }).join('');
}

function renderFilterBar(barId, activeVal, onSelect) {
  const bar = document.getElementById(barId);
  if (!bar) return;
  bar.innerHTML = COPY[lang].filters.map(([k, lbl]) => `
    <button type="button" class="filter-pill ${k === activeVal ? 'active' : ''}" data-filter="${k}">${lbl}</button>
  `).join('');
  bar.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => onSelect(btn.dataset.filter));
  });
}

function renderAll() {
  const c = COPY[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('.lang-opt').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (c[el.dataset.i18n]) el.textContent = c[el.dataset.i18n];
  });
  document.getElementById('copyYear').textContent = `© ${new Date().getFullYear()} 47 Agency. All rights reserved.`;

  // Who We Are cards
  document.getElementById('whoCards').innerHTML = c.whoCards.map(([n, t, d]) => `
    <div class="cap-card"><span class="cap-num">${n}</span><div><h3>${t}</h3><p>${d}</p></div></div>
  `).join('');

  // Home Service Rows
  document.getElementById('homeServiceRows').innerHTML = c.homeServices.map(([n, t, d]) => `
    <button type="button" class="div-row" style="width:100%; text-align:start;" data-nav="services">
      <span class="cap-num">${n}</span><h3>${t}</h3><p>${d}</p><span class="circle-arrow">↗</span>
    </button>
  `).join('');

  // Digital Solutions cards
  document.getElementById('solutionCards').innerHTML = c.solutions.map(([n, t, d]) => `
    <div class="cap-card"><span class="cap-num">${n}</span><div><h3>${t}</h3><p>${d}</p></div></div>
  `).join('');

  // Approach tabs + stage
  const tabsEl = document.getElementById('approachTabs');
  tabsEl.innerHTML = c.approachTabs.map(tab => `
    <button type="button" class="filter-pill ${tab.key === activeApproach ? 'active' : ''}" data-tab="${tab.key}">${tab.label}</button>
  `).join('');
  tabsEl.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeApproach = btn.dataset.tab;
      renderAll();
    });
  });
  const ap = c.approachTabs.find(t => t.key === activeApproach) || c.approachTabs[0];
  document.getElementById('approachStage').innerHTML = `
    <div>
      <span class="cap-num">${ap.label}</span>
      <h3 class="sec-h2" style="font-size:clamp(1.4rem,2.3vw,2rem); margin:10px 0 12px;">${ap.h}</h3>
      <p class="sec-lead" style="font-size:0.94rem;">${ap.d}</p>
      <ul class="bullet-list">${ap.pts.map(pt => `<li><span>${pt}</span></li>`).join('')}</ul>
    </div>
    <div style="border-radius:18px; overflow:hidden; border:1px solid var(--line); background:var(--void);">
      <img src="${ap.img}" alt="${ap.h}" style="width:100%; aspect-ratio:4/3; object-fit:cover;" />
    </div>
  `;

  // Work Filters & Grids
  renderFilterBar('homeFilters', activeHomeFilter, (f) => { activeHomeFilter = f; renderFilterBar('homeFilters', f, (nf) => { activeHomeFilter = nf; renderAll(); }); renderWork('homeWorkGrid', f, 6); });
  renderFilterBar('workFilters', activeWorkFilter, (f) => { activeWorkFilter = f; renderFilterBar('workFilters', f, (nf) => { activeWorkFilter = nf; renderAll(); }); renderWork('workPageGrid', f); });
  renderWork('homeWorkGrid', activeHomeFilter, 6);
  renderWork('workPageGrid', activeWorkFilter);

  // Industries
  document.getElementById('industryCards').innerHTML = c.industries.map(([n, t, d]) => `
    <div class="cap-card"><span class="cap-num">${n}</span><div><h3>${t}</h3><p>${d}</p></div></div>
  `).join('');

  // Process Rows (Home & Subpage)
  const renderProc = (withActs) => c.phases.map(([ph, t, d, acts]) => `
    <div class="proc-row">
      <span class="proc-phase">${ph}</span>
      <h3>${t}</h3>
      <div>
        <p>${d}</p>
        ${withActs ? `<div class="proc-acts">${acts.map(a => `<span class="proc-act">${a}</span>`).join('')}</div>` : ''}
      </div>
    </div>
  `).join('');
  document.getElementById('homeProcessRows').innerHTML = renderProc(false);
  document.getElementById('processPageRows').innerHTML = renderProc(true);

  // Insights (Home & Subpage)
  document.getElementById('homeInsightCards').innerHTML = c.articles.map(a => `
    <div class="cap-card">
      <div><span class="cap-num">${a.cat}</span><h3 style="margin-top:8px;">${a.title}</h3><p style="margin-top:6px;">${a.desc}</p></div>
      <button type="button" class="btn-ghost btn-ghost-dark" style="width:max-content;" data-nav="insights">${c.browseIns} ↗</button>
    </div>
  `).join('');
  const feat = c.articles[0];
  document.getElementById('insightsFeatured').innerHTML = `
    <div class="grid-2" style="align-items:center; gap:84px;">
      <div style="border-radius:18px; overflow:hidden; border:1px solid rgba(255,255,255,0.1);"><img src="${IMG_WEB}" alt="${feat.title}" style="display:block; width:100%; height:auto;" /></div>
<div style="padding-inline-start:36px; display:flex; flex-direction:column; gap:26px;">        <span class="cap-num" style="letter-spacing:0.16em;">${feat.cat}</span>
        <h2 class="sec-h2" style="margin:0; line-height:1.32;">${feat.title}</h2>
        <p class="sec-lead" style="margin:0; line-height:1.95; max-width:44ch;">${feat.desc}</p>
      </div>
    </div>
  `;
  document.getElementById('insightsAdditional').innerHTML = c.articles.slice(1).map(a => `
    <div class="cap-card"><span class="cap-num">${a.cat}</span><h3>${a.title}</h3><p>${a.desc}</p></div>
  `).join('');

  // FAQs
  document.getElementById('faqList').innerHTML = c.faqs.map(([q, a], idx) => `
    <details class="faq-item" ${idx === 0 ? 'open' : ''}>
      <summary><span><span class="faq-num">${String(idx + 1).padStart(2, '0')}</span>${q}</span><span class="faq-plus">+</span></summary>
      <p>${a}</p>
    </details>
  `).join('');

  // About Pillars & Why 47 Agency
  document.getElementById('aboutPillars').innerHTML = c.abtPillars.map(([tag, t, d]) => `
    <div class="cap-card"><span class="cap-num">${tag}</span><div><h3>${t}</h3><p>${d}</p></div></div>
  `).join('');
  document.getElementById('whyCards').innerHTML = c.whyItems.map(([n, t, d]) => `
    <div class="cap-card"><span class="cap-num">${n}</span><div><h3>${t}</h3><p>${d}</p></div></div>
  `).join('');

  // Services Subpage Divisions
  document.getElementById('servicesDivisionsContainer').innerHTML = c.serviceDivisions.map(div => `
    <div class="${div.tone}">
      <div class="${div.tone.includes('band-light') ? 'band-inner' : ''}">
        <div class="split-head">
          <div>
            <span class="cap-num">${div.code}</span>
            <h2 class="sec-h2" style="margin:8px 0;">${div.title}</h2>
            <p class="sec-lead">${div.desc}</p>
          </div>
          <button type="button" class="${div.tone.includes('band-light') ? 'btn-light btn-dark' : 'btn-light'}" data-open-contact="true">
            <span class="pill" aria-hidden="true"></span><span>${div.cta}</span>
          </button>
        </div>
        <div class="grid-3">
          ${div.items.map(([it, id], idx) => `<div class="cap-card"><span class="cap-num">${String(idx + 1).padStart(2, '0')}</span><div><h3>${it}</h3><p>${id}</p></div></div>`).join('')}
        </div>
      </div>
    </div>
  `).join('');

  // Forms
  renderForm('inlineForm', 'i');
  renderForm('modalForm', 'm');

  // Re-bind dynamic nav & modal triggers
  bindDynamicTriggers();
  updateSEO();
  observeReveals();
}

function runPreloader(done, instantOpen = false) {
  const el = document.getElementById('preloader');
  const num = document.getElementById('preNum');
  const fill = document.getElementById('preFill');
  if (loaderTimer) clearInterval(loaderTimer);
  el.classList.remove('is-leaving');
  if (instantOpen) {
    el.classList.add('is-instant', 'is-open');
    void el.offsetWidth;
    el.classList.remove('is-instant');
  } else {
    el.classList.add('is-open');
  }
  let v = 0;
  num.textContent = '00';
  fill.style.width = '0%';
  loaderTimer = setInterval(() => {
    v += 1;
    if (v >= 47) {
      v = 47; clearInterval(loaderTimer);
      num.textContent = '47'; fill.style.width = '100%';
      if (typeof done === 'function') done();
      setTimeout(() => {
        el.classList.add('is-leaving');
        el.classList.remove('is-open');
        setTimeout(() => el.classList.remove('is-leaving'), 1050);
      }, 220);
      return;
    }
    num.textContent = String(v).padStart(2, '0');
    fill.style.width = `${Math.round((v / 47) * 100)}%`;
  }, 18);
}

function go(view, skip = false) {
  if (!document.getElementById(`view-${view}`)) return;
  const swap = () => {
    currentView = view;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(`view-${view}`).classList.add('active');
    document.body.classList.toggle('is-subpage', view !== 'home');
    document.querySelectorAll('.nav button[data-nav]').forEach(b => b.classList.toggle('active', b.dataset.nav === view));
    document.getElementById('mobDrawer').classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (view === 'home') {
      const hero = document.querySelector('.hero-card');
      hero.classList.remove('is-ready');
      setTimeout(() => hero.classList.add('is-ready'), 360);
    }
    updateSEO();
    observeReveals();
  };
  if (skip) swap(); else runPreloader(swap);
}

function observeReveals() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-visible')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  els.forEach(el => io.observe(el));
}

const openModal = () => document.getElementById('contactModal').classList.add('open');
const closeModal = () => document.getElementById('contactModal').classList.remove('open');

function bindDynamicTriggers() {
  document.querySelectorAll('[data-nav]').forEach(b => {
    b.onclick = () => go(b.dataset.nav);
  });
  document.querySelectorAll('[data-open-contact]').forEach(b => {
    b.onclick = openModal;
  });
}

// Language switchers
document.querySelectorAll('.lang-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    lang = btn.dataset.lang;
    renderAll();
  });
});

// Static modal & drawer controls
document.getElementById('openModalBtn').addEventListener('click', openModal);
document.getElementById('mobContactBtn').addEventListener('click', () => { document.getElementById('mobDrawer').classList.remove('open'); openModal(); });
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('contactModal').addEventListener('click', e => { if (e.target.id === 'contactModal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
document.getElementById('mobOpen').addEventListener('click', () => document.getElementById('mobDrawer').classList.add('open'));
document.getElementById('mobClose').addEventListener('click', () => document.getElementById('mobDrawer').classList.remove('open'));

// Header scroll morph + hide/show + progress bar
let lastY = window.scrollY;
const hdr = document.getElementById('siteHdr');
const prog = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  hdr.classList.toggle('scrolled', y > 40);
  if (y > 160 && y > lastY) hdr.classList.add('hide');
  else hdr.classList.remove('hide');
  lastY = y;
}, { passive: true });

// Init with opening curtain like 31 Agency
renderAll();
go('home', true);
document.querySelector('.hero-card').classList.remove('is-ready');
runPreloader(() => {
  setTimeout(() => document.querySelector('.hero-card').classList.add('is-ready'), 320);
}, true);
