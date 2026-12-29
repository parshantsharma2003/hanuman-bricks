/**
 * Centralized product catalogue for Hanuman Bhatta Company — all 8 traditional
 * Haryana brick varieties organized into 3 industrial categories.
 *
 * TECHNICAL ACCURACY & SAFETY:
 * - Traditional market names describe local sorting, appearance, or firing condition.
 * - They are NOT official BIS compressive strength classes (IS 1077:2025 / IS 3495).
 * - Do NOT invent N/mm² strength numbers, BIS certifications, unconfirmed prices,
 *   discounts, delivery fees, or stock availability.
 * - Unconfirmed prices stay `null` with `priceOnRequest: true` ("Contact for Price").
 */

export const PRODUCT_CATEGORIES = [
  {
    id: 'regular',
    title: {
      hi: 'नियमित पूरी इमारती ईंटें',
      en: 'Regular Building Bricks',
    },
    subtitle: {
      hi: 'दैनिक निर्माण व चिनाई के लिए भट्ठे पर छँटी हुई पूरी ईंटें।',
      en: 'Whole red clay bricks sorted for everyday masonry and building work.',
    },
  },
  {
    id: 'special',
    title: {
      hi: 'विशेष पकाई एवं छँटाई वाली सामग्री',
      en: 'Special Firing-Condition Bricks',
    },
    subtitle: {
      hi: 'कम पकी, अधिक पकी या दरारयुक्त जैसी अलग-अलग भट्ठी स्थितियों की सामग्री।',
      en: 'Kiln-sorted material distinguished by specific under-burnt, over-burnt, cracked, or heavily fired conditions.',
    },
  },
  {
    id: 'other',
    matchCategories: ['other', 'roofing'],
    title: {
      hi: 'अन्य मिट्टी निर्माण सामग्री',
      en: 'Other Clay Construction Materials',
    },
    subtitle: {
      hi: 'भराई/सोलिंग के लिए ईंट रोड़ा और ढलानदार छतों के लिए लाल मिट्टी की छत वाली टाइलें।',
      en: 'Brick Roda for filling/soling and Red Clay Roofing Tiles for sloped roofs.',
    },
  },
];

export const TECHNICAL_DISCLAIMER = {
  hi: 'स्थानीय भट्ठों द्वारा उपयोग किए जाने वाले पारंपरिक नाम (जैसे अव्वल, लाल पेटी, दोयम, पीली, चटका, मुंजड़/खंगर) बाजार छँटाई, रंग-रूप या पकाई की स्थिति बताते हैं। ये आधिकारिक BIS स्ट्रेंथ क्लास (IS 1077:2025) नहीं हैं। वास्तविक संपीड़न मज़बूती और उपयोग की उपयुक्तता IS 3495 की उचित जाँच पद्धति से तय होनी चाहिए।',
  en: 'Traditional brick names used by local bhattas describe market sorting, appearance, or firing condition. They are not official BIS compressive strength classes under IS 1077:2025. Actual compressive strength and suitability must be determined through appropriate testing (such as IS 3495 methods).',
};

