import { brands, copy, type Lang } from './site';
export function catalog(lang: Lang) {
  const { t, cats } = copy(lang);
  const dims = (l: string, w: string, h: string, m: string) => ({
    [t('Uzunluk', 'Length')]: l + ' mm',
    [t('Genişlik', 'Width')]: w + ' mm',
    [t('Yükseklik', 'Height')]: h + ' mm',
    [t('Ağırlık', 'Weight')]: m + ' kg',
  });
  const life = {
    [t('Batarya ömrü', 'Battery life')]: t('6000 çevrim', '6000 cycles'),
  };
  const wave = {
    ...life,
    [t('Dalga tipi', 'Waveform')]: t('Saf sinüs', 'Pure sine'),
  };
  const energy = t('Enerji', 'Energy'),
    power = t('Çıkış gücü', 'Output power'),
    pv = t('Maks. PV gücü', 'Max. PV power'),
    volts = t('Nominal voltaj', 'Nominal voltage'),
    ac = t('AC çıkış gücü', 'AC output power');
  const pack = (e: string, p: string, v = '1000 W MPPT') => ({
    [energy]: e + ' kWh',
    [t('Çıkış voltajı', 'Output voltage')]: '220 VAC',
    [power]: p,
    [pv]: v,
    ...wave,
  });
  const battery = (v: string, e: string, w: string, m: string) => ({
    [volts]: v + ' VDC',
    [t('Kapasite', 'Capacity')]: '105 / 206 Ah',
    [energy]: e + ' kWh',
    ...life,
    ...dims('400', w, '244', m),
    Bluetooth: t('Mevcut', 'Included'),
  });
  const station = (pro: boolean) => ({
    [t('DC çıkış gücü', 'DC output power')]: pro ? '90–270 kW' : '45–180 kW',
    [t('DC çıkış gerilimi', 'DC output voltage')]: '150–1000 VDC',
    [t('AC giriş', 'AC input')]:
      (pro ? '400 VAC' : '400 VAC ±10%') +
      t(', 3 faz, ', ', 3-phase, ') +
      (pro ? '50/60 Hz' : '50 Hz'),
    [t('Konnektör', 'Connector')]: pro ? 'CCS1 / CCS2' : 'CCS2',
    [t('Çıkış sayısı', 'Outputs')]: pro
      ? '2 DC'
      : t('1 DC (güç paylaşımı destekli)', '1 DC (power sharing)'),
    [t('Haberleşme', 'Connectivity')]: pro
      ? '3G / 4G / LTE'
      : 'Ethernet / CAN / 4G',
    [t('Protokol', 'Protocol')]: 'OCPP 1.6',
    [t('Dokunmatik ekran', 'Touchscreen')]: pro ? '15″' : '7″',
    ...(pro
      ? { [t('Ödeme desteği', 'Payment support')]: 'RFID / QR / NFC' }
      : {}),
    [t('Koruma sınıfı', 'Protection rating')]: 'IP54',
    [t('Çalışma sıcaklığı', 'Operating temperature')]: '−30 °C / +50 °C',
    [t('Boyutlar', 'Dimensions')]: pro
      ? '580 × 970 × 1950 mm'
      : '690 × 400 × 1950 mm',
    [t('Ağırlık', 'Weight')]: pro
      ? '≈ 450 kg'
      : t('Konfigürasyona bağlı', 'Depends on configuration'),
  });
  const runtime = (large = false) =>
    t(
      'Katalogdaki yaklaşık çalışma süreleri 500 W matkap, 1000 W kırıcı ve 100 W LED aydınlatma için sırasıyla ' +
        (large
          ? '10,8 saat, 5,4 saat ve 54 saattir.'
          : '5,4 saat, 2,7 saat ve 27 saattir.') +
        ' Ekranda doluluk, güç, gerilim, akım ve sıcaklık izlenebilir. MPPT girişi güneş enerjisiyle şarjı destekler.',
      'Estimated runtimes for a 500 W drill, 1000 W breaker and 100 W LED light are ' +
        (large ? '10.8, 5.4 and 54' : '5.4, 2.7 and 27') +
        ' hours respectively. The display tracks charge, power, voltage, current and temperature. The MPPT input supports solar charging.',
    );
  function item(
    slug: string,
    name: string,
    images: number[],
    desc: string,
    specs: Record<string, string>,
    page: number,
    detail = '',
    website = '',
  ) {
    const category = cats[website ? 2 : page ? 0 : 1];
    return {
      website,
      slug,
      name,
      images,
      desc,
      specs,
      page,
      detail,
      category,
      path: category.path + slug + '/',
    };
  }
  return [
    item(
      'guc-paketi-27',
      t('2.7 kWh Depolanabilir Güç Paketi', '2.7 kWh Power Pack'),
      [0],
      t(
        'Elektrikli el aletleri ve aydınlatma için 2000 W sürekli güç sağlayan taşınabilir enerji ünitesi.',
        'Portable unit supplying 2000 W of continuous power for tools and lighting.',
      ),
      { ...pack('2.7', '2000 W'), ...dims('500', '335', '285', '35') },
      3,
      runtime(),
    ),
    item(
      'canta-tip-27',
      t(
        '2.7 kWh Çanta Tip Depolanabilir Güç Paketi',
        '2.7 kWh Case-Type Power Pack',
      ),
      [2, 21],
      t(
        'Dayanıklı çanta gövdesiyle saha ekiplerine taşınabilir enerji sağlar.',
        'A durable carrying case delivers portable power for field teams.',
      ),
      { ...pack('2.7', '2000 W'), ...dims('548', '391', '335', '35') },
      4,
      runtime(),
    ),
    item(
      'guc-paketi-54',
      t('5.4 kWh Depolanabilir Güç Paketi', '5.4 kWh Power Pack'),
      [3],
      t(
        'Uzun saha operasyonları ve ağır hizmet uygulamaları için tekerlekli güç paketi.',
        'Wheeled power pack for extended field operations and heavy-duty applications.',
      ),
      { ...pack('5.4', '3000 W'), ...dims('777', '458', '1340', '60') },
      5,
      runtime(true),
    ),
    item(
      'lfp-27',
      t('2.7 kWh LFP Batarya', '2.7 kWh LFP Battery'),
      [1],
      t(
        'Güneş enerjisi, mobil güç ve yedekleme sistemleri için kompakt LiFePO₄ batarya.',
        'Compact LiFePO₄ battery for solar, mobile and backup power systems.',
      ),
      battery('12 / 24', '2.7', '320', '25'),
      6,
    ),
    item(
      'lfp-54',
      t('5.4 kWh LFP Batarya', '5.4 kWh LFP Battery'),
      [4],
      t(
        'Orta ölçekli yükler, ticari tesisler ve yenilenebilir enerji sistemleri için LiFePO₄ batarya.',
        'LiFePO₄ battery for medium loads, commercial facilities and renewable energy systems.',
      ),
      battery('24 / 48', '5.4', '391', '45'),
      7,
    ),
    item(
      'guc-kabini',
      t('Güç Kabini', 'Power Cabinet'),
      [10],
      t(
        'Endüstriyel tesisler ve mikro şebekeler için tek metal kabinde ölçeklenebilir depolama.',
        'Scalable storage in a single metal cabinet for industrial sites and microgrids.',
      ),
      {
        ...pack('5.4–21.6', '3–20 kW', '1–30 kW MPPT'),
        ...dims('480 / 960', '460 / 900', '1660 / 2250', '70–270'),
      },
      8,
      t(
        'Güneş enerjisiyle entegre olarak şebeke destekli veya bağımsız çalışabilir.',
        'Supports grid-connected or stand-alone operation with solar integration.',
      ),
    ),
    item(
      'guc-katmani',
      t(
        'Güç Katmanı - Modüler Enerji Depolama Ünitesi',
        'Power Stack - Modular Energy Storage Unit',
      ),
      [11],
      t(
        'Tesis ve mikro şebeke ihtiyaçları arttıkça kapasitesi genişletilebilen modüler depolama ünitesi.',
        'Modular energy storage that expands with the needs of facilities and microgrids.',
      ),
      {
        [volts]: '51.2 V',
        [t('Artırılabilir kapasite', 'Expandable capacity')]:
          '105 / 210 / 315 / 420 Ah',
        [energy]: '5.4–172 kWh',
        ...life,
        ...dims('400 / 860', '391 / 800', '365 / 2180', '66 / 950'),
      },
      9,
    ),
    item(
      'pick-up',
      t('Pick Up Güç Paketi', 'Pick Up Power Pack'),
      [17],
      t(
        'Saha operasyonları ve afet müdahaleleri için araç üstü mobil enerji depolama sistemi.',
        'Vehicle-mounted mobile storage for field operations and disaster response.',
      ),
      {
        [energy]: '60–100 kWh',
        [power + t(' (3 faz)', ' (three-phase)')]: '3 × 10 kW (380 VAC)',
        [power + t(' (tek faz)', ' (single-phase)')]: '5 × 5 kW (220 VAC)',
        [pv]: '30 kW',
        ...wave,
      },
      10,
      t(
        'Kilitlenebilir arka kapaklara sahip modüler sistem, ağır ekipmanları ve standart cihazları aynı anda besleyebilir.',
        'The modular system has lockable rear doors and can power heavy equipment and standard devices simultaneously.',
      ),
    ),
    item(
      'gridpack',
      'AFT GRIDPACK',
      [5],
      t(
        'Şebeke ölçeğinde enerji dengeleme ve yedekleme için konteyner tipi batarya sistemi.',
        'Containerised battery system for grid balancing and backup power.',
      ),
      {
        [energy]: '500 kWh – 5 MWh',
        [t('Voltaj aralığı', 'Voltage range')]: '600–1500 VDC',
        [ac]: '250 kW – 2.5 MW',
        ...wave,
        [t('Çalışma ortamı', 'Operating range')]: '−30 °C / +55 °C',
        [t('Soğutma', 'Cooling')]: t('Sıvı soğutma', 'Liquid cooling'),
      },
      11,
      t(
        'Entegre yangın söndürme ve duman algılama sistemleri bulunur.',
        'Includes integrated fire suppression and smoke detection.',
      ),
    ),
    item(
      'solar-port',
      'SOLAR PORT',
      [18],
      t(
        'Güneş enerjisi üretimini elektrikli araç şarjıyla birleştiren modüler otopark sistemi.',
        'Modular car park system combining solar generation with electric vehicle charging.',
      ),
      {
        [t('Araç sayısı', 'Vehicles')]: '2–8',
        [t('Panel sayısı', 'Panels')]: '8–48',
        [t('Toplam kurulu güç', 'Installed capacity')]: '4.8–38.8 kWp',
        MPPT: '180–950 VDC',
        [ac]: '6–24 kW',
        [t('Şarj altyapısı', 'Charging')]: '22 kW AC',
        [t('Opsiyonel donanım', 'Option')]: t(
          'DC hızlı şarj üniteleri',
          'DC fast chargers',
        ),
      },
      12,
      t(
        'Şebekeden bağımsız veya hibrit sistemlerde mesken ve ticari yükleri besleyebilir.',
        'Can supply residential and commercial loads in off-grid or hybrid systems.',
      ),
    ),
    ...[false, true].map((pro) =>
      item(
        pro ? 'pro-v2' : 'sarj-istasyonu',
        'AFT ' +
          (pro ? 'PRO V2 ' : '') +
          t('Şarj İstasyonu', 'Charging Station'),
        [pro ? 6 : 7],
        pro
          ? t(
              'İki DC çıkışıyla birden fazla aracı aynı anda şarj edebilen ikinci nesil istasyon.',
              'Second-generation station with two DC outputs for simultaneous charging.',
            )
          : t(
              'Ticari ve endüstriyel tesislere yönelik modüler DC hızlı şarj istasyonu.',
              'Modular DC fast charger for commercial and industrial facilities.',
            ),
        station(pro),
        pro ? 14 : 13,
        t(
          'OCPP 1.6 üzerinden uzaktan izleme ve yönetimi destekler.',
          'Supports remote monitoring and management over OCPP 1.6.',
        ),
      ),
    ),
    item(
      'karbon-zeka',
      'Karbon Zeka',
      [],
      t(
        'Kurumsal karbon ayak izini hesaplamak, faaliyet verilerini toplamak ve emisyon raporları hazırlamak için web tabanlı yazılım.',
        'Web software for collecting activity data, calculating corporate carbon footprints and reporting emissions.',
      ),
      {},
      0,
      '',
      brands[1].url,
    ),
    item(
      'tesvikcin',
      'Teşvikçin',
      [],
      t(
        'İşletmelerin kendilerine uygun hibe ve teşvikleri bulmasına ve başvurularını takip etmesine yardımcı olan platform.',
        'A platform for businesses to identify relevant grants and incentives and track applications.',
      ),
      {},
      0,
      '',
      brands[2].url,
    ),
    item(
      'mavi-hasat',
      'Mavi Hasat',
      [],
      t(
        'Balık çiftliklerinde kafes ve lot kayıtlarını, yem kullanımını ve stok hareketlerini takip etmeye yönelik yazılım.',
        'Software for tracking cages, lots, feed use and stock movements on fish farms.',
      ),
      {},
      0,
      '',
      brands[5].url,
    ),
    item(
      'exopulse',
      'EXOPULSE',
      [9, 8],
      t(
        'EXOPULSE dış iskelet sistemini iki farklı açıdan inceleyin.',
        'View the EXOPULSE exoskeleton from two angles.',
      ),
      {},
      0,
    ),
    item(
      'irgat',
      'Irgat',
      [14, 13, 12, 15],
      t(
        'Irgat donanımını ve kullanıcı üzerindeki yerleşimini inceleyin.',
        'Explore the Irgat equipment and its placement on the wearer.',
      ),
      {},
      0,
    ),
  ];
}
export type Product = ReturnType<typeof catalog>[number];
