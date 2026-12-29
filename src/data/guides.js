/**
 * Original bilingual local buying guides & blog articles for Hanuman Bhatta Company.
 *
 * QUALITY & ACCURACY RULES:
 * - Genuinely useful information written in natural Hindi and English (zero keyword stuffing).
 * - Never invent compressive strength numbers (N/mm²), BIS certifications, lab results,
 *   guaranteed delivery distances, or fake universal house-brick counts.
 * - Manageable in Supabase (`blog_posts`) via `/admin/blog/` once migrations are run.
 */

export const GUIDES = [
  {
    slug: 'how-to-identify-good-quality-awwal-bricks',
    route: '/guides/how-to-identify-good-quality-awwal-bricks/',
    published: true,
    category: { hi: 'गुणवत्ता जाँच', en: 'Quality Check' },
    image: '/images/awwal-bricks.jpg',
    title: {
      hi: 'अच्छी अव्वल ईंट की पहचान कैसे करें?',
      en: 'How to Identify Good Quality Awwal Bricks',
    },
    seoTitle: {
      hi: 'अच्छी अव्वल ईंट की पहचान कैसे करें | हनुमान भट्ठा कंपनी, गोहाना',
      en: 'How to Identify Good Quality Awwal Bricks | Buyer Guide',
    },
    excerpt: {
      hi: 'भट्ठे या निर्माण स्थल पर अव्वल ईंट खरीदते समय रंग, किनारे, आकार और दरार जैसी व्यावहारिक बातें कैसे देखें।',
      en: 'Practical visual checks for shape, edges, firing colour, and visible defects before choosing Awwal bricks for masonry.',
    },
    sections: {
      hi: [
        {
          heading: '1. एकसार आकार और साफ़ किनारे देखें',
          body: 'अव्वल ईंट (नं. 1) बाजार छँटाई में सबसे साफ श्रेणी मानी जाती है। ढेर में कई ईंटें उठाकर देखें कि उनके कोने टूटे न हों और आकार तुलनात्मक रूप से एक जैसा हो। एकसार आकार से चिनाई सीधी रहती है और मसाला संतुलित लगता है।',
        },
        {
          heading: '2. रंग और पकाई का अंदाज़ा लगाएं',
          body: 'अच्छी तरह पकी लाल या लाल-भूरी ईंटों को देखें। बहुत हल्की पीली ईंट कम पकी (पीली) हो सकती है और बहुत गहरी या टेढ़ी-मेढ़ी ईंट अधिक पकी हो सकती है। पूरे ढेर में रंग की एकरूपता देखना उपयोगी रहता है।',
        },
        {
          heading: '3. दरार और टूटे टुकड़ों की जाँच',
          body: 'सतह पर गहरी दरारें या बड़े चिप्स न हों। यदि आप बड़ी मात्रा खरीद रहे हैं, तो लोडिंग से पहले भट्ठे पर आकर वास्तविक स्टॉक देख लेना सबसे बेहतर रहता है।',
        },
        {
          heading: 'महत्वपूर्ण तकनीकी ध्यान',
          body: 'पारंपरिक भट्ठा नाम (जैसे अव्वल, लाल पेटी, दोयम) स्थानीय बाजार छँटाई बताते हैं — ये आधिकारिक BIS स्ट्रेंथ क्लास (IS 1077:2025) नहीं हैं। महत्वपूर्ण ढांचागत काम के लिए उपयुक्त जाँच (जैसे IS 3495 पद्धति) और इंजीनियर की सलाह अवश्य लें।',
        },
      ],
      en: [
        {
          heading: '1. Check Shape Consistency and Clean Edges',
          body: 'When inspecting Awwal (No. 1) bricks, pick several pieces from different parts of the stack rather than only the top layer. Well-formed corners and comparatively uniform dimensions help masons keep courses straight and mortar joints consistent.',
        },
        {
          heading: '2. Look at Colour and Firing Condition',
          body: 'Properly fired Awwal bricks usually show a consistent red or reddish-brown colour. Pale yellow pieces generally indicate under-burnt material (Peela), while heavily darkened or distorted bricks reflect excessive firing.',
        },
        {
          heading: '3. Inspect for Cracks and Breakage',
          body: 'Check for deep cracks or crumbling edges before loading. For larger home or building orders, visiting the kiln stockyard to see the actual batch being loaded is the most practical safeguard.',
        },
        {
          heading: 'Technical Standards Reminder',
          body: 'Traditional trade names such as Awwal, Lal Peti, and Doyam describe market sorting, appearance, or firing condition—they are not official BIS compressive strength classes under IS 1077:2025. For structural requirements, confirm suitability through appropriate testing (such as IS 3495 methods) and engineering advice.',
        },
      ],
    },
  },
  {
    slug: 'awwal-vs-lal-peti-bricks',
    route: '/guides/awwal-vs-lal-peti-bricks/',
    published: true,
    category: { hi: 'तुलना गाइड', en: 'Comparison' },
    image: '/images/lal-peti-bricks.jpg',
    title: {
      hi: 'अव्वल बनाम लाल पेटी ईंट: कौन-सी चुनें?',
      en: 'Awwal vs Lal Peti Bricks: Which Should You Choose?',
    },
    seoTitle: {
      hi: 'अव्वल बनाम लाल पेटी ईंट में अंतर | हनुमान भट्ठा कंपनी',
      en: 'Awwal vs Lal Peti Bricks: Which Should You Choose? | Guide',
    },
    excerpt: {
      hi: 'निर्माण के अलग-अलग हिस्सों के लिए अव्वल ईंट (नं. 1) और लाल पेटी ईंट (नं. 1.5) की सरल व व्यावहारिक तुलना।',
      en: 'A practical comparison of Awwal (No. 1) and Lal Peti (No. 1.5) red clay bricks, reference pricing, and typical masonry uses.',
    },
    sections: {
      hi: [
        {
          heading: 'अव्वल ईंट (नं. 1) कब चुनें?',
          body: 'अव्वल ईंट की प्रारंभिक संदर्भ दर ₹9 प्रति ईंट (₹9,000 प्रति 1,000) है। साफ किनारे और एकसार आकार के कारण यह मुख्य ढांचागत दीवारों, नींव और बाहरी दीवारों जैसे कार्यों में अधिक चुनी जाती है (वास्तविक गुणवत्ता व इंजीनियर की सलाह के अधीन)।',
        },
        {
          heading: 'लाल पेटी ईंट (नं. 1.5) कब चुनें?',
          body: 'लाल पेटी ईंट की प्रारंभिक संदर्भ दर ₹8.50 प्रति ईंट (₹8,500 प्रति 1,000) है। इसमें अव्वल की तुलना में रंग या आकार में हल्का अंतर हो सकता है। यह प्लास्टर वाली चिनाई, अंदरूनी पार्टीशन और चारदीवारी जैसे कार्यों के लिए किफ़ायती विकल्प है।',
        },
        {
          heading: 'कीमत का अंतर कैसे सोचें?',
          body: 'सिर्फ प्रति ईंट दर के बजाय अपनी वास्तविक जरूरत देखें — नींव व मुख्य बाहरी दीवारों और अंदरूनी या बाउंड्री दीवारों की आवश्यकता अलग-अलग हो सकती है। कई ग्राहक अपने मिस्त्री या इंजीनियर से पूछकर सही मात्रा तय करते हैं।',
        },
      ],
      en: [
        {
          heading: 'When Buyers Choose Awwal Eent (No. 1)',
          body: 'With an initial reference rate of ₹9 per brick (₹9,000 per 1,000), Awwal Eent is sorted for cleaner edges and comparatively uniform shape. It is typically considered for main structural walls, foundations, and exterior masonry, subject to actual tested quality and engineering requirements.',
        },
        {
          heading: 'When Buyers Choose Lal Peti Eent (No. 1.5)',
          body: 'With an initial reference rate of ₹8.50 per brick (₹8,500 per 1,000), Lal Peti is an intermediate red clay brick that may show slightly more variation in shape or colour than Awwal. It is commonly considered for plastered masonry, partition walls, and boundary walls based on actual batch quality.',
        },
        {
          heading: 'Check Batch Quality Before Ordering',
          body: 'In Haryana, local kiln sorting definitions for Lal Peti and Doyam can vary between suppliers. Always inspect the actual batch and confirm today’s current rate with the kiln directly.',
        },
      ],
    },
  },
  {
    slug: 'how-many-bricks-required-for-house',
    route: '/guides/how-many-bricks-required-for-house/',
    published: true,
    category: { hi: 'अनुमान गाइड', en: 'Planning' },
    image: '/images/doyam-bricks.jpg',
    title: {
      hi: 'मकान बनाने में कितनी ईंटें लगती हैं? सही अनुमान कैसे लगाएं',
      en: 'How Many Bricks Are Required to Build a House?',
    },
    seoTitle: {
      hi: 'मकान बनाने में कितनी ईंटें लगती हैं | हनुमान भट्ठा कंपनी',
      en: 'How Many Bricks Are Required to Build a House? | Planning Guide',
    },
    excerpt: {
      hi: 'दीवार की मोटाई, नक्शे, दरवाज़े-खिड़की और बर्बादी के हिसाब से अपने मिस्त्री या इंजीनियर के साथ ईंट मात्रा का सही अनुमान कैसे करें।',
      en: 'Why brick counts vary widely by design and wall thickness, and the practical steps to estimate your house requirement accurately.',
    },
    sections: {
      hi: [
        {
          heading: 'हर मकान के लिए एक ही संख्या तय नहीं होती',
          body: 'कमरों की संख्या, दीवार की मोटाई (9 इंच या 4.5 इंच), छत की ऊँचाई, नींव की गहराई और चारदीवारी के कारण ईंट की कुल आवश्यकता बहुत बदल जाती है। इसलिए बिना नक्शे के कोई निश्चित संख्या मान लेना सही नहीं होता।',
        },
        {
          heading: 'सही अनुमान के 4 चरण',
          body: 'पहले अपने नक्शे से हर दीवार का क्षेत्रफल निकलवाएं। फिर दरवाज़े और खिड़कियों की जगह घटाएं। नींव, मुख्य दीवारों और अंदरूनी दीवारों की गणना अलग-अलग रखें। अंत में अपने मिस्त्री या इंजीनियर की सलाह से थोड़ी अतिरिक्त मात्रा (कटिंग/टूट-फूट के लिए) जोड़ें।',
        },
        {
          heading: 'कीमत कैलकुलेटर का उपयोग करें',
          body: 'जब आपके पास अनुमानित संख्या तैयार हो जाए, तो हमारी ईंट कीमत सूची पर जाकर अव्वल या लाल पेटी ईंट के केवल-ईंट खर्च का प्रारंभिक अनुमान तुरंत देख सकते हैं। ट्रॉली भाड़ा अलग से पुष्टि किया जाता है।',
        },
      ],
      en: [
        {
          heading: 'There Is No Single Fixed Number for Every House',
          body: 'Actual brick demand depends heavily on the floor plan, foundation depth, wall thickness (single-brick vs half-brick walls), ceiling height, window and door openings, and whether boundary walls are included.',
        },
        {
          heading: 'Practical Steps for an Accurate Estimate',
          body: 'Ask your mason or civil engineer to calculate wall volume or area from your drawings, subtract openings, separate foundation masonry from partition walls, and add a reasonable allowance for cutting and handling breakage.',
        },
        {
          heading: 'Planning Budget Separately from Transport',
          body: 'Once your engineer gives an approximate brick count, use our Brick Price Calculator to check the indicative base brick cost (bricks only). Confirm exact tractor-trolley transportation and unloading costs separately.',
        },
      ],
    },
  },
  {
    slug: 'things-to-check-before-buying-red-clay-bricks',
    route: '/guides/things-to-check-before-buying-red-clay-bricks/',
    published: true,
    category: { hi: 'खरीद सूची', en: 'Checklist' },
    image: '/images/peela-bricks.jpg',
    title: {
      hi: 'लाल मिट्टी की ईंट खरीदने से पहले क्या-क्या जाँचें?',
      en: 'Things to Check Before Buying Red Clay Bricks',
    },
    seoTitle: {
      hi: 'लाल मिट्टी ईंट खरीदने से पहले ज़रूरी जाँच | हनुमान भट्ठा कंपनी',
      en: 'Things to Check Before Buying Red Clay Bricks | Checklist',
    },
    excerpt: {
      hi: 'ताज़ा भाव, सही श्रेणी, स्टॉक की जाँच, ट्रॉली भाड़ा और उतराई — ईंट ऑर्डर से पहले 5 ज़रूरी सवाल।',
      en: 'Five essential checks to confirm before ordering red clay bricks: current rates, brick grade, batch inspection, transport, and unloading.',
    },
    sections: {
      hi: [
        {
          heading: '1. आज के पक्के भाव की पुष्टि करें',
          body: 'ईंट की दरें मौसम, कोयले की लागत और माँग के साथ बदलती रहती हैं। प्रति ईंट और प्रति 1,000 ईंट दोनों दरों की पुष्टि पहले ही कर लें।',
        },
        {
          heading: '2. सही श्रेणी और काम का मिलान करें',
          body: 'अव्वल, लाल पेटी, दोयम या विशेष सामग्री (पीली, चटका, मुंजड़/खंगर, रोड़ा) में से अपने कार्य के अनुसार उपयुक्त सामग्री चुनें और पहले मिस्त्री से सलाह लें।',
        },
        {
          heading: '3. ट्रॉली भाड़ा और उतराई अलग से पूछें',
          body: 'यह साफ कर लें कि बताई गई कीमत केवल ईंट की है या उसमें ट्रांसपोर्ट और उतराई भी शामिल है।',
        },
        {
          heading: '4. भट्ठे पर आकर स्टॉक देखें',
          body: 'संभव हो तो काल्हपा, गोहाना स्थित भट्ठे पर आकर लोड होने वाली ईंटों को अपनी आँखों से देख लें।',
        },
      ],
      en: [
        {
          heading: '1. Confirm Today’s Rate',
          body: 'Brick prices can change with seasonal demand and fuel costs. Always confirm both the per-brick and per-1,000-brick rate before placing an order.',
        },
        {
          heading: '2. Match Grade to the Job',
          body: 'Make sure the selected variety—Awwal, Lal Peti, Doyam, or special kiln-sorted material—matches your intended masonry or filling application.',
        },
        {
          heading: '3. Separate Brick Cost from Transport & Unloading',
          body: 'Clarify whether the quoted figure is kiln-gate price only, how much tractor-trolley transport costs to your site, and who handles unloading.',
        },
        {
          heading: '4. Inspect the Stock When Possible',
          body: 'A quick visit to inspect actual stacked lots prevents confusion around local grade names and visual appearance.',
        },
      ],
    },
  },
  {
    slug: 'traditional-bhatta-brick-manufacturing-process',
    route: '/guides/traditional-bhatta-brick-manufacturing-process/',
    published: true,
    category: { hi: 'निर्माण प्रक्रिया', en: 'Process' },
    image: '/images/process-kiln-firing.jpg',
    title: {
      hi: 'पारंपरिक भट्ठे पर लाल ईंट कैसे बनती है?',
      en: 'How Brick Manufacturing Works at a Traditional Bhatta',
    },
    seoTitle: {
      hi: 'भट्ठे पर लाल ईंट निर्माण प्रक्रिया | हनुमान भट्ठा कंपनी, गोहाना',
      en: 'How Brick Manufacturing Works at a Traditional Bhatta',
    },
    excerpt: {
      hi: 'मिट्टी के चयन और मीठे पानी के मिश्रण से लेकर प्राकृतिक सुखाई, हाई-GCV कोयले से पकाई और ट्रैक्टर-ट्रॉली आपूर्ति तक की पूरी झलक।',
      en: 'A straightforward walkthrough of the 8 genuine stages inside a brick kiln, from clay preparation and drying to coal firing and dispatch.',
    },
    sections: {
      hi: [
        {
          heading: 'मिट्टी चयन से कच्ची ईंट तक',
          body: 'सबसे पहले अच्छी मिट्टी चुनी जाती है और मीठे पानी के साथ मिलाकर गारा तैयार किया जाता है। इसके बाद मशीनों और हाथ की मजदूरी से गीली कच्ची ईंटों को एकसार आकार दिया जाता है।',
        },
        {
          heading: 'प्राकृतिक धूप और हवा में सुखाई',
          body: 'कच्ची ईंटों को खुले मैदान में हवा और धूप में सूखने के लिए पंक्तियों में बिछाया जाता है। अच्छी तरह सूखने के बाद ही इन्हें भट्ठे में भरा जाता है।',
        },
        {
          heading: 'भट्ठे में भराई और हाई-GCV कोयले से पकाई',
          body: 'सूखी ईंटों को तरीके से भट्ठे के अंदर सजाकर अच्छे उच्च-ऊर्जा (high-GCV) कोयले से पकाया जाता है। पकने के बाद ईंटों को स्टॉकयार्ड में अलग-अलग श्रेणी में छाँटा जाता है और ट्रैक्टर-ट्रॉली से आपूर्ति की जाती है।',
        },
      ],
      en: [
        {
          heading: 'From Clay Selection to Moulded Raw Bricks',
          body: 'Good-quality clay soil is selected and mixed with sweet water to prepare uniform mud. Wet raw bricks are then formed through machines and hand labour.',
        },
        {
          heading: 'Natural Air and Sunlight Drying',
          body: 'Raw bricks are laid out in rows in the open yard to dry naturally under sunlight and airflow before entering the kiln.',
        },
        {
          heading: 'Kiln Loading, Coal Firing, and Dispatch',
          body: 'Dried bricks are carefully arranged inside the kiln and fired using good-quality, high-GCV coal. Finished bricks are sorted into the stockyard and supplied directly to customers by tractor trolley.',
        },
      ],
    },
  },
  {
    slug: 'buying-bricks-directly-from-kiln-in-gohana',
    route: '/guides/buying-bricks-directly-from-kiln-in-gohana/',
    published: true,
    category: { hi: 'स्थानीय गाइड', en: 'Local Guide' },
    image: '/images/hanuman-bhatta-kiln-hero.webp',
    title: {
      hi: 'गोहाना में सीधे ईंट भट्ठे से ईंट खरीदने के फायदे और प्रक्रिया',
      en: 'Buying Bricks Directly from a Brick Kiln in Gohana',
    },
    seoTitle: {
      hi: 'गोहाना में सीधे ईंट भट्ठे से ईंट कैसे खरीदें | हनुमान भट्ठा कंपनी',
      en: 'Buying Bricks Directly from a Brick Kiln in Gohana',
    },
    excerpt: {
      hi: 'काल्हपा, गोहाना स्थित हनुमान भट्ठा कंपनी से सीधे संपर्क करके स्टॉक देखने, भाव तय करने और ट्रॉली लोडिंग की सीधी जानकारी।',
      en: 'How homeowners and contractors can enquire directly with a brick kiln in Gohana to inspect stock, verify rates, and arrange trolley dispatch.',
    },
    sections: {
      hi: [
        {
          heading: 'सीधी बातचीत और पारदर्शिता',
          body: 'जब आप सीधे काल्हपा-भंडेरी रोड स्थित हमारे भट्ठे से संपर्क करते हैं, तो आपको आज के वास्तविक भाव, उपलब्ध श्रेणी और ट्रॉली भाड़े की जानकारी सीधे मिलती है — बिना किसी बिचौलिए के।',
        },
        {
          heading: 'खुद आकर ईंट देखें',
          body: 'बड़ी मात्रा की जरूरत हो या घर का निर्माण, आप आने से पहले कॉल करके भट्ठे पर तैयार स्टॉक, जैसे अव्वल ईंट, लाल पेटी ईंट, दोयम या लाल मिट्टी की छत वाली टाइलें देख सकते हैं।',
        },
        {
          heading: 'पूछताछ से ऑर्डर तक',
          body: 'सबसे पहले कॉल, व्हाट्सऐप या वेबसाइट के पूछताछ फ़ॉर्म से अपनी जरूरत भेजें। हमारी टीम आपसे बात करके अंतिम भाव और डिलीवरी की पुष्टि करती है — आपसी सहमति के बाद ही ऑर्डर पक्का माना जाता है।',
        },
      ],
      en: [
        {
          heading: 'Direct Communication with the Kiln',
          body: 'Dealing directly with our kiln at Kahlpa-Bhanderi Road in Gohana gives homeowners and contractors straightforward answers on current rates, available varieties, and tractor-trolley dispatch.',
        },
        {
          heading: 'Inspect Stock Before Ordering',
          body: 'Visitors can view available lots of Awwal Eent, Lal Peti Eent, Doyam Eent, special kiln-sorted materials, Brick Roda, and Red Clay Roofing Tiles in person by calling ahead.',
        },
        {
          heading: 'Clear Enquiry-First Process',
          body: 'Every enquiry submitted by phone, WhatsApp, or our website form is followed up directly to confirm the current price, quantity, and transport cost before any order is finalized.',
        },
      ],
    },
  },
  {
    slug: 'arranging-brick-delivery-to-nearby-villages',
    route: '/guides/arranging-brick-delivery-to-nearby-villages/',
    published: true,
    category: { hi: 'डिलीवरी गाइड', en: 'Delivery' },
    image: '/images/tractor-trolley-delivery.jpg',
    title: {
      hi: 'आसपास के गाँवों में ईंट डिलीवरी तय करते समय किन बातों का ध्यान रखें?',
      en: 'What to Consider When Arranging Brick Delivery to Nearby Villages',
    },
    seoTitle: {
      hi: 'आसपास के गाँवों में ईंट डिलीवरी गाइड | हनुमान भट्ठा कंपनी, गोहाना',
      en: 'Arranging Brick Delivery to Nearby Villages | Transport Guide',
    },
    excerpt: {
      hi: 'सड़क की चौड़ाई, गाँव की दूरी, ऑर्डर मात्रा और उतराई की जगह — ट्रैक्टर-ट्रॉली से ईंट मँगवाने से पहले जरूरी तैयारी।',
      en: 'Practical tips on road access, unloading space, distance-based freight, and order sizing when requesting tractor-trolley brick delivery.',
    },
    sections: {
      hi: [
        {
          heading: 'गाँव का नाम और सही रास्ता बताएं',
          body: 'हमारा भट्ठा काल्हपा, गोहाना में है। आसपास के रोहतक, सोनीपत, पानीपत, जींद, सफीदों और जुलाना क्षेत्रों से पूछताछ आने पर हम जिला सीमा के बजाय वास्तविक सड़क दूरी और रास्ते की पहुँच देखते हैं।',
        },
        {
          heading: 'ट्रैक्टर-ट्रॉली पहुँच और उतराई की जगह',
          body: 'गली की चौड़ाई, बिजली के तारों की ऊँचाई और निर्माण स्थल के पास ईंट उतारने की खुली जगह पहले से देख लेने से डिलीवरी के दिन समय बचता है।',
        },
        {
          heading: 'मात्रा के अनुसार भाड़े की पुष्टि',
          body: 'आवश्यक ईंटों या टाइलों की संख्या बताने से सही ट्रॉली संख्या और लागू परिवहन खर्च का अनुमान देना आसान हो जाता है। हमेशा ऑर्डर पक्का करने से पहले कुल राशि समझ लें।',
        },
      ],
      en: [
        {
          heading: 'Share Your Village Name and Road Access',
          body: 'Because our kiln serves from Kahlpa, Gohana, delivery enquiries from neighbouring areas of Rohtak, Sonipat, Panipat, Jind, Safidon, and Julana are assessed on actual road distance and site accessibility rather than district borders.',
        },
        {
          heading: 'Check Trolley Clearance and Unloading Space',
          body: 'Before dispatch day, check lane width, overhead cables, and level space near the construction site where the tractor trolley can park and unload safely.',
        },
        {
          heading: 'Confirm Quantity and Freight Upfront',
          body: 'Sharing your approximate brick or tile count allows us to confirm whether delivery is feasible and quote the separate tractor-trolley transportation cost clearly.',
        },
      ],
    },
  },
];

export function getPublishedGuides() {
  return GUIDES.filter((g) => g.published);
}

export function getGuideBySlug(slug) {
  return getPublishedGuides().find((g) => g.slug === slug) || null;
}