export const PRODUCTS = [
  // ==================== CATEGORY A: REGULAR BUILDING BRICKS ====================
  {
    id: 'awwal-brick',
    slug: 'awwal-bricks',
    route: '/bricks/awwal-bricks/',
    category: 'regular',
    grade: '1',
    gradeLabel: {
      hi: 'अव्वल / नं. 1',
      en: 'Awwal / No. 1',
    },
    localName: {
      hi: 'अव्वल ईंट / नं. 1',
      en: 'Awwal Eent / No. 1',
    },
    name: {
      hi: 'अव्वल ईंट',
      en: 'Awwal Eent',
    },
    firingCondition: {
      hi: 'सही तरह से पकी हुई',
      en: 'Properly fired',
    },
    appearance: {
      hi: 'आमतौर पर एकसार लाल या लाल-भूरी रंगत',
      en: 'Generally uniform red or reddish-brown colour',
    },
    pricePerBrick: 9,
    pricePerThousand: 9000,
    priceOnRequest: false,
    currency: 'INR',
    shortUse: {
      hi: 'मुख्य दीवारें, बाहरी दीवारें और उपयुक्त चिनाई',
      en: 'Structural & exterior walls (subject to testing)',
    },
    shortDescription: {
      hi: 'साफ़ किनारे, तुलनात्मक रूप से एकसार आकार और अच्छी तरह पकी हुई प्रीमियम बाजार-छँटाई वाली ईंट।',
      en: 'Premium market-sorted bricks with well-defined edges, comparatively uniform shape, and properly fired structure.',
    },
    description: {
      hi: 'अव्वल ईंट (अव्वल / नं. 1) स्थानीय बाजार छँटाई में उच्च श्रेणी की लाल या लाल-भूरी ईंट मानी जाती है। वास्तविक जाँची गई गुणवत्ता और इंजीनियरिंग आवश्यकताओं के अधीन, यह मुख्य ढांचागत और बाहरी दीवारों सहित उपयुक्त चिनाई कार्यों के लिए उपयोग की जाती है।',
      en: 'Awwal Eent (Awwal / No. 1) represents premium market-sorted red clay bricks with generally uniform red or reddish-brown colour, well-defined edges, and properly fired structure. Suitable for masonry including structural and exterior walls, subject to actual tested quality and engineering requirements.',
    },
    characteristics: {
      hi: [
        'प्रीमियम बाजार-छँटाई वाली ईंटें',
        'साफ़ और बने हुए किनारे',
        'तुलनात्मक रूप से एकसार आकार',
        'अच्छी तरह पकी हुई बनावट',
      ],
      en: [
        'Premium market-sorted bricks',
        'Well-defined edges',
        'Comparatively uniform shape',
        'Properly fired structure',
      ],
    },
    applications: {
      hi: [
        'मुख्य ढांचागत दीवारें (जाँच व इंजीनियरिंग आवश्यकताओं के अधीन)',
        'नींव एवं बाहरी दीवारें',
        'उपयुक्त आवासीय व व्यावसायिक चिनाई',
      ],
      en: [
        'Main structural and exterior walls (subject to actual tested quality and engineering requirements)',
        'Foundations and primary masonry',
        'General quality building brickwork',
      ],
    },
    suitabilityWarning: {
      hi: null,
      en: null,
    },
    buyingInfo: {
      hi: [
        'वेबसाइट पर दी गई ₹9 प्रति ईंट (₹9,000 प्रति 1,000 ईंट) दर प्रारंभिक जानकारी के लिए है।',
        'आज के पक्के भाव और उपलब्धता की पुष्टि के लिए फ़ोन या व्हाट्सऐप पर संपर्क करें।',
        'तैयार ईंटों की आपूर्ति ट्रैक्टर-ट्रॉली द्वारा की जाती है; डिलीवरी भाड़ा स्थान के अनुसार अलग से तय होता है।',
        'बड़ी मात्रा का ऑर्डर देने से पहले आप काल्हपा-भंडेरी रोड स्थित भट्ठे पर आकर स्टॉक देख सकते हैं।',
      ],
      en: [
        'The listed rate of ₹9 per brick (₹9,000 per 1,000 bricks) is an initial reference price.',
        'Please call or message on WhatsApp to confirm today’s rate and availability.',
        'Finished bricks are supplied via tractor trolleys; delivery charges are confirmed separately by site location.',
        'You are welcome to visit the kiln on Kahlpa-Bhanderi Road before placing a bulk order.',
      ],
    },
    image: '/images/awwal-bricks.jpg',
    imageAlt: {
      hi: 'हनुमान भट्ठा कंपनी की अव्वल ईंट (नं. 1) जिस पर हनुमान नाम अंकित है',
      en: 'Awwal Eent (No. 1) red clay brick stamped with Hanuman by Hanuman Bhatta Company, Gohana',
    },
    imagePlaceholder: {
      title: {
        hi: 'अव्वल ईंट (नं. 1) की फ़ोटो',
        en: 'Awwal Eent (No. 1) Photo',
      },
      spec: {
        hi: 'अनुशंसित: 900 × 675 px (असली भट्ठे की ईंट)',
        en: 'Recommended: 900 × 675 px (authentic kiln photo)',
      },
    },
    seo: {
      title: {
        hi: 'अव्वल ईंट (नं. 1) की कीमत गोहाना | हनुमान भट्ठा कंपनी',
        en: 'Awwal Eent Gohana | Grade 1 Price & Details | Hanuman Bhatta Company',
      },
      description: {
        hi: 'गोहाना में अव्वल ईंट (नं. 1) ₹9 प्रति ईंट (₹9,000 प्रति 1,000)। हनुमान भट्ठा कंपनी, काल्हपा, गोहाना से सीधे भट्ठे की जानकारी।',
        en: 'Awwal Eent (No. 1) in Gohana at ₹9 per brick (₹9,000 per 1,000). Market-sorted red clay bricks from Hanuman Bhatta Company, Kahlpa, Gohana.',
      },
    },
    published: true,
    sortOrder: 1,
  },
  {
    id: 'lal-peti-brick',
    slug: 'lal-peti-bricks',
    route: '/bricks/lal-peti-bricks/',
    category: 'regular',
    grade: '1.5',
    gradeLabel: {
      hi: 'नं. 1.5 / मध्यम श्रेणी',
      en: 'No. 1.5 / Intermediate',
    },
    localName: {
      hi: 'लाल पेटी ईंट / नं. 1.5',
      en: 'Lal Peti Eent / No. 1.5',
    },
    name: {
      hi: 'लाल पेटी ईंट',
      en: 'Lal Peti Eent',
    },
    firingCondition: {
      hi: 'पकी हुई (मध्यम बाजार छँटाई)',
      en: 'Fired (intermediate sorting)',
    },
    appearance: {
      hi: 'लाल या लाली लिए हुए रंग',
      en: 'Red or reddish colour',
    },
    pricePerBrick: 8.5,
    pricePerThousand: 8500,
    priceOnRequest: false,
    currency: 'INR',
    shortUse: {
      hi: 'प्लास्टर वाली चिनाई, पार्टीशन और चारदीवारी',
      en: 'Plastered masonry, partitions & boundary walls',
    },
    shortDescription: {
      hi: 'लाल रंग की मध्यम श्रेणी ईंट — आकार, रंग व फिनिशिंग में अव्वल की तुलना में कुछ अंतर हो सकता है।',
      en: 'Intermediate red clay brick grade; may vary slightly more in shape, colour, and finish than Awwal.',
    },
    description: {
      hi: 'लाल पेटी ईंट (नं. 1.5) मध्यम बाजार छँटाई की लाल ईंट है। वास्तविक बैच गुणवत्ता के आधार पर यह प्लास्टर वाली चिनाई, पार्टीशन दीवारों और चारदीवारी जैसे उपयुक्त कार्यों के लिए चुनी जाती है। कुछ आपूर्तिकर्ता लाल पेटी और दोयम शब्दों को अलग-अलग या आपस में मिलाकर भी उपयोग करते हैं।',
      en: 'Lal Peti Eent (No. 1.5) is an intermediate market grade of red clay brick. Compared with Awwal, it may show greater variation in shape, colour, and finishing. Suitable for plastered masonry and other appropriate applications based on actual batch quality.',
    },
    characteristics: {
      hi: [
        'लाल या लाली लिए हुए रंग',
        'अव्वल की तुलना में आकार, रंग व फिनिशिंग में अधिक अंतर संभव',
        'दोयम (नं. 2) से स्वतंत्र रूप से प्रबंधित श्रेणी',
      ],
      en: [
        'Red or reddish colour',
        'May have greater variation in shape, colour, and finishing than Awwal',
        'Maintained independently from Doyam (No. 2)',
      ],
    },
    applications: {
      hi: [
        'प्लास्टर वाली चिनाई (वास्तविक बैच गुणवत्ता के अनुसार)',
        'पार्टीशन और अंदरूनी दीवारें',
        'चारदीवारी (बाउंड्री वॉल)',
      ],
      en: [
        'Plastered masonry (based on actual batch quality)',
        'Partition and interior walls',
        'Boundary walls and non-load-bearing work',
      ],
    },
    suitabilityWarning: {
      hi: 'ध्यान दें: हरियाणा के अलग-अलग भट्ठों में लाल पेटी और दोयम शब्दों का उपयोग भिन्न हो सकता है। खरीद से पहले वास्तविक बैच की जाँच करें।',
      en: 'Note: Some Haryana suppliers use Lal Peti and Doyam interchangeably or with different local rules. Inspect the actual batch before ordering.',
    },
    buyingInfo: {
      hi: [
        'वेबसाइट पर दी गई ₹8.50 प्रति ईंट (₹8,500 प्रति 1,000 ईंट) दर प्रारंभिक जानकारी के लिए है।',
        'आज के पक्के भाव और उपलब्धता की पुष्टि के लिए फ़ोन या व्हाट्सऐप पर संपर्क करें।',
        'तैयार ईंटों की आपूर्ति ट्रैक्टर-ट्रॉली द्वारा की जाती है; डिलीवरी भाड़ा अलग से तय होता है।',
      ],
      en: [
        'The listed rate of ₹8.50 per brick (₹8,500 per 1,000 bricks) is an initial reference price.',
        'Call or message on WhatsApp to confirm the current rate and availability.',
        'Supplied by tractor trolley; delivery charges are confirmed separately.',
      ],
    },
    image: '/images/lal-peti-bricks.jpg',
    imageAlt: {
      hi: 'हनुमान भट्ठा कंपनी की लाल पेटी ईंट (नं. 1.5) जिस पर हनुमान नाम अंकित है',
      en: 'Lal Peti Eent (No. 1.5) red clay brick stamped with Hanuman by Hanuman Bhatta Company, Gohana',
    },
    imagePlaceholder: {
      title: {
        hi: 'लाल पेटी ईंट (नं. 1.5) की फ़ोटो',
        en: 'Lal Peti Eent (No. 1.5) Photo',
      },
      spec: {
        hi: 'अनुशंसित: 900 × 675 px (असली भट्ठे की ईंट)',
        en: 'Recommended: 900 × 675 px (authentic kiln photo)',
      },
    },
    seo: {
      title: {
        hi: 'लाल पेटी ईंट (नं. 1.5) की कीमत गोहाना | हनुमान भट्ठा कंपनी',
        en: 'Lal Peti Eent Gohana | Grade 1.5 Price | Hanuman Bhatta Company',
      },
      description: {
        hi: 'गोहाना में लाल पेटी ईंट (नं. 1.5) ₹8.50 प्रति ईंट (₹8,500 प्रति 1,000)। प्लास्टर वाली चिनाई, पार्टीशन और चारदीवारी के लिए उपयुक्त।',
        en: 'Lal Peti Eent (No. 1.5) in Gohana at ₹8.50 per brick (₹8,500 per 1,000). Economical red clay brick option from Hanuman Bhatta Company.',
      },
    },
    published: true,
    sortOrder: 2,
  },
  {
    id: 'doyam-brick',
    slug: 'doyam-bricks',
    route: '/bricks/doyam-bricks/',
    category: 'regular',
    grade: '2',
    gradeLabel: {
      hi: 'दोयम / नं. 2',
      en: 'No. 2 / Second Class',
    },
    localName: {
      hi: 'दोयम ईंट / नं. 2',
      en: 'Doyam Eent / No. 2',
    },
    name: {
      hi: 'दोयम ईंट',
      en: 'Doyam Eent',
    },
    firingCondition: {
      hi: 'पकी हुई (द्वितीय श्रेणी छँटाई)',
      en: 'Fired (second-class market sorting)',
    },
    appearance: {
      hi: 'आकार, माप या रंग में तुलनात्मक रूप से कम एकरूपता',
      en: 'Comparatively less uniform in shape, dimensions, or colour',
    },
    pricePerBrick: null,
    pricePerThousand: null,
    priceOnRequest: true,
    currency: 'INR',
    shortUse: {
      hi: 'जहाँ गुणवत्ता उपयुक्त हो वहाँ प्लास्टर वाली चिनाई',
      en: 'Plastered masonry where suitable',
    },
    shortDescription: {
      hi: 'पारंपरिक द्वितीय श्रेणी भट्ठा छँटाई वाली ईंट। भाव पुष्टि के लिए संपर्क करें।',
      en: 'Traditional second-class kiln-sorted bricks. Contact us for current pricing.',
    },
    description: {
      hi: 'दोयम ईंट (नं. 2) पारंपरिक भट्ठों में छँटाई की जाने वाली द्वितीय श्रेणी की लाल ईंट है। इसका आकार, माप या रंग अव्वल ईंट की तुलना में कम एकसार हो सकता है। हरियाणा व उत्तर भारत के कुछ आपूर्तिकर्ता लाल पेटी और दोयम का उपयोग अलग-अलग या आपस में मिलाकर करते हैं, इसलिए हमने दोनों को अलग उत्पाद के रूप में रखा है।',
      en: 'Doyam Eent (No. 2) is a traditional second-class kiln-sorted brick with comparatively less uniformity in shape, dimensions, or colour. Because some Haryana and North Indian suppliers use Lal Peti and Doyam interchangeably or define them differently, both entries are kept separate and independently editable.',
    },
    characteristics: {
      hi: [
        'पारंपरिक द्वितीय श्रेणी भट्ठा छँटाई',
        'आकार, माप या रंग में हल्का अंतर संभव',
        'लाल पेटी से अलग स्वतंत्र प्रविष्टि',
      ],
      en: [
        'Traditional second-class kiln-sorted brick',
        'Less uniform in shape, dimensions, or colour than Awwal',
        'Independently managed alongside Lal Peti',
      ],
    },
    applications: {
      hi: [
        'प्लास्टर वाली चिनाई (जहाँ वास्तविक बैच गुणवत्ता उपयुक्त हो)',
        'सामान्य गैर-प्रदर्शित (छुपे हुए) चिनाई कार्य',
      ],
      en: [
        'Plastered masonry where actual batch quality is suitable',
        'Concealed masonry work subject to inspection',
      ],
    },
    suitabilityWarning: {
      hi: 'कीमत और उपलब्धता की पुष्टि तथा वास्तविक बैच की स्थिति देखकर ही निर्माण कार्य के लिए चयन करें।',
      en: 'Confirm current availability, local classification, and actual batch suitability before ordering.',
    },
    buyingInfo: {
      hi: [
        'इस ईंट की कीमत अभी वेबसाइट पर निश्चित नहीं है — आज के रेट के लिए कृपया संपर्क करें।',
        'कृपया बताएं कि आपको प्लास्टर वाली चिनाई या किस कार्य के लिए कितनी ईंटें चाहिए।',
        'ऑर्डर से पहले भट्ठे पर आकर वास्तविक स्टॉक देख सकते हैं।',
      ],
      en: [
        'Pricing is not listed online yet — please contact us directly for current rates.',
        'Share your approximate quantity and intended construction use when enquiring.',
        'You can inspect available kiln lots on Kahlpa-Bhanderi Road before ordering.',
      ],
    },
    image: '/images/doyam-bricks.jpg',
    imageAlt: {
      hi: 'हनुमान भट्ठा कंपनी, काल्हपा, गोहाना में भट्ठे पर छँटकर रखी दोयम ईंट (नं. 2) का ढेर',
      en: 'Stack of Doyam Eent (No. 2) red clay bricks stamped with Hanuman at Hanuman Bhatta Company, Gohana',
    },
    imagePlaceholder: {
      title: {
        hi: 'दोयम ईंट (नं. 2) की फ़ोटो',
        en: 'Doyam Eent (No. 2) Photo',
      },
      spec: {
        hi: 'अनुशंसित: 900 × 675 px (असली भट्ठे की ईंट)',
        en: 'Recommended: 900 × 675 px (authentic kiln photo)',
      },
    },
    seo: {
      title: {
        hi: 'दोयम ईंट (नं. 2) गोहाना | भाव पूछें | हनुमान भट्ठा कंपनी',
        en: 'Doyam Eent Gohana | Second-Class Bricks | Hanuman Bhatta Company',
      },
      description: {
        hi: 'गोहाना में दोयम ईंट (नं. 2) की उपलब्धता और आज के भाव के लिए हनुमान भट्ठा कंपनी, काल्हपा से संपर्क करें।',
        en: 'Traditional second-class Doyam Eent (No. 2) at Hanuman Bhatta Company, Kahlpa, Gohana. Contact us for current rate and availability.',
      },
    },
    published: true,
    sortOrder: 3,
  },

  // ==================== CATEGORY B: SPECIAL FIRING-CONDITION MATERIAL ====================
  {
    id: 'peela-brick',
    slug: 'peela-bricks',
    route: '/bricks/peela-bricks/',
    category: 'special',
    grade: '3',
    gradeLabel: {
      hi: 'पीली ईंट / नं. 3',
      en: 'No. 3 / Third Class',
    },
    localName: {
      hi: 'पीली ईंट / नं. 3',
      en: 'Peela Eent / No. 3',
    },
    name: {
      hi: 'पीली ईंट',
      en: 'Peela Eent',
    },
    firingCondition: {
      hi: 'कम पकी हुई (अंडर-बर्न्ट)',
      en: 'Under-burnt',
    },
    appearance: {
      hi: 'हल्का पीला या पीलापन लिए हुए रंग',
      en: 'Pale yellow or yellowish colour',
    },
    pricePerBrick: null,
    pricePerThousand: null,
    priceOnRequest: true,
    currency: 'INR',
    shortUse: {
      hi: 'केवल जाँच और स्वीकृति के बाद सीमित गैर-भार कार्य',
      en: 'Only non-structural work with approval',
    },
    shortDescription: {
      hi: 'कम पकी हुई पीली मिट्टी की ईंट। मुख्य ढांचागत या स्थायी बाहरी दीवारों के लिए अनुशंसित नहीं।',
      en: 'Under-burnt pale yellow clay bricks with potentially lower strength and higher water absorption.',
    },
    description: {
      hi: 'पीली ईंट (नं. 3) कम पकी हुई मिट्टी की ईंट होती है। इसका रंग हल्का पीला या पीलापन लिए हुए होता है और इसमें संभावित रूप से कम मज़बूती व अधिक पानी सोखने की प्रवृत्ति हो सकती है। बिना जाँच और पेशेवर स्वीकृति के इसे मुख्य दीवारों या स्थायी बाहरी चिनाई में नहीं लगाना चाहिए।',
      en: 'Peela Eent (No. 3) refers to under-burnt clay bricks, typically pale yellow or yellowish in colour. Because they may exhibit lower strength and higher water absorption, they should not be recommended for structural or permanent exposed masonry without appropriate testing and professional approval.',
    },
    characteristics: {
      hi: [
        'कम पकी हुई (अंडर-बर्न्ट) मिट्टी की ईंट',
        'संभावित रूप से कम मज़बूती',
        'अधिक पानी सोखने की आशंका',
      ],
      en: [
        'Under-burnt firing condition',
        'Potentially lower strength',
        'Potentially higher water absorption',
      ],
    },
    applications: {
      hi: [
        'जाँच व इंजीनियर की स्वीकृति के बिना मुख्य या स्थायी बाहरी चिनाई में उपयोग न करें',
      ],
      en: [
        'Not recommended for load-bearing, structural, or permanent exposed masonry without testing and professional approval',
      ],
    },
    suitabilityWarning: {
      hi: 'चेतावनी: पीली (कम पकी) ईंट को भार सहने वाली दीवारों, नींव या पानी के संपर्क वाली स्थायी चिनाई के लिए अनुशंसित नहीं किया जाता।',
      en: 'Warning: Under-burnt Peela bricks must not be used in load-bearing walls, foundations, or permanent exposed masonry without testing and professional approval.',
    },
    buyingInfo: {
      hi: [
        'कीमत और उपलब्धता के लिए सीधे संपर्क करें (वेबसाइट पर भाव सूचीबद्ध नहीं है)।',
        'लेने से पहले उपयोग का उद्देश्य और वास्तविक बैच की स्थिति की पुष्टि अवश्य करें।',
      ],
      en: [
        'Price is not confirmed online — contact us for current availability and rate.',
        'Always confirm the intended use and inspect material condition before purchasing.',
      ],
    },
    image: '/images/peela-bricks.jpg',
    imageAlt: {
      hi: 'हनुमान भट्ठा कंपनी, काल्हपा, गोहाना में HBC मुहर वाली पीली ईंट (नं. 3) का ढेर',
      en: 'Stack of HBC-stamped Peela Eent (No. 3) pale yellowish clay bricks at Hanuman Bhatta Company, Gohana',
    },
    imagePlaceholder: {
      title: {
        hi: 'पीली ईंट (नं. 3) की फ़ोटो',
        en: 'Peela Eent (No. 3) Photo',
      },
      spec: {
        hi: 'अनुशंसित: 900 × 675 px (असली भट्ठे की ईंट)',
        en: 'Recommended: 900 × 675 px (authentic kiln photo)',
      },
    },
    seo: {
      title: {
        hi: 'पीली ईंट (नं. 3) जानकारी एवं भाव | हनुमान भट्ठा कंपनी, गोहाना',
        en: 'Peela Eent (No. 3) | Under-Burnt Bricks | Hanuman Bhatta Company',
      },
      description: {
        hi: 'गोहाना में पीली ईंट (नं. 3, कम पकी मिट्टी ईंट) की जानकारी, उपयुक्तता चेतावनी और भाव के लिए संपर्क करें।',
        en: 'Information and suitability notes for Peela Eent (No. 3, under-burnt bricks) at Hanuman Bhatta Company, Gohana. Contact for price.',
      },
    },
    published: true,
    sortOrder: 4,
  },
  {
    id: 'chatka-brick',
    slug: 'chatka-bricks',
    route: '/bricks/chatka-bricks/',
    category: 'special',
    grade: '4',
    gradeLabel: {
      hi: 'चटका ईंट / नं. 4',
      en: 'Chatka / No. 4',
    },
    localName: {
      hi: 'चटका ईंट / नं. 4',
      en: 'Chatka Eent / No. 4',
    },
    name: {
      hi: 'चटका ईंट',
      en: 'Chatka Eent',
    },
    firingCondition: {
      hi: 'अधिक पकाई या दरार (दोनों अलग स्थितियाँ हैं)',
      en: 'Over-burnt or cracked (separate conditions)',
    },
    appearance: {
      hi: 'गहरा रंग, अनियमित, विकृत या दरारयुक्त हो सकती है',
      en: 'May be dark, irregular, distorted, or cracked',
    },
    pricePerBrick: null,
    pricePerThousand: null,
    priceOnRequest: true,
    currency: 'INR',
    shortUse: {
      hi: 'छँटी हुई सामग्री से गैर-ढांचागत भराई या एग्रीगेट',
      en: 'Sorted non-structural filling or aggregate',
    },
    shortDescription: {
      hi: 'कुछ पारंपरिक वर्गीकरणों में नं. 4 सामग्री। अधिक पकाई और दरार को अलग स्थितियों में देखा जाता है।',
      en: 'Grade No. 4 in some traditional classifications; over-burning and cracking are separate conditions.',
    },
    description: {
      hi: 'चटका ईंट का नाम कुछ पारंपरिक वर्गीकरणों में नं. 4 सामग्री के लिए उपयोग होता है। यह गहरी, टेढ़ी-मेढ़ी, विकृत या दरारयुक्त हो सकती है। ध्यान रखें कि अधिक पकाई (ओवर-बर्निंग) और दरार (क्रैकिंग) अलग-अलग स्थितियाँ हैं — हर चटका ईंट को विट्रीफ़ाइड या दरारयुक्त नहीं कहा जा सकता।',
      en: 'Chatka Eent represents Grade No. 4 in some traditional classifications and may appear dark, irregular, distorted, or cracked. Over-burning and cracking are separate conditions—not every Chatka brick is vitrified, and not every over-burnt brick is cracked.',
    },
    characteristics: {
      hi: [
        'अधिक पकाई और दरार अलग-अलग स्थितियाँ हैं',
        'आकार, रंग या सतह में अनियमितता हो सकती है',
        'छँटाई के आधार पर ही उपयोग तय करें',
      ],
      en: [
        'Over-burning and cracking are treated as separate conditions',
        'May show dark colour, distortion, or cracking',
        'Requires sorting based on actual condition',
      ],
    },
    applications: {
      hi: [
        'उपयुक्त छँटी हुई सामग्री केवल गैर-ढांचागत भराई के लिए',
        'संबंधित एग्रीगेट / रोड़ी उपयोग (वास्तविक स्थिति के अधीन)',
      ],
      en: [
        'Suitable sorted material for appropriate non-structural filling',
        'Appropriate aggregate uses depending on condition',
      ],
    },
    suitabilityWarning: {
      hi: 'चेतावनी: चटका सामग्री को नींव या मुख्य भार सहने वाली दीवारों के लिए मानक विकल्प न मानें।',
      en: 'Warning: Do not assume Chatka material is suitable for foundations or load-bearing walls without proper sorting and approval.',
    },
    buyingInfo: {
      hi: [
        'कीमत अभी निश्चित नहीं है — भाव व उपलब्धता के लिए सीधे संपर्क करें।',
        'लेने से पहले सामग्री की छँटाई और वास्तविक स्थिति भट्ठे पर जाँच लें।',
      ],
      en: [
        'Pricing is not confirmed online — contact us for rate and availability.',
        'Inspect sorted material directly at the kiln to confirm it fits your filling or aggregate requirement.',
      ],
    },
    image: '/images/chatka-bricks.png',
    imageAlt: {
      hi: 'हनुमान भट्ठा कंपनी, काल्हपा, गोहाना की चटका ईंट (नं. 4) का ढेर',
      en: 'Stack of Chatka Eent (No. 4) kiln-sorted bricks at Hanuman Bhatta Company, Gohana',
    },
    imagePlaceholder: {
      title: {
        hi: 'चटका ईंट (नं. 4) की फ़ोटो',
        en: 'Chatka Eent (No. 4) Photo',
      },
      spec: {
        hi: 'अनुशंसित: 900 × 675 px (असली भट्ठे की सामग्री)',
        en: 'Recommended: 900 × 675 px (authentic kiln photo)',
      },
    },
    seo: {
      title: {
        hi: 'चटका ईंट (नं. 4) गोहाना | भाव पूछें | हनुमान भट्ठा कंपनी',
        en: 'Chatka Eent (No. 4) Gohana | Hanuman Bhatta Company',
      },
      description: {
        hi: 'गोहाना में चटका ईंट (नं. 4, अधिक पकी/दरारयुक्त सामग्री) की जानकारी और भाव के लिए हनुमान भट्ठा कंपनी से संपर्क करें।',
        en: 'Chatka Eent (No. 4) traditional kiln-sorted material at Hanuman Bhatta Company, Gohana. Contact us for availability and pricing.',
      },
    },
    published: true,
    sortOrder: 5,
  },
  {
    id: 'munjad-khangar-brick',
    slug: 'munjad-khangar-bricks',
    route: '/bricks/munjad-khangar-bricks/',
    category: 'special',
    grade: 'Special',
    gradeLabel: {
      hi: 'अत्यधिक पकी भट्ठी सामग्री',
      en: 'Heavily Fired Material',
    },
    localName: {
      hi: 'मुंजड़ / खंगर (संबंधित: झामा)',
      en: 'Munjad / Khangar (related: Jhama)',
    },
    name: {
      hi: 'मुंजड़ / खंगर',
      en: 'Munjad / Khangar',
    },
    firingCondition: {
      hi: 'अत्यधिक पकी हुई (कहीं-कहीं विट्रीफ़ाइड)',
      en: 'Heavily fired (potentially vitrified)',
    },
    appearance: {
      hi: 'अक्सर गहरा भूरा, लाल-भूरा या कालापन लिए हुए',
      en: 'Often dark brown, reddish-brown, or blackish',
    },
    pricePerBrick: null,
    pricePerThousand: null,
    priceOnRequest: true,
    currency: 'INR',
    shortUse: {
      hi: 'सोलिंग, रोड-बेस या क्रश्ड एग्रीगेट के लिए चयनित सामग्री',
      en: 'Soling, road-base, or crushed aggregate',
    },
    shortDescription: {
      hi: 'अत्यधिक पकी हुई स्थानीय भट्ठी सामग्री। मुंजड़, खंगर और झामा संबंधित शब्द हैं, लेकिन हमेशा एक समान नहीं होते।',
      en: 'Heavily fired kiln material. Related local terms (Munjad, Khangar, Jhama) are not automatically identical.',
    },
    description: {
      hi: 'मुंजड़ और खंगर स्थानीय स्तर पर अत्यधिक पकी हुई भट्ठे की सामग्री के लिए प्रयुक्त नाम हैं। यह सघन, अनियमित, विकृत या विट्रीफ़ाइड हो सकती है। ध्यान रहे कि मुंजड़, खंगर और झामा संबंधित शब्द हैं, लेकिन हर भट्ठे पर इन्हें एक ही वस्तु नहीं माना जाता।',
      en: 'Munjad and Khangar are traditional local terms for heavily fired kiln material, often dark brown, reddish-brown, or blackish. It may be dense, irregular, distorted, or vitrified. Munjad, Khangar, and Jhama are related terms but not automatically identical across all kilns.',
    },
    characteristics: {
      hi: [
        'सघन, अनियमित, विकृत या विट्रीफ़ाइड हो सकती है',
        'अक्सर गहरा भूरा, लाल-भूरा या कालापन',
        'मुंजड़, खंगर और झामा की स्थानीय परिभाषा भिन्न हो सकती है',
      ],
      en: [
        'May be dense, irregular, distorted, or vitrified',
        'Often dark brown, reddish-brown, or blackish',
        'Munjad, Khangar, and Jhama should be confirmed locally',
      ],
    },
    applications: {
      hi: [
        'वास्तविक स्थिति के अनुसार सोलिंग कार्य',
        'रोड-बेस या क्रश्ड एग्रीगेट के चयनित उपयोग',
      ],
      en: [
        'Selected material for soling (depending on actual condition)',
        'Road-base or crushed aggregate applications',
      ],
    },
    suitabilityWarning: {
      hi: 'चेतावनी: हर मुंजड़ या खंगर टुकड़ा नींव या मानक चिनाई के लिए उपयुक्त नहीं होता। उपयोग से पहले वास्तविक स्थिति की जाँच करें।',
      en: 'Warning: Not every Munjad or Khangar piece is suitable for foundations or standard masonry. Verify actual condition first.',
    },
    buyingInfo: {
      hi: [
        'भाव और मात्रा उपलब्धता की पुष्टि के लिए सीधे संपर्क करें।',
        'आप भट्ठे पर आकर अपनी जरूरत के अनुसार सामग्री देख सकते हैं।',
      ],
      en: [
        'Contact us for current pricing and material availability.',
        'Inspect the material lot at our kiln before arranging tractor-trolley transport.',
      ],
    },
    image: '/images/munjad-khangar-bricks.jpg',
    imageAlt: {
      hi: 'हनुमान भट्ठा कंपनी, काल्हपा, गोहाना में भट्ठे पर रखी मुंजड़ / खंगर (अत्यधिक पकी हुई HBC मुहर वाली) ईंटों का ढेर',
      en: 'Stack of heavily fired HBC-stamped Munjad / Khangar kiln bricks at Hanuman Bhatta Company, Gohana',
    },
    imagePlaceholder: {
      title: {
        hi: 'मुंजड़ / खंगर की फ़ोटो',
        en: 'Munjad / Khangar Photo',
      },
      spec: {
        hi: 'अनुशंसित: 900 × 675 px (असली भट्ठे की सामग्री)',
        en: 'Recommended: 900 × 675 px (authentic kiln photo)',
      },
    },
    seo: {
      title: {
        hi: 'मुंजड़ / खंगर ईंट गोहाना | भाव पूछें | हनुमान भट्ठा कंपनी',
        en: 'Munjad Eent / Khangar Eent Gohana | Hanuman Bhatta Company',
      },
      description: {
        hi: 'गोहाना में मुंजड़ और खंगर (अत्यधिक पकी भट्ठी सामग्री) सोलिंग व रोड-बेस संबंधी जानकारी एवं भाव के लिए संपर्क करें।',
        en: 'Munjad and Khangar heavily fired kiln material in Gohana for soling and road-base considerations. Contact Hanuman Bhatta Company for price.',
      },
    },
    published: true,
    sortOrder: 6,
  },

  // ==================== CATEGORY C: OTHER CLAY CONSTRUCTION MATERIALS ====================
  {
    id: 'brick-roda',
    slug: 'brick-roda',
    route: '/bricks/brick-roda/',
    category: 'other',
    grade: 'Roda',
    gradeLabel: {
      hi: 'टूटी / कुचली ईंट सामग्री',
      en: 'Broken Brick Fragments',
    },
    localName: {
      hi: 'ईंट रोड़ा / रोरा',
      en: 'Eent Roda / Rora',
    },
    name: {
      hi: 'ईंट रोड़ा',
      en: 'Brick Roda / Rora',
    },
    firingCondition: {
      hi: 'पकी मिट्टी के टूटे/कुचले टुकड़े',
      en: 'Fired clay fragments',
    },
    appearance: {
      hi: 'खुले, टूटे या कुचले हुए लाल ईंट के टुकड़े',
      en: 'Loose broken or crushed clay brick fragments',
    },
    pricePerBrick: null,
    pricePerThousand: null,
    priceOnRequest: true,
    currency: 'INR',
    shortUse: {
      hi: 'भराई, समतलीकरण (लेवलिंग), सोलिंग और एग्रीगेट',
      en: 'Filling, levelling, soling & aggregate',
    },
    shortDescription: {
      hi: 'निर्दिष्ट भराई, समतलीकरण, सोलिंग और एग्रीगेट कार्यों के लिए टूटे/कुचले लाल ईंट के टुकड़े।',
      en: 'Broken or crushed clay brick fragments for specified filling, levelling, soling, and aggregate uses.',
    },
    description: {
      hi: 'ईंट रोड़ा (रोरा) टूटे या कुचले हुए पकी मिट्टी के टुकड़ों की अलग सामग्री है। इसका उपयोग निर्दिष्ट भराई, समतलीकरण, सोलिंग और एग्रीगेट कार्यों में किया जाता है। इसे पूरी इमारती ईंटों के साथ मिलाकर नहीं रखा जाता।',
      en: 'Brick Roda / Rora consists of broken or crushed fired clay brick fragments used for specified filling, levelling, soling, and aggregate applications. It is kept separate from whole building bricks.',
    },
    characteristics: {
      hi: [
        'खुले टूटे या कुचले हुए मिट्टी के टुकड़े',
        'पूरी इमारती ईंट नहीं',
        'भराई व सोलिंग के लिए अलग सामग्री रूप',
      ],
      en: [
        'Broken or crushed fired clay brick fragments',
        'Not complete building bricks',
        'Separate material form for filling and soling',
      ],
    },
    applications: {
      hi: [
        'निर्दिष्ट भराई (फिलिंग) कार्य',
        'समतलीकरण (लेवलिंग)',
        'सोलिंग और एग्रीगेट उपयोग',
      ],
      en: [
        'Specified filling applications',
        'Site levelling',
        'Soling and aggregate uses',
      ],
    },
    suitabilityWarning: {
      hi: 'नोट: रोड़ा टूटे ईंट के टुकड़ों की सामग्री है; इसे पूरी ईंट या मानक चिनाई के रूप में प्रस्तुत नहीं किया जाता।',
      en: 'Note: Brick Roda is broken fragment material and must not be counted or used as complete whole masonry bricks.',
    },
    buyingInfo: {
      hi: [
        'रोड़ा ट्रैक्टर-ट्रॉली के अनुसार उपलब्धता पर निर्भर करता है — भाव के लिए संपर्क करें।',
        'मात्रा (ट्रॉली की संख्या) और डिलीवरी स्थान की जानकारी देकर पूछताछ करें।',
      ],
      en: [
        'Availability and pricing depend on requirement — contact us directly.',
        'Specify approximate trolley quantity and site location when enquiring.',
      ],
    },
    image: '/images/brick-roda.png',
    imageAlt: {
      hi: 'हनुमान भट्ठा कंपनी, काल्हपा, गोहाना में भराई और सोलिंग के लिए ईंट रोड़ा (रोरा / ब्रिक बैट्स)',
      en: 'Brick Roda / Rora broken red clay brick fragments for filling and soling at Hanuman Bhatta Company, Gohana',
    },
    imagePlaceholder: {
      title: {
        hi: 'ईंट रोड़ा (रोरा) की फ़ोटो',
        en: 'Brick Roda / Rora Photo',
      },
      spec: {
        hi: 'अनुशंसित: 900 × 675 px (असली रोड़ा स्टॉक)',
        en: 'Recommended: 900 × 675 px (authentic yard photo)',
      },
    },
    seo: {
      title: {
        hi: 'ईंट रोड़ा / रोरा गोहाना | भाव पूछें | हनुमान भट्ठा कंपनी',
        en: 'Eent Roda / Brick Rora Gohana | Hanuman Bhatta Company',
      },
      description: {
        hi: 'गोहाना में भराई, लेवलिंग और सोलिंग के लिए ईंट रोड़ा (रोरा) की उपलब्धता व भाव हेतु हनुमान भट्ठा कंपनी से संपर्क करें।',
        en: 'Brick Roda / Rora fragments in Gohana for specified filling, levelling, soling, and aggregate uses. Contact Hanuman Bhatta Company.',
      },
    },
    published: true,
    sortOrder: 7,
  },
  {
    id: 'red-clay-roofing-tiles',
    slug: 'red-clay-roofing-tiles',
    route: '/bricks/red-clay-roofing-tiles/',
    category: 'roofing',
    categoryLabel: {
      hi: 'छत निर्माण सामग्री',
      en: 'Roofing Materials',
    },
    grade: null,
    gradeLabel: {
      hi: 'छत निर्माण सामग्री',
      en: 'Roofing Materials',
    },
    localName: {
      hi: 'खपरैल / छत की मिट्टी की टाइलें',
      en: 'Khaprail / Terracotta Roofing Tiles',
    },
    altNames: [
      'Clay Roof Tiles',
      'Terracotta Roofing Tiles',
      'Khaprail',
      'Red Clay Roof Tiles',
      'छत की मिट्टी की टाइलें',
      'खपरैल',
    ],
    name: {
      hi: 'लाल मिट्टी की छत वाली टाइलें',
      en: 'Red Clay Roofing Tiles',
    },
    material: {
      hi: 'प्राकृतिक मिट्टी / टेराकोटा',
      en: 'Natural clay / terracotta',
    },
    manufacturingMethod: null,
    firingCondition: {
      hi: 'आकार देकर भट्ठे में पकाई गई मिट्टी (निर्माण विधि की पुष्टि लंबित)',
      en: 'Shaped and fired clay (confirm manufacturing method locally)',
    },
    tileProfile: null,
    dimensions: null,
    weightPerTile: null,
    colour: {
      hi: 'प्राकृतिक लाल, लाल-भूरा या टेराकोटा रंग',
      en: 'Natural red, reddish-brown or terracotta colour',
    },
    finish: null,
    appearance: {
      hi: 'प्राकृतिक लाल, लाल-भूरा या टेराकोटा रंग',
      en: 'Natural red, reddish-brown or terracotta colour',
    },
    installationInfo: {
      hi: 'टाइल का सही प्रकार, आकार और लगाने का तरीका छत की ढलान व बनावट के अनुसार चुना जाना चाहिए।',
      en: 'The appropriate tile profile, dimensions, and installation method should be selected according to the sloped roof design.',
    },
    unitLabel: {
      hi: 'टाइल (पीस)',
      en: 'pieces',
    },
    pricePerBrick: null,
    pricePerThousand: null,
    pricePer100: null,
    minOrderQuantity: null,
    priceOnRequest: true,
    currency: 'INR',
    shortUse: {
      hi: 'उपयुक्त ढलानदार छतों के लिए छत कवरिंग सामग्री',
      en: 'Roof covering for suitable sloped roofs',
    },
    shortDescription: {
      hi: 'प्राकृतिक लाल मिट्टी और टेराकोटा रंग वाली छत की टाइलें (खपरैल) — ढलानदार छतों के लिए।',
      en: 'Natural red clay / terracotta roofing tiles for suitable sloped-roof structures.',
    },
    description: {
      hi: 'लाल मिट्टी से बनी छत की टाइलें पारंपरिक और आधुनिक ढलानदार छतों के लिए उपयोग की जाती हैं। इन्हें आकार देकर भट्ठे में पकाया जाता है। इनका प्राकृतिक लाल और टेराकोटा रंग छत को पारंपरिक रूप देता है। टाइल का सही प्रकार, आकार और लगाने का तरीका छत की बनावट के अनुसार चुना जाना चाहिए।',
      en: 'Red clay roofing tiles are made from shaped and fired natural clay. They are used as roof-covering materials for suitable sloped roofs and provide a traditional terracotta appearance. The appropriate tile profile, dimensions and installation method should be selected according to the roof design.',
    },
    characteristics: {
      hi: [
        'प्राकृतिक मिट्टी / टेराकोटा से निर्मित',
        'प्राकृतिक लाल, लाल-भूरा या टेराकोटा रंग',
        'आकार देकर भट्ठे में पकाई गई सामग्री',
        'छत के डिज़ाइन के अनुसार प्रोफ़ाइल व लगाने की विधि चुनें',
      ],
      en: [
        'Made from natural clay / terracotta',
        'Natural red, reddish-brown, or terracotta colour',
        'Shaped and fired clay material',
        'Tile profile, dimensions, and installation method depend on roof design',
      ],
    },
    applications: {
      hi: [
        'उपयुक्त ढलानदार छतों के लिए छत कवरिंग',
        'पारंपरिक भवन और फार्महाउस (टाइल डिज़ाइन व इंस्टॉलेशन के अनुसार)',
        'शेड, कॉटेज और वास्तुशिल्प (आर्किटेक्चरल) छत कार्य',
      ],
      en: [
        'Roof covering for suitable sloped-roof structures',
        'Traditional buildings and farmhouses (depending on tile design and installation)',
        'Sheds, cottages, and architectural roofing applications',
      ],
    },
    suitabilityWarning: {
      hi: 'नोट: टाइल का माप, वज़न, निर्माण विधि, वॉटरप्रूफिंग, हवा-रोधन या भार क्षमता से जुड़े सत्यापित तकनीकी विवरण अभी वेबसाइट पर सूचीबद्ध नहीं हैं। ऑर्डर से पहले वास्तविक टाइल और लगाने की विधि की पुष्टि अवश्य करें।',
      en: 'Note: Verified specifications for waterproofing, wind resistance, lifespan, insulation, or structural performance are not claimed online. Confirm exact tile profile, dimensions, and installation requirements before ordering.',
    },
    buyingInfo: {
      hi: [
        'कीमत अभी वेबसाइट पर निश्चित नहीं है — आज के भाव और उपलब्धता के लिए सीधे संपर्क करें।',
        'कृपया पूछताछ करते समय टाइल की अनुमानित संख्या (पीस में) और छत का स्थान बताएं।',
        'वास्तविक टाइल का आकार, रंग और निर्माण विधि (हाथ से बनी / मशीन से बनी) भट्ठे पर आकर देख सकते हैं।',
      ],
      en: [
        'Pricing is not confirmed online — please contact us directly for current rates and availability.',
        'Specify your required quantity in pieces and site location when enquiring.',
        'Confirm exact tile profile, dimensions, weight, and manufacturing method directly with us before ordering.',
      ],
    },
    image: '/images/red-clay-roofing-tiles.jpg',
    imageAlt: {
      hi: 'हनुमान भट्ठा कंपनी, काल्हपा, गोहाना में भट्ठे पर रखी लाल मिट्टी की छत वाली टाइलों (खपरैल) का ढेर',
      en: 'Stack of red clay roofing tiles (Khaprail / terracotta roof tiles) at Hanuman Bhatta Company, Kahlpa, Gohana',
    },
    imagePlaceholder: {
      title: {
        hi: 'लाल मिट्टी की छत वाली टाइलें (खपरैल)',
        en: 'Red Clay Roofing Tiles Photo',
      },
      spec: {
        hi: 'अनुशंसित: 900 × 675 px (असली टाइल की तस्वीर)',
        en: 'Recommended: 900 × 675 px (authentic roofing tile photo)',
      },
    },
    seo: {
      title: {
        hi: 'लाल मिट्टी की छत वाली टाइलें (खपरैल) गोहाना, हरियाणा | हनुमान भट्ठा कंपनी',
        en: 'Red Clay Roofing Tiles Haryana | Khaprail & Terracotta | Hanuman Bhatta Company',
      },
      description: {
        hi: 'गोहाना, हरियाणा में लाल मिट्टी की छत वाली टाइलें (खपरैल / टेराकोटा रूफ टाइल्स) की जानकारी और भाव के लिए हनुमान भट्ठा कंपनी से संपर्क करें।',
        en: 'Natural red clay roofing tiles (Khaprail / terracotta roof tiles) in Gohana, Haryana for suitable sloped roofs. Contact Hanuman Bhatta Company for price and details.',
      },
    },
    published: true,
    sortOrder: 8,
  },
];

