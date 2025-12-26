export const translations = {
  en: {
    nav: {
      howItWorks: "How It Works",
      services: "Services",
      categories: "Categories",
      cta: "Start Sourcing",
      mobileCta: "Start Sourcing",
      home: "Home",
    },
    hero: {
      status: "System Operational",
      title: "Sourcing",
      titleSuffix: "Redefined.",
      description: "We replace uncertainty with a controlled, verified supply chain ecosystem. The complexity of China, simplified for your enterprise.",
      ctaPrimary: "Start Sourcing",
      ctaSecondary: "How It Works",
      data: {
        header: "REAL-TIME DATA",
        items: [
          { label: 'Factory Audit', val: '100%', status: 'Verified' },
          { label: 'Sample QC', val: '0.04%', status: 'Tolerance' },
          { label: 'Logistics', val: '12 Days', status: 'Est. Transit' }
        ]
      }
    },
    problem: {
      tag: "The Reality Check",
      title: "Global trade is not",
      titleSuffix: "a handshake deal.",
      description: "Distance creates opacity. Without a verified presence on the ground, your capital is exposed to unverified suppliers, quality fade, and margin-killing hidden costs.",
    },
    home: {
      methodTitle: "The Around Method",
      methodDesc: "Our Methodology",
      servicesTitle: "Capabilities",
      servicesDesc: "End-to-end management or surgical intervention.",
      categoriesTitle: "Sourcing Domains",
      categoriesDesc: "Our expertise spans across complex manufacturing sectors.",
      viewAll: "View All"
    },
    howItWorks: {
      title: "How It Works",
      subtitle: "Predictability. Confidence. Control.",
      intro: "We don't just facilitate transactions. We build a controlled environment around your supply chain to eliminate risk before it manifests.",
      steps: [
        { title: "Client Request", desc: "You provide the vision. We analyze feasibility. We define specs, volume, and target pricing together." },
        { title: "Factory Sourcing", desc: "We identify verified manufacturers. No trading companies. We audit licenses, capacity, and conditions." },
        { title: "Sampling & Negotiation", desc: "We manage prototype iterations and negotiate contracts with cultural fluency for the best terms." },
        { title: "Production", desc: "Manufacturing begins. We monitor the run to ensure adherence to the 'Golden Sample'." },
        { title: "Quality Inspection", desc: "On-site engineers check raw materials, mid-production status, and perform final pre-shipment audits." },
        { title: "Shipping & Delivery", desc: "From factory floor to your door. We handle customs, duties, and freight documentation." }
      ],
      cta: "Start Sourcing Now"
    },
    services: {
      title: "Services",
      subtitle: "The architecture of your supply chain.",
      intro: "Our model is modular. Deploy Around Global for end-to-end supply chain management, or specific surgical interventions.",
      list: [
        { 
          title: "Factory Sourcing", 
          desc: "We identify verified manufacturers that match your exact technical specifications and volume requirements.",
          detail: "We bypass middlemen to find the true source. Every factory is physically audited for compliance and capacity."
        },
        { 
          title: "Product Customization", 
          desc: "End-to-end management of prototyping, tooling, and private labeling to ensure your brand identity.",
          detail: "From CAD adjustments to mold creation, we translate your design language to the factory floor."
        },
        { 
          title: "Quality Inspection", 
          desc: "On-site inspections at every stage: pre-production, during production, and pre-shipment.",
          detail: "We don't rely on factory reports. We send our own engineers to verify quality against your signed samples."
        },
        { 
          title: "Shipping & Logistics", 
          desc: "Complete freight management, customs clearance documentation, and door-to-door delivery coordination.",
          detail: "We optimize routes and handle the paperwork maze so your goods arrive on time and fully compliant."
        },
        { 
          title: "Private Label & Branding", 
          desc: "Comprehensive solutions for packaging design and brand asset integration directly at the source.",
          detail: "Scale your brand with retail-ready packaging and custom branding options applied during production."
        }
      ]
    },
    categories: {
      title: "Categories",
      subtitle: "Operational Domains",
      cta: "Source in this Category",
      detailCta: "Start Sourcing This",
      list: {
        'consumer-electronics': {
          name: "Consumer Electronics",
          desc: "Smart home devices, audio equipment, and peripherals.",
          tags: ["OEM/ODM", "PCBA", "Certification"],
          includes: "Smart home hubs, Bluetooth speakers, charging accessories, wearables, IoT devices.",
          customization: "Custom housing (mold), firmware modification, custom packaging, logo placement.",
          challenges: "Component shortages, strict certification requirements (CE/FCC), IP protection.",
          handling: "We secure IP agreements and verify component authenticity before assembly begins."
        },
        'apparel-textiles': {
          name: "Apparel & Textiles",
          desc: "Fashion, workwear, and technical fabrics.",
          tags: ["Cut & Sew", "Fabric Sourcing", "Private Label"],
          includes: "Activewear, uniforms, street fashion, technical outerwear, home textiles.",
          customization: "Custom fabric dyeing, pattern making, embroidery, printing, custom tags/labels.",
          challenges: "Color matching inconsistencies, sizing discrepancies, material substitution.",
          handling: "We use standard pantone matching and require pre-production samples for every size run."
        },
        'home-living': {
          name: "Home & Living",
          desc: "Furniture, decor, and kitchenware.",
          tags: ["Wood/Metal", "Assembly", "Sustainable"],
          includes: "Flat-pack furniture, kitchen utensils, home organization, lighting, decor.",
          customization: "Material selection (wood/metal types), finishings, laser engraving, eco-packaging.",
          challenges: "High shipping volume costs, wood fumigation regulations, finish durability.",
          handling: "We optimize packaging for shipping density and verify all forestry certifications."
        },
        'beauty-care': {
          name: "Beauty & Personal Care",
          desc: "Cosmetics tools, packaging, and devices.",
          tags: ["Hygiene", "FDA Compliant", "High Volume"],
          includes: "Makeup brushes, skincare tools, empty containers, personal grooming devices.",
          customization: "Custom molding, color matching, soft-touch finishes, retail-ready kits.",
          challenges: "Sanitary standards, chemical compliance, rapid trend cycles.",
          handling: "We audit for GMP compliance and ensure all materials meet international safety standards."
        },
        'packaging': {
          name: "Packaging & Accessories",
          desc: "Retail boxes, eco-mailers, and inserts.",
          tags: ["Print", "Structure", "Eco-Friendly"],
          includes: "Rigid boxes, corrugated mailers, dust bags, instruction manuals, stickers.",
          customization: "Foil stamping, embossing, spot UV, custom structural engineering.",
          challenges: "Color fidelity across batches, structural integrity during shipping.",
          handling: "We perform drop tests and color proofs to ensure your unboxing experience is perfect."
        },
        'industrial': {
          name: "Industrial / Custom",
          desc: "CNC parts, injection molding, and machinery.",
          tags: ["Precision", "Tooling", "Engineering"],
          includes: "Auto parts, machined components, injection molds, heavy machinery.",
          customization: "Engineering drawings to part, material hardness, surface treatment.",
          challenges: "Tolerance failures, material grade swapping, IP theft of blueprints.",
          handling: "We use NDAs and verify raw material composition with lab testing."
        }
      }
    },
    startSourcing: {
      title: "Start Sourcing",
      subtitle: "Tell us about your project. We'll handle the rest.",
      intro: "This is the first step towards a verified supply chain.",
      afterSubmit: "After you submit, our team will analyze your requirements and reach out within 24 hours to discuss feasibility.",
      form: {
        name: "Full Name",
        email: "Email / WhatsApp",
        category: "Product Category",
        stage: "Sourcing Stage",
        desc: "Project Description",
        stages: {
          idea: "Concept / Idea",
          selling: "Currently Selling",
          scaling: "Scaling Volume"
        },
        submit: "Submit Request"
      },
      success: "Request Received. We will be in touch shortly."
    },
    footer: {
      description: "Secure, transparent, and professional sourcing solutions for global business.",
      headers: {
        explore: "Explore",
        company: "Company",
        contact: "Contact"
      },
      links: {
        howItWorks: "How It Works",
        services: "Services",
        categories: "Categories",
        startSourcing: "Start Sourcing",
        privacy: "Privacy Policy",
        terms: "Terms of Service"
      }
    },
    legal: {
      privacyTitle: "Privacy Policy",
      termsTitle: "Terms of Service",
      lastUpdated: "Last Updated: October 2025",
      placeholder: "This is a placeholder for the legal text. In a production environment, this would contain the full legal stipulations regarding data usage, service liabilities, and international trade compliance."
    }
  },
  ar: {
    nav: {
      howItWorks: "كيف نعمل",
      services: "الخدمات",
      categories: "الفئات",
      cta: "ابدأ التوريد",
      mobileCta: "ابدأ التوريد",
      home: "الرئيسية",
    },
    hero: {
      status: "النظام فعال",
      title: "إعادة تعريف",
      titleSuffix: "التوريد.",
      description: "نستبدل عدم اليقين بنظام توريد محكم وموثوق. تعقيدات الصين، مبسطة لشركتك.",
      ctaPrimary: "ابدأ التوريد",
      ctaSecondary: "كيف نعمل",
      data: {
        header: "بيانات فورية",
        items: [
          { label: 'تدقيق المصنع', val: '100%', status: 'موثق' },
          { label: 'جودة العينات', val: '0.04%', status: 'سماحية' },
          { label: 'اللوجستيات', val: '12 يوم', status: 'نقل تقديري' }
        ]
      }
    },
    problem: {
      tag: "التحقق من الواقع",
      title: "التجارة العالمية ليست",
      titleSuffix: "مجرد مصافحة.",
      description: "المسافات تخلق الضبابية. بدون وجود حقيقي وموثق على الأرض، يتعرض رأس مالك لموردين غير موثوقين، وتراجع في الجودة، وتكاليف خفية تلتهم الأرباح.",
    },
    home: {
      methodTitle: "منهج أراوند",
      methodDesc: "منهجيتنا",
      servicesTitle: "القدرات",
      servicesDesc: "إدارة شاملة أو تدخل جراحي دقيق.",
      categoriesTitle: "نطاقات التوريد",
      categoriesDesc: "خبرتنا تمتد عبر قطاعات التصنيع المعقدة.",
      viewAll: "عرض الكل"
    },
    howItWorks: {
      title: "كيف نعمل",
      subtitle: "إمكانية التنبؤ. الثقة. التحكم.",
      intro: "نحن لا نسهل المعاملات فحسب. نحن نبني بيئة محكمة حول سلسلة التوريد الخاصة بك للقضاء على المخاطر قبل حدوثها.",
      steps: [
        { title: "طلب العميل", desc: "أنت تقدم الرؤية. نحن نحلل الجدوى. نحدد المواصفات والكمية والسعر المستهدف معًا." },
        { title: "توريد المصانع", desc: "نحدد المصنعين الموثقين. لا شركات تجارية. ندقق التراخيص والقدرة والظروف." },
        { title: "العينات والتفاوض", desc: "ندير تكرار النماذج ونتفاوض على العقود بطلاقة ثقافية للحصول على أفضل الشروط." },
        { title: "الإنتاج", desc: "يبدأ التصنيع. نراقب التشغيل لضمان الالتزام بـ 'العينة الذهبية'." },
        { title: "فحص الجودة", desc: "مهندسون في الموقع يفحصون المواد الخام، والوضع منتصف الإنتاج، ويجرون تدقيق ما قبل الشحن." },
        { title: "الشحن والتسليم", desc: "من أرض المصنع إلى بابك. نتولى الجمارك والرسوم ووثائق الشحن." }
      ],
      cta: "ابدأ التوريد الآن"
    },
    services: {
      title: "الخدمات",
      subtitle: "هندسة سلسلة التوريد الخاصة بك.",
      intro: "نموذجنا معياري. استخدم أراوند جلوبال لإدارة سلسلة التوريد بالكامل، أو لتدخلات جراحية محددة.",
      list: [
        { 
          title: "توريد المصانع", 
          desc: "نحدد المصنعين الموثقين الذين يطابقون مواصفاتك الفنية الدقيقة.",
          detail: "نتجاوز الوسطاء للعثور على المصدر الحقيقي. يتم تدقيق كل مصنع فعليًا."
        },
        { 
          title: "تخصيص المنتج", 
          desc: "إدارة شاملة للنماذج الأولية والقوالب والعلامات الخاصة.",
          detail: "من تعديلات التصميم إلى إنشاء القوالب، نترجم لغة تصميمك إلى أرض المصنع."
        },
        { 
          title: "فحص الجودة", 
          desc: "فحوصات ميدانية في كل مرحلة: قبل وأثناء الإنتاج وقبل الشحن.",
          detail: "لا نعتمد على تقارير المصنع. نرسل مهندسينا للتحقق من الجودة."
        },
        { 
          title: "الشحن واللوجستيات", 
          desc: "إدارة كاملة للشحن وتوثيق التخليص الجمركي والتسليم.",
          detail: "نحسن المسارات ونتعامل مع متاهة الأوراق لتصل بضائعك في الوقت المحدد."
        },
        { 
          title: "العلامة التجارية الخاصة", 
          desc: "حلول شاملة لتصميم التغليف ودمج أصول العلامة التجارية.",
          detail: "وسع علامتك التجارية بتغليف جاهز للبيع بالتجزئة وعلامات تجارية مخصصة."
        }
      ]
    },
    categories: {
      title: "الفئات",
      subtitle: "نطاقات التشغيل",
      cta: "ابدأ التوريد في هذه الفئة",
      detailCta: "ابدأ توريد هذا",
      list: {
        'consumer-electronics': {
          name: "الإلكترونيات الاستهلاكية",
          desc: "الأجهزة المنزلية الذكية، المعدات الصوتية، والملحقات.",
          tags: ["OEM/ODM", "PCBA", "شهادات"],
          includes: "موزعات المنزل الذكي، مكبرات الصوت، ملحقات الشحن، الأجهزة القابلة للارتداء.",
          customization: "قوالب مخصصة، تعديل البرامج الثابتة، تغليف مخصص، وضع الشعار.",
          challenges: "نقص المكونات، متطلبات الشهادات الصارمة، حماية الملكية الفكرية.",
          handling: "نؤمن اتفاقيات الملكية الفكرية ونتحقق من صحة المكونات قبل التجميع."
        },
        'apparel-textiles': {
          name: "الملابس والمنسوجات",
          desc: "الأزياء، ملابس العمل، والأقمشة التقنية.",
          tags: ["قص وخياطة", "توريد أقمشة", "علامة خاصة"],
          includes: "ملابس رياضية، زي موحد، أزياء الشوارع، منسوجات منزلية.",
          customization: "صباغة الأقمشة، عمل الأنماط، التطريز، الطباعة، العلامات المخصصة.",
          challenges: "عدم تناسق الألوان، تباين المقاسات، استبدال المواد.",
          handling: "نستخدم مطابقة ألوان بانتون ونطلب عينات ما قبل الإنتاج لكل مقاس."
        },
        'home-living': {
          name: "المنزل والمعيشة",
          desc: "الأثاث، الديكور، وأدوات المطبخ.",
          tags: ["خشب/معدن", "تجميع", "مستدام"],
          includes: "أثاث جاهز للتركيب، أدوات مطبخ، تنظيم منزلي، إضاءة.",
          customization: "اختيار المواد، التشطيبات، الحفر بالليزر، تغليف بيئي.",
          challenges: "تكاليف شحن الأحجام الكبيرة، لوائح تبخير الخشب.",
          handling: "نحسن التغليف لكثافة الشحن ونتحقق من جميع شهادات الغابات."
        },
        'beauty-care': {
          name: "الجمال والعناية الشخصية",
          desc: "أدوات التجميل، التغليف، والأجهزة.",
          tags: ["نظافة", "متوافق مع FDA", "كميات كبيرة"],
          includes: "فرش المكياج، أدوات العناية بالبشرة، العبوات الفارغة، أجهزة العناية.",
          customization: "قوالب مخصصة، مطابقة الألوان، تشطيبات ناعمة.",
          challenges: "المعايير الصحية، الامتثال الكيميائي، دورات الموضة السريعة.",
          handling: "ندقق الامتثال لـ GMP ونضمن تلبية المواد لمعايير السلامة الدولية."
        },
        'packaging': {
          name: "التغليف والملحقات",
          desc: "صناديق التجزئة، مغلفات بيئية، وإدخالات.",
          tags: ["طباعة", "هيكل", "صديق للبيئة"],
          includes: "صناديق صلبة، مغلفات مموجة، أكياس غبار، أدلة تعليمات.",
          customization: "ختم الرقائق، النقش، الأشعة فوق البنفسجية الموضعية.",
          challenges: "دقة الألوان عبر الدفعات، السلامة الهيكلية أثناء الشحن.",
          handling: "نجري اختبارات السقوط وإثباتات الألوان لضمان تجربة فتح مثالية."
        },
        'industrial': {
          name: "صناعي / مخصص",
          desc: "قطع CNC، صب الحقن، والآلات.",
          tags: ["دقة", "أدوات", "هندسة"],
          includes: "قطع غيار سيارات، مكونات مصنعة، قوالب حقن، آلات ثقيلة.",
          customization: "من الرسومات الهندسية للقطعة، صلابة المواد، معالجة السطح.",
          challenges: "فشل التسامح، تبديل درجة المواد، سرقة الملكية الفكرية.",
          handling: "نستخدم اتفاقيات عدم الإفشاء ونتحقق من تركيب المواد الخام مخبرياً."
        }
      }
    },
    startSourcing: {
      title: "ابدأ التوريد",
      subtitle: "أخبرنا عن مشروعك. سنتولى الباقي.",
      intro: "هذه هي الخطوة الأولى نحو سلسلة توريد موثقة.",
      afterSubmit: "بعد الإرسال، سيقوم فريقنا بتحليل متطلباتك والتواصل معك خلال 24 ساعة لمناقشة الجدوى.",
      form: {
        name: "الاسم الكامل",
        email: "البريد الإلكتروني / واتساب",
        category: "فئة المنتج",
        stage: "مرحلة التوريد",
        desc: "وصف المشروع",
        stages: {
          idea: "مفهوم / فكرة",
          selling: "أبيع حالياً",
          scaling: "زيادة الكمية"
        },
        submit: "إرسال الطلب"
      },
      success: "تم استلام الطلب. سنكون على اتصال قريباً."
    },
    footer: {
      description: "حلول توريد آمنة، شفافة، ومهنية للأعمال العالمية.",
      headers: {
        explore: "اكتشف",
        company: "الشركة",
        contact: "اتصل بنا"
      },
      links: {
        howItWorks: "كيف نعمل",
        services: "الخدمات",
        categories: "الفئات",
        startSourcing: "ابدأ التوريد",
        privacy: "سياسة الخصوصية",
        terms: "شروط الخدمة"
      }
    },
    legal: {
      privacyTitle: "سياسة الخصوصية",
      termsTitle: "شروط الخدمة",
      lastUpdated: "آخر تحديث: أكتوبر 2025",
      placeholder: "هذا نص عنصر نائب للنص القانوني. في بيئة الإنتاج، سيحتوي هذا على الشروط القانونية الكاملة المتعلقة باستخدام البيانات ومسؤوليات الخدمة والامتثال للتجارة الدولية."
    }
  }
};