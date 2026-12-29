/**
 * Scalable Regional Location Pages data for Hanuman Bhatta Company.
 *
 * CONTENT QUALITY & HONESTY GATE:
 * - Only locations with genuine, verified, independently useful information
 *   have `published: true` (currently ONLY `gohana`, our actual manufacturing kiln).
 * - Surrounding enquiry markets (`rohtak`, `sonipat`, `panipat`, `jind`, `safidon`,
 *   `julana`) are stored as unpublished drafts (`published: false`) until verified
 *   nearby village lists, actual delivery/project photos, and transport rules are supplied.
 * - Never invent distances, delivery guarantees, branch addresses, or testimonials.
 */

export const LOCATION_PAGES = [
  {
    slug: 'gohana',
    route: '/areas-we-serve/gohana/',
    published: true,
    contentReviewed: true,
    isKilnLocation: true,
    name: {
      hi: 'गोहाना',
      en: 'Gohana',
    },
    regionType: {
      hi: 'मुख्य भट्ठा एवं निर्माण स्थल',
      en: 'Main Kiln & Manufacturing Base',
    },
    seo: {
      title: {
        hi: 'गोहाना में लाल ईंट एवं ईंट भट्ठा | काल्हपा | हनुमान भट्ठा कंपनी',
        en: 'Bricks in Gohana | Red Brick Manufacturer & Bhatta | Hanuman Bhatta Company',
      },
      description: {
        hi: 'हनुमान भट्ठा कंपनी काल्हपा-भंडेरी रोड, गाँव काल्हपा, गोहाना में अव्वल, लाल पेटी और पारंपरिक लाल मिट्टी ईंटों का निर्माण करती है। सीधे भट्ठे से भाव पूछें।',
        en: 'Hanuman Bhatta Company manufactures Awwal, Lal Peti, and red clay bricks at Kahlpa-Bhanderi Road, Village Kahlpa, Gohana, Haryana – 131301. Direct kiln enquiry.',
      },
    },
    heading: {
      hi: 'गोहाना में लाल ईंट निर्माता एवं ईंट भट्ठा',
      en: 'Red Bricks & Brick Kiln in Gohana, Haryana',
    },
    subtitle: {
      hi: 'काल्हपा-भंडेरी रोड, गाँव काल्हपा, गोहाना स्थित हमारे अपने भट्ठे से सीधी ईंट आपूर्ति।',
      en: 'Direct supply from our manufacturing kiln at Kahlpa-Bhanderi Road, Village Kahlpa, Gohana.',
    },
    overview: {
      hi: [
        'हनुमान भट्ठा कंपनी का मुख्य निर्माण भट्ठा गाँव काल्हपा (काल्हपा-भंडेरी रोड, गोहाना, हरियाणा – 131301) में स्थित है। हम घर मालिकों, ठेकेदारों, मिस्त्रियों और निर्माण कार्य कराने वाले ग्राहकों को सीधे भट्ठे से लाल मिट्टी की ईंटें उपलब्ध कराते हैं।',
        'आप ऑर्डर तय करने से पहले भट्ठे पर आकर तैयार ईंटों की श्रेणी, रंग-रूप और गुणवत्ता खुद देख सकते हैं। यहाँ कोई बिचौलिया या नकली शाखा कार्यालय नहीं है — सभी पूछताछ सीधे हमारे गोहाना स्थित भट्ठे पर संभाली जाती हैं।',
      ],
      en: [
        'Hanuman Bhatta Company operates its primary brick kiln on Kahlpa-Bhanderi Road, Village Kahlpa, Gohana, Haryana – 131301. Homeowners, contractors, masons, and builders can enquire directly with the kiln for red clay bricks without intermediaries.',
        'Because our manufacturing yard is right here in Gohana, customers are welcome to visit the kiln to inspect sorted brick lots before placing an order. Every product enquiry and tractor-trolley dispatch is handled directly from this site.',
      ],
    },
    deliveryNote: {
      hi: 'गोहाना और आसपास के गाँवों में तैयार ईंटें ट्रैक्टर-ट्रॉली द्वारा भेजी जाती हैं। डिलीवरी भाड़ा आपके सटीक स्थान, रास्ते की पहुँच और ऑर्डर की मात्रा के अनुसार तय किया जाता है।',
      en: 'Finished bricks are delivered in Gohana and surrounding villages using tractor trolleys. Exact delivery feasibility and transportation charges depend on your site location, road access, and required quantity.',
    },
    verifiedVillages: {
      hi: ['काल्हपा (भट्ठा स्थल)'],
      en: ['Kahlpa (kiln location)'],
    },
    villagesDisclaimer: {
      hi: 'अतिरिक्त सत्यापित गाँवों के नाम पुष्टि होने पर एडमिन डैशबोर्ड से जोड़े जाएंगे। अपने गाँव में डिलीवरी के लिए कृपया कॉल या व्हाट्सऐप करें।',
      en: 'Additional verified village names can be added in the admin panel once confirmed. Call or WhatsApp us to confirm delivery to your specific village.',
    },
    transportTips: {
      hi: [
        'ऑर्डर मात्रा और निर्माण स्थल (गाँव/कॉलोनी) की सही जानकारी पहले साझा करें।',
        'ट्रैक्टर-ट्रॉली के निर्माण स्थल तक पहुँचने और उतराई की जगह की पुष्टि कर लें।',
        'आज के पक्के भाव और भाड़े की अलग-अलग पुष्टि करके ही ऑर्डर तय करें।',
      ],
      en: [
        'Share your village or colony name along with your approximate quantity when enquiring.',
        'Confirm tractor-trolley access and unloading space at the construction site.',
        'Confirm brick rate and separate tractor-trolley transportation charges before finalizing.',
      ],
    },
    photos: [
      {
        src: '/images/hanuman-bhatta-kiln-hero.webp',
        alt: {
          hi: 'काल्हपा, गोहाना में हनुमान भट्ठा कंपनी का ईंट भट्ठा और चिमनी',
          en: 'Hanuman Bhatta Company brick kiln and chimney in Kahlpa, Gohana',
        },
        width: 1734,
        height: 1734,
      },
      {
        src: '/images/tractor-trolley-delivery.jpg',
        alt: {
          hi: 'गोहाना में सीधी ईंट आपूर्ति के लिए हनुमान भट्ठा कंपनी की ट्रैक्टर-ट्रॉली',
          en: 'Hanuman Bhatta Company tractor trolley in Gohana for direct brick delivery',
        },
        width: 867,
        height: 1156,
      },
    ],
    faqs: {
      hi: [
        {
          question: 'गोहाना में हनुमान भट्ठा कंपनी कहाँ स्थित है?',
          answer: 'हमारा भट्ठा काल्हपा-भंडेरी रोड, गाँव काल्हपा, गोहाना, हरियाणा – 131301 में स्थित है।',
        },
        {
          question: 'क्या ऑर्डर से पहले गोहाना भट्ठे पर आकर ईंट देखी जा सकती हैं?',
          answer: 'जी हाँ, आप भट्ठे पर आकर अव्वल, लाल पेटी और अन्य उपलब्ध सामग्री को देख सकते हैं। आने से पहले समय की पुष्टि कर लें।',
        },
        {
          question: 'गोहाना में अव्वल और लाल पेटी ईंट की शुरुआती दर क्या है?',
          answer: 'प्रारंभिक संदर्भ दर अव्वल ईंट ₹9 प्रति ईंट (₹9,000 प्रति 1,000) और लाल पेटी ईंट ₹8.50 प्रति ईंट (₹8,500 प्रति 1,000) है। आज का पक्का भाव जानने के लिए कॉल या व्हाट्सऐप करें।',
        },
      ],
      en: [
        {
          question: 'Where is Hanuman Bhatta Company located in Gohana?',
          answer: 'Our kiln is at Kahlpa-Bhanderi Road, Village Kahlpa, Gohana, Haryana – 131301, India.',
        },
        {
          question: 'Can I visit the kiln in Gohana before buying bricks?',
          answer: 'Yes. You can inspect available brick lots at our Kahlpa kiln. Please call ahead to confirm timing.',
        },
        {
          question: 'What are the initial brick rates at the Gohana kiln?',
          answer: 'Initial reference rates are ₹9 per brick (₹9,000 per 1,000) for Awwal Eent and ₹8.50 per brick (₹8,500 per 1,000) for Lal Peti Eent. Call or WhatsApp to confirm today’s rate.',
        },
      ],
    },
    contentQualityNote: 'Published — verified primary manufacturing kiln location with authentic on-site photos.',
  },
  // ==================== DRAFT / UNPUBLISHED SURROUNDING MARKETS ====================
  // Kept unpublished (`published: false`) until verified nearby villages, local delivery
  // rules, and authentic project photos are added and reviewed in /admin/locations/.
  {
    slug: 'rohtak',
    route: '/areas-we-serve/rohtak/',
    published: false,
    contentReviewed: false,
    isKilnLocation: false,
    name: { hi: 'रोहतक', en: 'Rohtak' },
    regionType: { hi: 'आसपास का पूछताछ क्षेत्र (कोई शाखा नहीं)', en: 'Surrounding Enquiry Area (no branch office)' },
    seo: {
      title: {
        hi: 'रोहतक के पास लाल ईंट आपूर्ति | हनुमान भट्ठा कंपनी, गोहाना',
        en: 'Bricks Supplier Near Rohtak | Hanuman Bhatta Company, Gohana',
      },
      description: {
        hi: 'रोहतक जिले के आसपास के गाँवों से लाल मिट्टी ईंटों की पूछताछ — काल्हपा, गोहाना स्थित हनुमान भट्ठा कंपनी से सीधी डिलीवरी की पुष्टि करें।',
        en: 'Enquire about red clay brick supply from our Kahlpa, Gohana kiln to neighbouring areas of Rohtak district. Delivery depends on location and quantity.',
      },
    },
    deliveryNote: {
      hi: 'रोहतक के आसपास डिलीवरी की पुष्टि वास्तविक सड़क दूरी और मात्रा के आधार पर की जाती है।',
      en: 'Delivery requests near Rohtak are evaluated based on road distance, site access, and order quantity.',
    },
    contentQualityNote: 'Draft — add verified nearby villages, delivery photo, and confirm minimum quantity before publishing.',
  },
  {
    slug: 'sonipat',
    route: '/areas-we-serve/sonipat/',
    published: false,
    contentReviewed: false,
    isKilnLocation: false,
    name: { hi: 'सोनीपत', en: 'Sonipat' },
    regionType: { hi: 'आसपास का पूछताछ क्षेत्र (कोई शाखा नहीं)', en: 'Surrounding Enquiry Area (no branch office)' },
    seo: {
      title: {
        hi: 'सोनीपत के पास लाल ईंट आपूर्ति | हनुमान भट्ठा कंपनी, गोहाना',
        en: 'Bricks Supplier Near Sonipat | Hanuman Bhatta Company, Gohana',
      },
      description: {
        hi: 'सोनीपत जिले के आसपास के गाँवों में ईंट आपूर्ति हेतु काल्हपा, गोहाना स्थित हनुमान भट्ठा कंपनी से संपर्क करें।',
        en: 'Enquire about red clay bricks from Hanuman Bhatta Company, Kahlpa, Gohana for neighbouring areas of Sonipat district.',
      },
    },
    deliveryNote: {
      hi: 'सोनीपत के आसपास डिलीवरी की पुष्टि वास्तविक सड़क दूरी और मात्रा के आधार पर की जाती है।',
      en: 'Delivery requests near Sonipat are evaluated based on road distance, site access, and order quantity.',
    },
    contentQualityNote: 'Draft — add verified nearby villages, delivery photo, and confirm transport notes before publishing.',
  },
  {
    slug: 'panipat',
    route: '/areas-we-serve/panipat/',
    published: false,
    contentReviewed: false,
    isKilnLocation: false,
    name: { hi: 'पानीपत', en: 'Panipat' },
    regionType: { hi: 'आसपास का पूछताछ क्षेत्र (कोई शाखा नहीं)', en: 'Surrounding Enquiry Area (no branch office)' },
    seo: {
      title: {
        hi: 'पानीपत के पास लाल ईंट आपूर्ति | हनुमान भट्ठा कंपनी, गोहाना',
        en: 'Bricks Supplier Near Panipat | Hanuman Bhatta Company, Gohana',
      },
      description: {
        hi: 'पानीपत जिले के आसपास के क्षेत्रों में लाल ईंट आपूर्ति हेतु काल्हपा, गोहाना स्थित हनुमान भट्ठा कंपनी से भाव पूछें।',
        en: 'Enquire about red clay brick supply from our Kahlpa, Gohana kiln to neighbouring areas of Panipat district.',
      },
    },
    deliveryNote: {
      hi: 'पानीपत के आसपास डिलीवरी की पुष्टि वास्तविक सड़क दूरी और मात्रा के आधार पर की जाती है।',
      en: 'Delivery requests near Panipat are evaluated based on road distance, site access, and order quantity.',
    },
    contentQualityNote: 'Draft — add verified nearby villages and confirm transport feasibility before publishing.',
  },
  {
    slug: 'jind',
    route: '/areas-we-serve/jind/',
    published: false,
    contentReviewed: false,
    isKilnLocation: false,
    name: { hi: 'जींद', en: 'Jind' },
    regionType: { hi: 'आसपास का पूछताछ क्षेत्र (कोई शाखा नहीं)', en: 'Surrounding Enquiry Area (no branch office)' },
    seo: {
      title: {
        hi: 'जींद के पास लाल ईंट आपूर्ति | हनुमान भट्ठा कंपनी, गोहाना',
        en: 'Bricks Supplier Near Jind | Hanuman Bhatta Company, Gohana',
      },
      description: {
        hi: 'जींद जिले के आसपास के गाँवों में लाल ईंट आपूर्ति हेतु काल्हपा, गोहाना स्थित हनुमान भट्ठा कंपनी से संपर्क करें।',
        en: 'Enquire about red clay brick supply from our Kahlpa, Gohana kiln to neighbouring areas of Jind district.',
      },
    },
    deliveryNote: {
      hi: 'जींद के आसपास डिलीवरी की पुष्टि वास्तविक सड़क दूरी और मात्रा के आधार पर की जाती है।',
      en: 'Delivery requests near Jind are evaluated based on road distance, site access, and order quantity.',
    },
    contentQualityNote: 'Draft — add verified nearby villages and confirm transport feasibility before publishing.',
  },
  {
    slug: 'safidon',
    route: '/areas-we-serve/safidon/',
    published: false,
    contentReviewed: false,
    isKilnLocation: false,
    name: { hi: 'सफीदों', en: 'Safidon' },
    regionType: { hi: 'आसपास का पूछताछ क्षेत्र (कोई शाखा नहीं)', en: 'Surrounding Enquiry Area (no branch office)' },
    seo: {
      title: {
        hi: 'सफीदों के पास लाल ईंट भट्ठा | हनुमान भट्ठा कंपनी, गोहाना',
        en: 'Bricks Supplier Near Safidon | Hanuman Bhatta Company, Gohana',
      },
      description: {
        hi: 'सफीदों के आसपास के क्षेत्रों में लाल ईंट आपूर्ति हेतु काल्हपा, गोहाना स्थित हनुमान भट्ठा कंपनी से संपर्क करें।',
        en: 'Enquire about red clay bricks from Hanuman Bhatta Company, Kahlpa, Gohana for nearby areas around Safidon.',
      },
    },
    deliveryNote: {
      hi: 'सफीदों के आसपास डिलीवरी की पुष्टि वास्तविक सड़क दूरी और मात्रा के आधार पर की जाती है।',
      en: 'Delivery requests near Safidon are evaluated based on road distance, site access, and order quantity.',
    },
    contentQualityNote: 'Draft — add verified nearby villages and delivery examples before publishing.',
  },
  {
    slug: 'julana',
    route: '/areas-we-serve/julana/',
    published: false,
    contentReviewed: false,
    isKilnLocation: false,
    name: { hi: 'जुलाना', en: 'Julana' },
    regionType: { hi: 'आसपास का पूछताछ क्षेत्र (कोई शाखा नहीं)', en: 'Surrounding Enquiry Area (no branch office)' },
    seo: {
      title: {
        hi: 'जुलाना के पास लाल ईंट भट्ठा | हनुमान भट्ठा कंपनी, गोहाना',
        en: 'Bricks Supplier Near Julana | Hanuman Bhatta Company, Gohana',
      },
      description: {
        hi: 'जुलाना के आसपास के गाँवों में लाल ईंट आपूर्ति हेतु काल्हपा, गोहाना स्थित हनुमान भट्ठा कंपनी से संपर्क करें।',
        en: 'Enquire about red clay bricks from Hanuman Bhatta Company, Kahlpa, Gohana for nearby areas around Julana.',
      },
    },
    deliveryNote: {
      hi: 'जुलाना के आसपास डिलीवरी की पुष्टि वास्तविक सड़क दूरी और मात्रा के आधार पर की जाती है।',
      en: 'Delivery requests near Julana are evaluated based on road distance, site access, and order quantity.',
    },
    contentQualityNote: 'Draft — add verified nearby villages and delivery examples before publishing.',
  },
];

export function getPublishedLocations() {
  return LOCATION_PAGES.filter((loc) => loc.published && loc.contentReviewed);
}

export function getLocationBySlug(slug) {
  return LOCATION_PAGES.find((loc) => loc.slug === slug) || null;
}
