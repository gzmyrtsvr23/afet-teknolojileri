export type Lang = 'tr' | 'en';
export const tr = (lang: Lang) => (a: string, b: string) =>
  lang === 'tr' ? a : b;
export const origin = new URL(import.meta.env.SITE).origin;
export const base = import.meta.env.BASE_URL;
export const address = 'Çaydaçıra, Prof. Dr. Nuri Orhan Bulvarı No: 5, Elazığ';
export const email = 'info@afetteknolojileri.com';
export const map =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(address);
export const pdf = base + 'AFT-Power-2026.pdf';
export const brands = [
  {
    name: 'Müşavir Panel',
    url: 'https://musavirpanel.com',
    logo: 'musavir-panel.svg',
    width: 277,
    height: 193,
  },
  {
    name: 'Karbon Zeka',
    url: 'https://karbonzeka.com',
    logo: 'karbon-zeka.webp',
    width: 150,
    height: 150,
  },
  {
    name: 'Teşvikçin',
    url: 'https://tesvikcin.com',
    logo: 'tesvikcin.webp',
    width: 144,
    height: 176,
    lightMark: true,
  },
  {
    name: 'Dijital Konut',
    url: 'https://dijitalkonut.com',
    logo: 'dijital-konut.webp',
    width: 240,
    height: 153,
  },
  {
    name: 'EXOPULSE',
    url: 'https://exopulse.stnm.com.tr/',
    logo: 'exopulse-mark.webp',
    width: 180,
    height: 180,
    lightMark: true,
  },
  {
    name: 'Mavi Hasat',
    url: 'https://mavihasat.com',
    logo: 'mavi-hasat.svg',
    width: 32,
    height: 32,
  },
  {
    name: 'Voltekno',
    url: 'https://www.voltekno.com/',
    logo: 'voltekno.webp',
    width: 600,
    height: 191,
    wordmark: true,
  },
];
export function copy(lang: Lang) {
  const t = tr(lang),
    root = base + (lang === 'en' ? 'en/' : '');
  const cats = [
    {
      path: 'kategoriler/aft-power/',
      name: 'AFT Power',
      sub: t('Enerji ve Güç Sistemleri', 'Energy and Power Systems'),
      image: 17,
      desc: t(
        'Taşınabilir güç paketlerinden şebeke ölçeğinde enerji depolamaya ve araç şarj istasyonlarına kadar AFT Power ürünlerini inceleyin.',
        'Explore AFT Power products, from portable power packs to grid-scale storage and vehicle charging stations.',
      ),
    },
    {
      path: 'kategoriler/giyilebilir-teknolojiler/',
      name: t('Giyilebilir Teknolojiler', 'Wearable Technologies'),
      sub: t('Dış İskelet Sistemleri', 'Exoskeleton Systems'),
      image: 9,
      desc: t(
        'Saha operasyonlarına yönelik dış iskelet sistemlerini ve giyilebilir donanımları inceleyin.',
        'Explore exoskeleton systems and wearable equipment for field operations.',
      ),
    },
    {
      path: 'software/',
      name: t('AFT Yazılım', 'AFT Software'),
      sub: t('Kurumsal Yazılım Çözümleri', 'Enterprise Software'),
      image: null,
      desc: t(
        'Üretim planından kalite denetimine, sahadaki enerji takibinden ERP entegrasyonuna kadar işletmenizin çalışma biçimine uygun yazılımlar geliştiriyoruz.',
        'We build software around the way your teams plan production, inspect quality, monitor energy in the field and connect existing systems.',
      ),
    },
  ];
  return {
    t,
    root,
    cats,
    home: t('Ana Sayfa', 'Home'),
    company: t('Kurumsal', 'Company'),
    about: t('Hakkımızda', 'About us'),
    categories: t('Kategoriler', 'Categories'),
    brands: t('Markalarımız', 'Our brands'),
    contact: t('İletişim', 'Contact'),
    quote: t('Teklif Talep Et', 'Request a quote'),
    catalog: t('PDF Katalog', 'PDF catalogue'),
    intro: t(
      'Afet Teknolojileri, enerji depolama, mobil güç, giyilebilir teknolojiler ve kurumsal yazılım alanlarında çözümler sunan Elazığ merkezli bir teknoloji şirketidir.',
      'Based in Elazığ, Türkiye, Afet Teknolojileri develops energy storage, mobile power, wearable technology and enterprise software solutions.',
    ),
    more: t(
      'Şebekeye erişimin sınırlı olduğu sahalar için taşınabilir güç üniteleri ve araç üstü enerji depolama sistemleri geliştiriyoruz. Tesislerde ise batarya sistemlerini güneş enerjisi ve elektrikli araç şarj altyapısıyla bir araya getiriyoruz.',
      'We develop portable power units and vehicle-mounted energy storage for sites with limited grid access. At facilities, we bring together battery storage, solar generation and electric vehicle charging.',
    ),
    operations: t(
      'EXOPULSE ve Irgat ile saha ekiplerine yönelik giyilebilir donanımlar üzerinde çalışıyoruz. AFT Yazılım ekibimiz, üretim planlama ve kalite kontrol süreçlerini dijitalleştiriyor, AFT OS ile enerji üretimini ve tüketimini izlemeyi sağlıyor.',
      'Our wearable technology work includes EXOPULSE and Irgat for field teams. AFT Software helps manufacturers digitise production planning and quality control, while AFT OS tracks energy generation and use.',
    ),
    hero: t(
      'Enerji ve güç sistemlerinden giyilebilir teknolojilere, dijital çözümlerden saha operasyonlarına uzanan mühendislik çözümleri.',
      'Engineering solutions spanning energy and power systems, wearable technology, digital services and field operations.',
    ),
    production: [
      t(
        'Üretim hattındaki batarya modülleri',
        'Battery modules on the production line',
      ),
      t(
        'Güç paketi ve üretim ekipmanları',
        'Power pack and production equipment',
      ),
      t('Üretim hattından detay', 'Production line detail'),
      t('Çanta tip güç paketi', 'Case-type power pack'),
    ],
  };
}
export type Copy = ReturnType<typeof copy>;
export const paths = [
  '',
  'kurumsal/',
  'markalar/',
  'iletisim/',
  ...copy('tr').cats.map((c) => c.path),
];
