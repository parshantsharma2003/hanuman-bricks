-- =============================================================================
-- Seed 001: Initial verified products for Hanuman Bhatta Company
-- Safe to re-run (uses ON CONFLICT (slug) DO NOTHING).
-- Image URLs intentionally remain NULL until authentic photographs are uploaded.
-- =============================================================================

insert into public.products (
  slug,
  name_hi,
  name_en,
  description_hi,
  description_en,
  grade,
  price_per_brick,
  price_per_1000,
  applications_hi,
  applications_en,
  image_url,
  is_published,
  sort_order
)
values
  (
    'awwal-bricks',
    'अव्वल ईंट',
    'Awwal Brick',
    'अव्वल ईंट (ग्रेड 1) पक्के निर्माण की मुख्य ढांचागत दीवारों, नींव और बाहरी दीवारों के लिए उपयुक्त होती है। इसकी बनावट कठोर व एकसार होती है और किनारे साफ़ बने होते हैं।',
    'Awwal Brick (Grade 1) is a premium-quality red/white clay brick with a hard, uniform structure and finished edges. It is suited for main structural walls, foundations, and exterior walls.',
    '1',
    9.00,
    9000.00,
    array['मुख्य ढांचागत दीवारें', 'नींव (फाउंडेशन)', 'बाहरी दीवारें'],
    array['Main structural walls', 'Foundations', 'Exterior walls'],
    null,
    true,
    1
  ),
  (
    'lal-peti-bricks',
    'लाल पेटी ईंट',
    'Lal Peti Brick',
    'लाल पेटी ईंट (ग्रेड 1.5) एक किफ़ायती लाल मिट्टी ईंट विकल्प है, जो पार्टीशन दीवारों, चारदीवारी और अन्य उपयुक्त गैर-भार सहने वाले निर्माण कार्यों के लिए उपयोग की जाती है।',
    'Lal Peti Brick (Grade 1.5) is an economical red clay brick alternative suited for partition walls, boundary walls, and other appropriate non-load-bearing applications.',
    '1.5',
    8.50,
    8500.00,
    array['पार्टीशन दीवारें', 'चारदीवारी (बाउंड्री वॉल)', 'अन्य उपयुक्त गैर-भार सहने वाले कार्य'],
    array['Partitions', 'Boundary walls', 'Other appropriate non-load-bearing applications'],
    null,
    true,
    2
  )
on conflict (slug) do nothing;
