/**
 * Single source of copy for the whole page, in both languages.
 * Shapes are identical between `ar` and `en` so components can index blindly.
 */

export const content = {
  ar: {
    dir: "rtl",
    label: "العربية",
    switchTo: "English",
    brand: "ثريّا",
    brandLatin: "THURAYYA",
    nav: [
      { id: "vision", label: "الرؤية" },
      { id: "masterplan", label: "المخطط" },
      { id: "residences", label: "المساكن" },
      { id: "amenities", label: "الحياة" },
      { id: "gallery", label: "المعرض" },
      { id: "contact", label: "تواصل" },
    ],
    navCta: "سجّل اهتمامك",

    hero: {
      eyebrow: "وادي حنيفة · الرياض",
      tagline: "حيث يبدأ الأفق",
      scroll: "انزل",
      /* Repeating strip across the middle of the hero. */
      marquee: ["حيث يبدأ الأفق", "ثريّا", "وادي حنيفة · الرياض"],
      pitch: {
        title: "المرحلة الأولى تُطرح بالدعوة وحدها.",
        body: "هذا المشروع لن يُعلن عنه في لوحةٍ على الطريق. من يسجّل اهتمامه اليوم يطّلع على المخططات، ويختار موقع بيته على الأرض، قبل أن يُفتح الباب لغيره.",
        ctaPrimary: "احجز زيارتك الخاصة",
        ctaSecondary: "تحدّث معنا الآن",
        note: "المواعيد محدودة — تُمنح بحسب أسبقية التسجيل.",
      },
    },

    vision: {
      eyebrow: "الرؤية",
      title: "العمارة التي تُقلّ الكلام",
      body: [
        "لم نبدأ ثريّا بمخطط، بل بصمت. جلسنا على حافة الوادي فصولاً كاملة نراقب كيف يتحرك الظل على الحجر، ومن أين تأتي الريح في آب، وأي ساعةٍ من النهار يصير فيها الضوء ذهباً خالصاً. ثم بنينا حول ذلك.",
        "كل جدارٍ هنا له سبب. كل فتحةٍ في الجدار تؤطّر مشهداً بعينه — لا أكثر ولا أقل. المواد محليّة: حجر الرياض الجيري، الجصّ اليدوي، خشب الزيتون المعتّق. لا شيء يلمع، وكل شيء يهدأ مع الوقت.",
      ],
      pull: "الفخامة ليست في ما يُضاف، بل في ما تجرّأنا على حذفه.",
      signature: "استوديو ثريّا للعمارة",
      /* Terms lifted out of the body copy above. Each `term` must appear
         verbatim in `body` — the renderer splits on it to make it hoverable. */
      materials: [
        { term: "حجر الرياض الجيري", label: "حجر جيري محلي", note: "مقطوع من محاجر الرياض، مصقول يدوياً" },
        { term: "الجصّ اليدوي", label: "جصّ يدوي", note: "طبقات رقيقة تُمدّ بالمالج" },
        { term: "خشب الزيتون المعتّق", label: "خشب زيتون", note: "من أشجارٍ اقتُلعت وأُعيد استخدامها" },
      ],
      materialsHint: "مرّر على أسماء المواد",
    },

    masterplan: {
      eyebrow: "المخطط والموقع",
      title: "أرضٌ اختارتنا",
      body: "يمتد المشروع على ضفة وادي حنيفة الشمالية، حيث تنحدر الأرض برفقٍ نحو مجرى الماء. وزّعنا المساكن على ثلاث مصاطب طبيعية، فلا يحجب بيتٌ أفق جاره، ويبقى ثلثا الأرض مفتوحاً كما وجدناه.",
      stats: [
        { value: "١٫٢", unit: "مليون م²", label: "مساحة المشروع" },
        { value: "٤٨", unit: "منزلاً", label: "إجمالي الوحدات" },
        { value: "٦٢", unit: "٪", label: "مساحات خضراء ومفتوحة" },
        { value: "٢٠٢٨", unit: "الربع الأول", label: "موعد التسليم" },
      ],
      proximity: {
        title: "على مرمى دقائق",
        hint: "الأسهم تشير للاتجاه الحقيقي",
        /* Distances measured from the site coordinates to each landmark; the
           times follow from them rather than the other way round. */
        items: [
          { place: "الدرعية التاريخية", time: "٧ دقائق", distance: "٢٫٥ كم" },
          { place: "مركز الملك عبدالله المالي", time: "١٦ دقيقة", distance: "٨٫٦ كم" },
          { place: "مطار الملك خالد الدولي", time: "٣٢ دقيقة", distance: "٢٧٫٧ كم" },
          { place: "حديقة الملك سلمان", time: "٢٢ دقيقة", distance: "١٦٫٧ كم" },
        ],
      },
      plan: {
        label: "٢٤°٤٤′٥٨″ش · ٤٦°٣٣′٢٤″ق",
        attribution: "بيانات الوادي: OpenStreetMap",
        north: "ش",
        scale: "١ كم",
        site: "موقع ثريّا",
        wadi: "مجرى وادي حنيفة",
        terraces: [
          { name: "المصطبة العليا", detail: "فلل الأفق ودار ثريّا · ١٤ منزلاً" },
          { name: "المصطبة الوسطى", detail: "دور الواحة · ١٨ منزلاً" },
          { name: "المصطبة السفلى", detail: "تراسات الوادي · ١٦ منزلاً" },
        ],
      },
    },

    residences: {
      eyebrow: "المساكن",
      title: "أربعة طرقٍ للسكن",
      body: "من تراسٍ يطلّ على مجرى الوادي إلى دارٍ بفناءٍ داخليٍّ وبئر ضوء. لكل نمطٍ منطقه الخاص في التعامل مع الشمس والخصوصية.",
      units: [
        {
          name: "تراسات الوادي",
          type: "٣ غرف نوم",
          area: "٣٨٠ م²",
          note: "بيوتٌ منخفضة على المصطبة السفلى، بحديقةٍ غائرة وشرفةٍ مطلّة على مجرى الماء.",
          count: "١٦ وحدة",
        },
        {
          name: "دور الواحة",
          type: "٤ غرف نوم",
          area: "٥٤٠ م²",
          note: "فناءٌ داخليٌّ في القلب، تدور حوله الغرف كما تدور البيوت النجدية القديمة.",
          count: "١٨ وحدة",
        },
        {
          name: "فلل الأفق",
          type: "٥ غرف نوم",
          area: "٧٢٠ م²",
          note: "على المصطبة العليا، بواجهةٍ زجاجيةٍ كاملة ومسبحٍ لامتناهٍ يذوب في خط الأفق.",
          count: "١٣ وحدة",
        },
        {
          name: "دار ثريّا",
          type: "٦ غرف نوم",
          area: "١٬١٠٠ م²",
          note: "منزلٌ واحد لا يتكرر، عند أعلى نقطةٍ في الأرض، بمجلسٍ يتّسع لأربعين ضيفاً.",
          count: "وحدة واحدة",
          signature: true,
        },
      ],
      cta: "اطلب كتيّب المساكن",
    },

    amenities: {
      eyebrow: "أسلوب الحياة",
      title: "ما يجعل اليوم أطول",
      body: "لا نادٍ صاخب ولا قوائم انتظار. مرافق قليلة، مصمّمة لعددٍ محدودٍ من العائلات، تعمل بهدوءٍ على مدار السنة.",
      drawingNote: "رسوماتٌ مقطعية من ملف المشروع · مقياس تقريبي",
      /* Order matches the glyphs in components/ui/AmenityGlyph.jsx. */
      items: [
        {
          name: "بستان الزيتون",
          meta: "٣٠٠ شجرة",
          note: "ثلاثمئة شجرة زيتونٍ معمّرة نُقلت من أراضٍ مجاورة وأُعيد غرسها في قلب المشروع. تُثمر في نوفمبر، وحصادها يُقسّم على البيوت.",
        },
        {
          name: "المسبح اللامتناهي",
          meta: "٥٠ متراً",
          note: "خمسون متراً على حافة المصطبة العليا، حافته تذوب في خط الوادي. مسخّنٌ شتاءً ومظلّلٌ في ذروة الصيف.",
        },
        {
          name: "دار الاستجمام",
          meta: "١٢٠٠ م²",
          note: "سبا وحمّامٌ مغربي بقبّةٍ مثقوبةٍ بفتحات نور، وصالة رياضةٍ تطلّ على الوادي. لا يزيد عدد المستخدمين في الساعة عن ثمانية.",
        },
        {
          name: "المجلس",
          meta: "٤٠ مقعداً",
          note: "قاعة ضيافةٍ مشتركة بسقفٍ خشبيٍّ عالٍ وموقدٍ حجري، يحجزها السكان لمناسباتهم دون رسوم.",
        },
        {
          name: "ممشى الوادي",
          meta: "٤ كيلومترات",
          note: "ممراتٌ مظللة على امتداد الضفة، مرصوفة بحصى الوادي نفسه، ومضاءةٌ ليلاً بإضاءةٍ أرضيةٍ خافتة.",
        },
        {
          name: "المطعم الخاص",
          meta: "٢٥ مقعداً",
          note: "مطبخٌ موسميٌّ بطاولةٍ واحدةٍ طويلة، بحجزٍ مسبقٍ للسكان وضيوفهم وحدهم.",
        },
        {
          name: "ملاعب البادل",
          meta: "٣ ملاعب",
          note: "ملعبا بادل وملعب تنس، مغروسة تحت منسوب الأرض لتخفيف الصوت، بإضاءةٍ ليليةٍ خافتة.",
        },
        {
          name: "خدمة الكونسيرج",
          meta: "٢٤ ساعة",
          note: "فريقٌ مقيمٌ لا ينام، لإدارة المنزل والضيافة والصيانة وترتيب الأسفار.",
        },
      ],
    },

    gallery: {
      eyebrow: "المعرض",
      title: "لمحاتٌ من الأرض",
      body: "صورٌ من الموقع ومن النماذج المعمارية بمقياس ١:١، التُقطت بين الفجر والغروب.",
      openHint: "اضغط للتكبير",
      close: "إغلاق",
      previous: "السابق",
      next: "التالي",
      plates: [
        { caption: "الوادي عند أول الضوء", meta: "الموقع · مارس" },
        { caption: "بستان الزيتون بعد الغرس", meta: "الموقع · يناير" },
        { caption: "فناء دور الواحة", meta: "نموذج ١:١" },
        { caption: "الظل على الجدار الجيري", meta: "دراسة مواد" },
        { caption: "الإطلالة من الرواق", meta: "دراسة تظليل" },
        { caption: "المجلس عند الغروب", meta: "نموذج ١:١" },
      ],
    },

    contact: {
      eyebrow: "سجّل اهتمامك",
      title: "ثمانيةٌ وأربعون منزلاً. ولا واحدٌ يُعلن عنه مرتين.",
      body: "المبيعات بالدعوة على مراحل. اترك بياناتك وسيتواصل معك أحد مستشاري المشروع خلال يوم عمل واحد، أو راسلنا مباشرة عبر واتساب.",
      form: {
        name: "الاسم الكامل",
        namePlaceholder: "كما تودّ أن نناديك",
        email: "البريد الإلكتروني",
        emailPlaceholder: "name@example.com",
        phone: "رقم الجوال",
        phonePlaceholder: "٥٠ ١٢٣ ٤٥٦٧ ٩٦٦+",
        interest: "المسكن محلّ الاهتمام",
        interestOptions: [
          "تراسات الوادي · ٣ غرف",
          "دور الواحة · ٤ غرف",
          "فلل الأفق · ٥ غرف",
          "دار ثريّا · ٦ غرف",
          "لم أقرّر بعد",
        ],
        message: "ملاحظات",
        messagePlaceholder: "أخبرنا عمّا تبحث عنه",
        submit: "أرسل الطلب",
        submitting: "جارٍ الإرسال…",
        again: "تعبئة النموذج مرة أخرى",
        /* The reveal. Anyone who fills this in has just demonstrated that the
           page works — so the honest thing is to say so, and to say who built
           it, rather than fake a confirmation. */
        demo: {
          label: "شكراً — وقبل أن تكمل",
          title: "هذه الصفحة نموذجٌ تعريفي.",
          body: [
            "مشروع ثريّا متخيّلٌ بالكامل: لا توجد أرض ولا مساكن ولا فريق مبيعات. بياناتك لم تُرسل ولم تُحفظ في أي مكان.",
            "بنيتُ هذه الصفحة لأعرض ما يمكن أن تكونه صفحة هبوط عقارية حقيقية — سرعة، حركة مدروسة، ودعمٌ كاملٌ للعربية والإنجليزية.",
            "وحقيقة أنك وصلت إلى هنا وملأت النموذج، هي بالضبط ما تفعله صفحة الهبوط الناجحة.",
          ],
          cta: "أريد صفحةً بهذا المستوى",
          author: "من تصميم وتطوير",
        },
        required: "هذا الحقل مطلوب",
        invalidEmail: "يرجى إدخال بريدٍ إلكترونيٍّ صحيح",
        privacy: "بياناتك تبقى لدى فريق مبيعات ثريّا ولا تُشارك مع أي طرفٍ ثالث.",
      },
      whatsapp: "تحدّث معنا على واتساب",
      whatsappNote: "من ٩ صباحاً حتى ٩ مساءً بتوقيت الرياض",
      office: {
        title: "مركز الاستقبال",
        lines: ["طريق وادي حنيفة، شمال الدرعية", "الرياض، المملكة العربية السعودية"],
        hours: "السبت — الخميس · ١٠ صباحاً — ٨ مساءً",
      },
    },

    footer: {
      tagline: "حيث يبدأ الأفق",
      closing: "ثمانيةٌ وأربعون منزلاً على حافة الوادي. المرحلة الأولى تُطرح بالدعوة وحدها.",
      cta: "سجّل اهتمامك",
      timeLabel: "الآن في الرياض",
      indexTitle: "الفهرس",
      builtBy: "تصميم وتطوير",
      developer: "من تطوير مجموعة ثريّا العقارية",
      rights: "جميع الحقوق محفوظة",
      links: ["سياسة الخصوصية", "الشروط والأحكام"],
      disclaimer:
        "هذا العمل نموذجٌ تعريفيٌّ من تصميم وتطوير programmerkhaled.com. المشروع والأسماء الواردة فيه متخيّلة لأغراض العرض.",
    },
  },

  en: {
    dir: "ltr",
    label: "English",
    switchTo: "العربية",
    brand: "Thurayya",
    brandLatin: "THURAYYA",
    nav: [
      { id: "vision", label: "Vision" },
      { id: "masterplan", label: "Masterplan" },
      { id: "residences", label: "Residences" },
      { id: "amenities", label: "Living" },
      { id: "gallery", label: "Gallery" },
      { id: "contact", label: "Contact" },
    ],
    navCta: "Register Interest",

    hero: {
      eyebrow: "Wadi Hanifa · Riyadh",
      tagline: "Where the Horizon Begins",
      scroll: "Scroll",
      /* Repeating strip across the middle of the hero. */
      marquee: ["Where the Horizon Begins", "Thurayya", "Wadi Hanifa · Riyadh"],
      pitch: {
        title: "The first release is by invitation only.",
        body: "This project will never appear on a billboard. Register your interest today and you'll study the plans — and choose where your house sits on the land — before the doors open to anyone else.",
        ctaPrimary: "Request a private viewing",
        ctaSecondary: "Talk to us now",
        note: "Appointments are limited, and given in order of registration.",
      },
    },

    vision: {
      eyebrow: "Vision",
      title: "Architecture that says less",
      body: [
        "Thurayya did not begin with a masterplan. It began with silence. We sat on the valley rim through four seasons, watching how shadow travels across stone, where the August wind comes from, and at which hour the light turns to pure gold. Then we built around that.",
        "Every wall here has a reason. Every opening frames one specific view — no more, no less. The materials are local: Riyadh limestone, hand-troweled plaster, aged olive wood. Nothing gleams, and everything settles with time.",
      ],
      pull: "Luxury is not what you add. It is what you had the nerve to leave out.",
      signature: "Thurayya Architecture Studio",
      /* Terms lifted out of the body copy above. Each `term` must appear
         verbatim in `body` — the renderer splits on it to make it hoverable. */
      materials: [
        { term: "Riyadh limestone", label: "Local limestone", note: "Cut from Riyadh quarries, hand-dressed" },
        { term: "hand-troweled plaster", label: "Hand-troweled plaster", note: "Thin coats, laid on by hand" },
        { term: "aged olive wood", label: "Aged olive wood", note: "Reclaimed from trees lifted on site" },
      ],
      materialsHint: "Hover the material names",
    },

    masterplan: {
      eyebrow: "Masterplan & Location",
      title: "A site that chose us",
      body: "The project runs along the northern bank of Wadi Hanifa, where the ground falls gently toward the watercourse. We set the houses across three natural terraces, so no home blocks its neighbour's horizon — and two-thirds of the land stays open, exactly as we found it.",
      stats: [
        { value: "1.2", unit: "million m²", label: "Total site area" },
        { value: "48", unit: "houses", label: "Total residences" },
        { value: "62", unit: "%", label: "Green and open space" },
        { value: "2028", unit: "first quarter", label: "Handover" },
      ],
      proximity: {
        title: "Minutes away",
        hint: "Arrows point to true bearing",
        /* Distances measured from the site coordinates to each landmark; the
           times follow from them rather than the other way round. */
        items: [
          { place: "Historic Diriyah", time: "7 min", distance: "2.5 km" },
          { place: "King Abdullah Financial District", time: "16 min", distance: "8.6 km" },
          { place: "King Khalid International Airport", time: "32 min", distance: "27.7 km" },
          { place: "King Salman Park", time: "22 min", distance: "16.7 km" },
        ],
      },
      plan: {
        label: "24°44′58″N · 46°33′24″E",
        attribution: "Wadi geometry: OpenStreetMap",
        north: "N",
        scale: "1 km",
        site: "Thurayya site",
        wadi: "Wadi Hanifa watercourse",
        terraces: [
          { name: "Upper terrace", detail: "Horizon Villas & Dar Thurayya · 14 houses" },
          { name: "Middle terrace", detail: "Oasis Courts · 18 houses" },
          { name: "Lower terrace", detail: "Valley Terraces · 16 houses" },
        ],
      },
    },

    residences: {
      eyebrow: "Residences",
      title: "Four ways to live here",
      body: "From a terrace above the watercourse to a house built around its own courtyard and light well. Each type has its own logic for handling sun and privacy.",
      units: [
        {
          name: "Valley Terraces",
          type: "3 bedrooms",
          area: "380 m²",
          note: "Low houses on the lower terrace, with a sunken garden and a balcony over the watercourse.",
          count: "16 units",
        },
        {
          name: "Oasis Courts",
          type: "4 bedrooms",
          area: "540 m²",
          note: "A courtyard at the heart, with rooms turning around it the way old Najdi houses did.",
          count: "18 units",
        },
        {
          name: "Horizon Villas",
          type: "5 bedrooms",
          area: "720 m²",
          note: "On the upper terrace, full-height glazing and an infinity pool that dissolves into the skyline.",
          count: "13 units",
        },
        {
          name: "Dar Thurayya",
          type: "6 bedrooms",
          area: "1,100 m²",
          note: "One house that will not be repeated, at the highest point of the site, with a majlis for forty guests.",
          count: "One residence",
          signature: true,
        },
      ],
      cta: "Request the residence book",
    },

    amenities: {
      eyebrow: "Lifestyle",
      title: "What makes the day longer",
      body: "No crowded club, no waiting lists. A few facilities, sized for a small number of families, running quietly all year.",
      drawingNote: "Section drawings from the project file · approximate scale",
      /* Order matches the glyphs in components/ui/AmenityGlyph.jsx. */
      items: [
        {
          name: "The Olive Grove",
          meta: "300 trees",
          note: "Three hundred mature olive trees, lifted from neighbouring land and replanted at the centre of the site. They fruit in November, and the harvest is divided between the houses.",
        },
        {
          name: "Infinity Pool",
          meta: "50 metres",
          note: "Fifty metres along the upper terrace, its edge dissolving into the line of the valley. Heated through winter, shaded at the height of summer.",
        },
        {
          name: "Wellness House",
          meta: "1,200 m²",
          note: "Spa and a Moroccan hammam under a pierced dome, with a gym looking over the valley. Never more than eight people in any hour.",
        },
        {
          name: "The Majlis",
          meta: "40 seats",
          note: "A shared reception hall under a high timber ceiling, with a stone hearth. Residents book it for their occasions at no charge.",
        },
        {
          name: "Wadi Promenade",
          meta: "4 kilometres",
          note: "Shaded paths the length of the bank, laid in gravel from the wadi itself and lit low from the ground at night.",
        },
        {
          name: "Private Dining",
          meta: "25 seats",
          note: "A seasonal kitchen around a single long table, reserved in advance by residents and their guests alone.",
        },
        {
          name: "Padel & Tennis",
          meta: "3 courts",
          note: "Two padel courts and one tennis court, sunk below grade to keep the sound down, under low night lighting.",
        },
        {
          name: "Concierge",
          meta: "24 hours",
          note: "A resident team that doesn't sleep — household management, hospitality, maintenance and travel.",
        },
      ],
    },

    gallery: {
      eyebrow: "Gallery",
      title: "Glimpses of the land",
      body: "Images from the site and from the 1:1 architectural mock-ups, taken between first light and sunset.",
      openHint: "Click to enlarge",
      close: "Close",
      previous: "Previous",
      next: "Next",
      plates: [
        { caption: "The valley at first light", meta: "Site · March" },
        { caption: "The olive grove after planting", meta: "Site · January" },
        { caption: "Courtyard, Oasis Courts", meta: "1:1 mock-up" },
        { caption: "Shadow on the limestone wall", meta: "Material study" },
        { caption: "The view from the loggia", meta: "Shading study" },
        { caption: "The majlis at sunset", meta: "1:1 mock-up" },
      ],
    },

    contact: {
      eyebrow: "Register Interest",
      title: "Forty-eight houses. None of them announced twice.",
      body: "Sales are by invitation, released in phases. Leave your details and a project advisor will be in touch within one business day — or message us directly on WhatsApp.",
      form: {
        name: "Full name",
        namePlaceholder: "How you'd like to be addressed",
        email: "Email address",
        emailPlaceholder: "name@example.com",
        phone: "Mobile number",
        phonePlaceholder: "+966 50 123 4567",
        interest: "Residence of interest",
        interestOptions: [
          "Valley Terraces · 3 bed",
          "Oasis Courts · 4 bed",
          "Horizon Villas · 5 bed",
          "Dar Thurayya · 6 bed",
          "Undecided",
        ],
        message: "Notes",
        messagePlaceholder: "Tell us what you're looking for",
        submit: "Send request",
        submitting: "Sending…",
        again: "Fill the form again",
        /* The reveal. Anyone who fills this in has just demonstrated that the
           page works — so the honest thing is to say so, and to say who built
           it, rather than fake a confirmation. */
        demo: {
          label: "Thank you — but first",
          title: "This page is a demonstration.",
          body: [
            "Thurayya is entirely fictional: there is no land, no residences and no sales team. Your details were not sent anywhere and nothing was stored.",
            "I built this page to show what a real estate landing page can be — fast, deliberately animated, and fully bilingual in Arabic and English.",
            "And the fact that you got this far and filled the form in is exactly what a landing page is supposed to do.",
          ],
          cta: "I want a page at this level",
          author: "Designed and built by",
        },
        required: "This field is required",
        invalidEmail: "Please enter a valid email address",
        privacy: "Your details stay with the Thurayya sales team and are never shared with third parties.",
      },
      whatsapp: "Talk to us on WhatsApp",
      whatsappNote: "9am to 9pm, Riyadh time",
      office: {
        title: "Reception Pavilion",
        lines: ["Wadi Hanifa Road, north of Diriyah", "Riyadh, Kingdom of Saudi Arabia"],
        hours: "Saturday — Thursday · 10am — 8pm",
      },
    },

    footer: {
      tagline: "Where the Horizon Begins",
      closing: "Forty-eight houses on the rim of the valley. The first release is by invitation only.",
      cta: "Register Interest",
      timeLabel: "Now in Riyadh",
      indexTitle: "Index",
      builtBy: "Designed and built by",
      developer: "Developed by Thurayya Real Estate Group",
      rights: "All rights reserved",
      links: ["Privacy Policy", "Terms & Conditions"],
      disclaimer:
        "This is a portfolio demonstration designed and built by programmerkhaled.com. The project and all names within it are fictional, for presentation purposes.",
    },
  },
};

/** Digits-only phone for the WhatsApp deep link. */
export const WHATSAPP_NUMBER = "972599717309";

/* The project is fictional, so the message names the real subject: the page
   itself. Anyone who taps this is a prospective client for the developer. */
export const WHATSAPP_MESSAGE = {
  ar: "السلام عليكم خالد، شفت صفحة ثريّا وأعجبتني — أريد صفحة هبوط بهذا المستوى.",
  en: "Hi Khaled, I saw the Thurayya page and liked it — I'd like a landing page at this level.",
};

/** The developer behind the demo. */
export const AUTHOR = {
  name: "programmerkhaled.com",
  url: "https://programmerkhaled.com",
};