/**
 * Return all published products sorted by `sortOrder`.
 */
export function getPublishedProducts() {
  return PRODUCTS.filter((product) => product.published).sort(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
  );
}

/**
 * Return published products filtered by catalogue section id (supporting grouped sections
 * such as `other` containing both `other` clay materials and `roofing` materials).
 */
export function getPublishedProductsByCategory(categoryId) {
  const catMeta = PRODUCT_CATEGORIES.find((c) => c.id === categoryId);
  const allowed = catMeta?.matchCategories || [categoryId];
  return getPublishedProducts().filter((product) => allowed.includes(product.category));
}

/**
 * Return only brick products with confirmed numeric prices (safe for automatic brick calculator).
 * Excludes roofing tiles so tile quantities are never mixed with brick quantities.
 */
export function getPricedProducts() {
  return getPublishedProducts().filter(
    (product) =>
      product.category !== 'roofing' &&
      !product.priceOnRequest &&
      typeof product.pricePerBrick === 'number' &&
      Number.isFinite(product.pricePerBrick) &&
      product.pricePerBrick > 0
  );
}

/**
 * Look up a published product by its URL slug.
 */
export function getProductBySlug(slug) {
  return getPublishedProducts().find((product) => product.slug === slug) || null;
}

/**
 * Look up a published product by its internal id.
 */
export function getProductById(id) {
  return getPublishedProducts().find((product) => product.id === id) || null;
}

/**
 * Return related published products (prioritizing same category, then others, up to limit).
 */
export function getRelatedProducts(currentIdOrSlug, limit = 3) {
  const current =
    getProductById(currentIdOrSlug) || getProductBySlug(currentIdOrSlug);
  const others = getPublishedProducts().filter(
    (product) => product.id !== currentIdOrSlug && product.slug !== currentIdOrSlug
  );
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((p) => p.category === current.category);
  const otherCategories = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...otherCategories].slice(0, limit);
}
