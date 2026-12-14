import { tr, type Lang } from './site';
export function softwareModules(lang: Lang) {
  const t = tr(lang);
  return [
    {
      slug: 'erp-cozumleri',
      image: 'erp',
      name: t('Kurumsal ERP', 'Enterprise ERP'),
      desc: t(
        'Üretim emri açtığınızda hangi malzemelerin stokta olduğunu, neleri satın almanız gerektiğini ve maliyetleri aynı ekranda görün.',
        'When a production order opens, check available stock, purchasing needs and costs in one system.',
      ),
      detail: t(
        'Üretim, depo, satın alma ve finans ekiplerinin kullandığı modülleri işletmenizin iş akışına göre düzenliyoruz. Böylece ekipler, bir üretim emrini ilgili stok hareketleri ve faturalarla birlikte inceleyebilir.',
        'We configure modules around the workflows of your production, warehouse, purchasing and finance teams. Teams can review stock movements and invoices alongside the production order.',
      ),
      focus: t('Üretim emrinden faturaya', 'From production order to invoice'),
      prompt: t(
        'Hangi süreçleri tek sistemde toplamak istediğinizi ve bugün kullandığınız programları belirtin.',
        'Tell us which workflows you want to bring together and what tools you use today.',
      ),
      alt: t(
        'Üretim kayıtlarını ve işlem durumlarını gösteren ERP arayüzü',
        'ERP interface showing production records and their status',
      ),
    },
    {
      slug: 'kalite-kontrol',
      image: 'qc',
      name: t('Görüntü Tabanlı Kalite Kontrol', 'Vision-Based Quality Control'),
      desc: t(
        'Giriş kontrolünden son muayeneye kadar görsel denetimleri izleyin. İnceleme bekleyen aşamaları ve tamamlanan kontrolleri aynı ekranda görün.',
        'Track visual checks from incoming goods to final inspection. See completed checks and steps awaiting review together.',
      ),
      detail: t(
        'Her kontrol noktasında hangi görüntünün inceleneceğini ve sonucun nasıl raporlanacağını ekibinizle belirliyoruz. Otomatik muayene sonuçlarını ilgili üretim aşamasına bağlayarak kalite ekibinin denetim kayıtlarını takip etmesini sağlıyoruz.',
        'We work with your team to define what to inspect at each checkpoint and how to report the result. Automated inspection results are linked to the relevant production stage so the quality team can follow the inspection record.',
      ),
      focus: t(
        'Üretim hattında görsel denetim',
        'Visual inspection on the line',
      ),
      prompt: t(
        'İncelenecek ürünü, üretim aşamasını ve kontrol etmek istediğiniz özellikleri paylaşın.',
        'Describe the product, the production stage and the features you want to inspect.',
      ),
      alt: t(
        'Muayene durumlarını ve kontrol sonuçlarını gösteren kalite paneli',
        'Quality dashboard showing inspection status and results',
      ),
    },
    {
      slug: 'aft-os-enerji-izleme',
      image: 'os',
      name: t('AFT OS · Enerji İzleme', 'AFT OS · Energy Monitoring'),
      desc: t(
        'Sahada ne kadar enerji üretiliyor, ne kadarı tüketiliyor? AFT OS ile bu değerleri bataryanın şarj durumuyla birlikte anlık izleyin.',
        'See how much energy a site is generating and using, alongside the current battery charge level.',
      ),
      detail: t(
        'Üretim ve tüketim verilerini ayrı ekranlar arasında geçiş yapmadan karşılaştırın. AFT OS, enerji akışını ve bataryanın doluluk düzeyini aynı panelde gösterir. Böylece saha ekibi tüketimdeki değişimi değerlendirirken depolanan enerjiyi de görebilir.',
        'AFT OS displays generation, consumption and battery charge on one dashboard. When demand changes, field teams can compare current use with generation and check the remaining charge.',
      ),
      focus: t('Sahadaki enerji dengesi', 'Energy balance on site'),
      prompt: t(
        'İzlemek istediğiniz üretim kaynaklarını, tüketim noktalarını ve batarya sistemlerini belirtin.',
        'List the energy sources, loads and battery systems you would like to monitor.',
      ),
      alt: t(
        'AFT OS panelinde enerji grafikleri ve batarya doluluk göstergesi',
        'AFT OS dashboard with energy charts and a battery charge indicator',
      ),
    },
    {
      slug: 'entegrasyon',
      image: 'int',
      name: t(
        'Sistem Entegrasyonu ve Danışmanlık',
        'Systems Integration and Consulting',
      ),
      desc: t(
        'Sahadaki SCADA sistemiyle ofisteki ERP yazılımı arasında hangi verilerin aktarılacağını belirleyin. Mevcut altyapınıza uygun bağlantıları birlikte planlayalım.',
        'Identify the data your SCADA and ERP systems need to exchange. We plan the connections around the infrastructure you already use.',
      ),
      detail: t(
        'Önce saha ekiplerinin hangi verileri ürettiğini ve işletme tarafında bu bilgilere kimin ihtiyaç duyduğunu inceliyoruz. Ardından ERP, SCADA ve diğer uygulamalar arasındaki veri akışını bu ihtiyaçlara göre tasarlıyoruz.',
        'We review what data originates in the field and who needs it in the business. We then design the data flow between your ERP, SCADA and other applications around those needs.',
      ),
      focus: t(
        'Saha ve ofis arasında veri akışı',
        'Data flow between field and office',
      ),
      prompt: t(
        'Bağlamak istediğiniz sistemleri ve aralarında aktarılacak verilere bir örnek yazın.',
        'Name the systems to connect and give an example of the data they need to exchange.',
      ),
      alt: t(
        'Kurumsal sistemler arasındaki veri bağlantılarını gösteren şema',
        'Diagram of data connections between business systems',
      ),
    },
  ];
}
export type SoftwareModule = ReturnType<typeof softwareModules>[number];
