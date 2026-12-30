import type { Language, ServiceCategory } from '../utils/whatsapp';

export interface ServiceArticle {
  id: string;
  slug: string;
  category: Exclude<ServiceCategory, 'all'>;
  image?: string;
  illustrationVariant?: 'swedish';
  readTime: { id: string; en: string };
  kicker: { id: string; en: string };
  title: { id: string; en: string };
  subtitle: { id: string; en: string };
  summary: { id: string; en: string };
  longDescription: { id: string[]; en: string[] };
  pullQuote: { id: string; en: string };
  highlights: { id: string[]; en: string[] };
  therapistNote: { id: string; en: string };
}

export interface CoverageZone {
  region: { id: string; en: string };
  districts: string;
  arrivalNote: { id: string; en: string };
}

export interface EditorialFaq {
  question: { id: string; en: string };
  answer: { id: string; en: string };
}

const BASE_URL =
  typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL
    ? import.meta.env.BASE_URL
    : '/';

function assetUrl(assetPath: string): string {
  const normalizedBase = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;
  return `${normalizedBase}${assetPath.startsWith('/') ? assetPath : `/${assetPath}`}`;
}

export const HERO_IMAGE = assetUrl('/src/assets/images/hero_jakarta_massage_1798667027777.jpg');

export const SERVICE_ARTICLES: ServiceArticle[] = [
  {
    id: 'body-massage',
    slug: 'body-massage',
    category: 'therapeutic',
    image: assetUrl('/src/assets/images/service_body_massage_1798667029020.jpg'),
    readTime: { id: 'Laporan 4 Menit', en: '4 Min Read' },
    kicker: {
      id: 'Edisi Relaksasi · Layanan Panggilan 24 Jam',
      en: 'Restorative Dispatch · 24-Hour Outcall',
    },
    title: {
      id: 'Body Massage',
      en: 'Full-Body Nusantara & Executive Massage',
    },
    subtitle: {
      id: 'Pemulihan menyeluruh dari kepala hingga kaki untuk mengatasi jet lag, kelelahan bisnis, dan ketegangan otot di Jakarta.',
      en: 'Head-to-toe restorative bodywork designed for long-haul jet lag, executive fatigue, and muscular tension across Jakarta.',
    },
    summary: {
      id: 'Ritual pijat seluruh tubuh dengan teknik usapan panjang berirama, penekanan meridian Nusantara, dan minyak botani hangat yang langsung meredakan kelelahan setelah penerbangan panjang atau rapat maraton.',
      en: 'A calibrated full-body massage combining flowing rhythmic strokes, Indonesian meridian acupressure, and warmed botanical oils delivered directly to your hotel suite or private residence.',
    },
    longDescription: {
      id: [
        'Di tengah dinamika Jakarta yang tidak pernah tidur, tubuh sering kali menyimpan kelelahan tanpa disadari—mulai dari bahu yang kaku akibat perjalanan udara antarbenua hingga punggung bawah yang tegang setelah seharian berpindah dari satu kawasan bisnis ke kawasan lainnya. Layanan Body Massage dari Jakarta Love Massage dirancang sebagai solusi pemulihan privat berstandar perhotelan internasional yang datang langsung ke kamar hotel, apartemen servis, maupun kediaman pribadi Anda kapan saja selama 24 jam.',
        'Setiap sesi diawali dengan konsultasi singkat mengenai tingkat tekanan yang diinginkan—lembut, sedang, atau mantap—serta area tubuh yang membutuhkan perhatian ekstra. Terapis profesional kami memadukan teknik effleurage yang mengalir panjang dengan penekanan telapak tangan secara perlahan di sepanjang tulang belakang, otot trapezius, pinggang, hingga betis dan telapak kaki.',
        'Minyak aromatik alami bersuhu hangat diaplikasikan menggunakan kain linen bersih untuk menjaga privasi dan kenyamanan penuh. Tidak hanya melancarkan sirkulasi darah perifer dan mengurangi penumpukan asam laktat, ritme pernapasan yang tenang selama sesi membantu menurunkan hormon stres kortisol sehingga kualitas tidur malam Anda meningkat secara signifikan.',
        'Layanan ini tersedia untuk tamu pria dan wanita—baik wisatawan mancanegara, ekspatriat, maupun warga Jakarta—dengan pilihan terapis pria atau wanita berpengalaman yang siap berangkat kapan pun dibutuhkan, tanpa perlu menembus kemacetan ibu kota.',
      ],
      en: [
        'Across a city that operates well past midnight, physical fatigue accumulates quietly—from neck stiffness following a fifteen-hour flight into Soekarno-Hatta to lower-back compression after back-to-back meetings in SCBD and Mega Kuningan. Jakarta Love Massage brings a five-star private Body Massage ritual directly to your hotel suite, serviced residence, or private apartment anywhere in the capital, 24 hours a day.',
        'Each appointment begins with a brief bilingual consultation to calibrate pressure preference—gentle, medium, or firm—and pinpoint areas holding tension. Our certified therapists blend slow, sweeping Nusantara palm strokes with targeted thumb pressure along the paraspinal muscles, shoulders, calves, and plantar arches.',
        'Warm, hypoallergenic botanical oils are applied with discreet linen draping to preserve complete comfort and privacy at every stage of the session. Beyond easing muscular knots and encouraging lymphatic circulation, the steady cadence calms the nervous system and prepares international travelers for deep, uninterrupted restorative sleep.',
        'Available around the clock for both men and women with your choice of vetted male or female therapists, every booking is coordinated discreetly via WhatsApp—eliminating Jakarta traffic while upholding strict hospitality etiquette.',
      ],
    },
    pullQuote: {
      id: '“Ketepatan irama pijatan mengubah ruang hotel menjadi tempat pemulihan yang tenang, bahkan di pukul dua dini hari.”',
      en: '“Measured rhythm turns an ordinary hotel room into a quiet sanctuary, even at two in the morning.”',
    },
    highlights: {
      id: [
        'Khusus panggilan 24 jam ke hotel, apartemen & rumah di Jakarta',
        'Tersedia pilihan terapis pria dan wanita berpengalaman',
        'Penyesuaian tekanan fleksibel (lembut hingga mantap)',
        'Minyak botani hangat higienis & bebas bau menyengat',
      ],
      en: [
        '24-hour outcall dispatch to hotels, apartments & residences',
        'Male and female professional therapists available upon request',
        'Custom pressure calibration from soothing to firm',
        'Warm botanical oils with discreet five-star linen etiquette',
      ],
    },
    therapistNote: {
      id: 'Konsultasi jadwal & penjemputan terapis langsung melalui WhatsApp resmi.',
      en: 'Schedule and therapist preference arranged directly via official WhatsApp concierge.',
    },
  },
  {
    id: 'massage-lulur',
    slug: 'massage-lulur',
    category: 'heritage',
    image: assetUrl('/src/assets/images/service_lulur_scrub_1798667029001.jpg'),
    readTime: { id: 'Laporan 5 Menit', en: '5 Min Read' },
    kicker: {
      id: 'Warisan Nusantara · Eksfoliasi & Nutrisi Kulit',
      en: 'Heritage Craft · Botanical Exfoliation',
    },
    title: {
      id: 'Massage Lulur',
      en: 'Traditional Javanese Massage & Lulur Scrub',
    },
    subtitle: {
      id: 'Perpaduan pijat relaksasi mendalam dan lulur rempah tradisional Jawa untuk kulit cerah, halus, dan wangi alami.',
      en: 'Restorative body massage paired with a centuries-old Javanese turmeric, sandalwood, and jasmine exfoliation ritual.',
    },
    summary: {
      id: 'Terinspirasi dari tradisi perawatan keraton Jawa, rangkaian Massage Lulur memadukan pijat otot relaksasi dengan eksfoliasi lembut berbahan kunyit, beras tumbuk, cendana, dan melati untuk merevitalisasi kulit tropis.',
      en: 'Inspired by royal Javanese court rituals, this two-part treatment pairs full-body massage with fine botanical exfoliation using turmeric, rice flour, sandalwood, and jasmine for luminous, refreshed skin.',
    },
    longDescription: {
      id: [
        'Berakar dari tradisi perawatan tubuh bangsawan keraton Jawa selama berabad-abad, Massage Lulur adalah perayaan warisan botani Indonesia yang dikemas dengan standar kebersihan modern untuk layanan panggilan privat. Ritual ini sangat digemari tamu mancanegara yang ingin merasakan keaslian spa Nusantara tanpa meninggalkan kenyamanan kamar hotel atau kediaman pribadi.',
        'Sesi dimulai dengan pijat relaksasi seluruh tubuh menggunakan minyak aromatik ringan untuk melenturkan otot serta membuka pori-pori secara alami. Setelah ketegangan mereda, terapis kami mengaplikasikan racikan lulur tradisional bertekstur halus—menggabungkan kunyit pilihan, tepung beras, kayu cendana, dan sari bunga melati—secara merata dari bahu hingga kaki.',
        'Gerakan eksfoliasi dilakukan secara terukur tanpa mengiritasi kulit sensitif, membantu mengangkat sel kulit mati akibat paparan polusi kota dan udara kabin pesawat yang kering. Ketika lulur setengah mengering, gosokan lembut menghasilkan efek pembersihan mendalam sekaligus menutrisi lapisan epidermis agar terasa kenyal, cerah alami, dan harum menenangkan.',
        'Sebagai penutup, tamu dapat langsung membilas tubuh di kamar mandi suite pribadi Anda diikuti pengaplikasian pelembap botani ringan. Seluruh perlengkapan alas plastik higienis dan handuk bersih dibawa oleh tim kami sehingga ruangan tetap rapi dan bersih.',
      ],
      en: [
        'Rooted in centuries-old Javanese royal court traditions, Massage Lulur celebrates Indonesia’s botanical heritage within a pristine, modern outcall protocol. For international visitors seeking an authentic cultural wellness experience without navigating Jakarta traffic, our therapists bring the complete ritual straight to your private suite.',
        'The treatment opens with a unhurried full-body massage using light aromatic oil to loosen tight fascia and gently warm the skin. Once circulation is awakened, our therapist applies a finely milled traditional lulur paste—crafted from golden turmeric, rice powder, aromatic sandalwood, and jasmine essence.',
        'Measured, circular exfoliation strokes lift dull surface cells caused by urban humidity and dry long-haul cabin air without abrading sensitive skin. As the herbal paste sets, delicate buffing reveals noticeably smoother, brighter texture infused with a subtle, earthy floral scent.',
        'After a private warm rinse in your bathroom, a soothing botanical finish locks in hydration. Our therapists bring protective disposable sheets and fresh equipment to ensure your hotel room or residence remains spotless.',
      ],
    },
    pullQuote: {
      id: '“Eksfoliasi kunyit, cendana, dan melati menghadirkan ketenangan keraton Jawa langsung ke ruang privat Anda.”',
      en: '“Turmeric, sandalwood, and jasmine bring Javanese court heritage straight into a contemporary hotel suite.”',
    },
    highlights: {
      id: [
        'Pijat relaksasi lengkap + eksfoliasi lulur rempah tradisional',
        'Mengangkat sel kulit mati & melembapkan kulit kering pasca-penerbangan',
        'Perlengkapan alas higienis disediakan agar kamar tetap bersih',
        'Tersedia 24 jam khusus layanan panggilan di seluruh Jakarta',
      ],
      en: [
        'Full-body relaxation massage followed by herbal exfoliation',
        'Ideal for rehydrating skin after international flights',
        'Protective studio-grade mats keep your suite spotless',
        'Available 24/7 for hotel and residential outcalls',
      ],
    },
    therapistNote: {
      id: 'Informasi komposisi bahan & reservasi cepat dilayani 24 jam via WhatsApp.',
      en: 'Botanical preferences and 24-hour scheduling confirmed via WhatsApp.',
    },
  },
  {
    id: 'massage-totok-wajah',
    slug: 'massage-totok-wajah',
    category: 'heritage',
    image: assetUrl('/src/assets/images/service_totok_wajah_1798667029918.jpg'),
    readTime: { id: 'Laporan 4 Menit', en: '4 Min Read' },
    kicker: {
      id: 'Akupresur Wajah · Fokus Titik Saraf & Aura',
      en: 'Facial Acupressure · Cranial Relief',
    },
    title: {
      id: 'Massage Totok Wajah',
      en: 'Totok Wajah Facial Acupressure',
    },
    subtitle: {
      id: 'Terapi penekanan titik meridian wajah, pelipis, dan kulit kepala untuk meredakan migrain, mata lelah, dan ketegangan rahang.',
      en: 'Precision meridian acupressure across the brow, temples, jaw, and scalp to relieve screen fatigue, sinus pressure, and jet lag.',
    },
    summary: {
      id: 'Teknik akupresur khas Indonesia yang menstimulasi puluhan titik energi di area wajah, pelipis, rahang, dan bahu atas guna melancarkan mikrosirkulasi, mengurangi sembab, dan menyegarkan ekspresi wajah.',
      en: 'An Indonesian facial acupressure discipline targeting key cranial and facial meridians to ease sinus congestion, soften jaw tension, reduce puffiness, and restore a rested appearance.',
    },
    longDescription: {
      id: [
        'Menatap layar laptop selama berjam-jam, kurang tidur akibat perbedaan zona waktu, serta tekanan rapat eksekutif sering kali menumpuk menjadi ketegangan di sekitar alis, pelipis, hingga sendi rahang. Massage Totok Wajah menawarkan pendekatan non-invasif yang memadukan seni akupresur tradisional Indonesia dengan teknik drainase limfatik wajah modern.',
        'Dengan ujung jari yang terlatih dan tekanan ritmis yang presisi, terapis menelusuri titik-titik meridian utama di dahi, tulang pipi, pangkal hidung, area bawah telinga, serta garis rahang. Setiap penekanan lembut ditahan selama beberapa detik mengikuti hembusan napas Anda untuk melepaskan sumbatan energi dan meredakan sakit kepala tegang.',
        'Rangkaian perawatan ini juga mencakup pijatan relaksasi pada kulit kepala, leher bagian belakang, serta bahu atas—karena ketegangan wajah hampir selalu berkaitan erat dengan otot leher yang kaku. Menggunakan serum atau minyak wajah botani yang ringan dan aman bagi kulit, aliran oksigen ke jaringan kulit meningkat sehingga wajah tampak lebih segar dan rileks.',
        'Sangat direkomendasikan sebagai perawatan mandiri sebelum acara penting di Jakarta maupun sebagai pelengkap sesi Body Massage bagi pria dan wanita selama 24 jam penuh.',
      ],
      en: [
        'Extended screen exposure, time-zone shifts, and high-pressure schedules frequently manifest as tightness across the brow, temples, and jaw. Totok Wajah offers a calm, non-invasive remedy combining classical Indonesian facial acupressure with gentle lymphatic drainage.',
        'Using trained fingertip precision, our therapist traces key meridian points across the forehead, cheekbones, sinus ridges, jawline, and base of the skull. Each measured hold releases micro-tension, eases sinus pressure, and softens the facial muscles responsible for fatigued expressions.',
        'Because cranial tension rarely exists in isolation, the session extends gracefully into the scalp, nape of the neck, and upper trapezius. Light, skin-safe botanical facial oil supports smooth gliding while boosting local microcirculation for a naturally rested glow.',
        'Equally valued by men and women—either as a standalone express refresh before diplomatic or corporate engagements or paired with full-body bodywork—Totok Wajah is available on call 24 hours a day.',
      ],
    },
    pullQuote: {
      id: '“Penekanan lembut di titik pelipis dan rahang melepaskan beban pikiran hanya dalam hitungan menit.”',
      en: '“Calm fingertip holds along the temples and jawline quiet mental fatigue within minutes.”',
    },
    highlights: {
      id: [
        'Meredakan mata lelah, tekanan sinus, dan sakit kepala tegang',
        'Melancarkan drainase limfatik untuk mengurangi wajah sembab',
        'Termasuk pijat kulit kepala, tengkuk, dan bahu atas',
        'Cocok untuk pria dan wanita sebelum atau sesudah perjalanan',
      ],
      en: [
        'Relieves eye strain, sinus heaviness, and tension headaches',
        'Supports gentle facial lymphatic drainage to reduce puffiness',
        'Includes soothing scalp, nape, and upper-shoulder release',
        'Popular standalone or add-on ritual for men and women',
      ],
    },
    therapistNote: {
      id: 'Dapat dipesan terpisah atau dikombinasikan dengan Body Massage via WhatsApp.',
      en: 'Bookable standalone or paired with full-body therapy via WhatsApp.',
    },
  },
  {
    id: 'deep-tissue-massage',
    slug: 'deep-tissue-massage',
    category: 'therapeutic',
    image: assetUrl('/src/assets/images/service_deep_tissue_1798667031177.jpg'),
    readTime: { id: 'Laporan 5 Menit', en: '5 Min Read' },
    kicker: {
      id: 'Pemulihan Otot Dalam · Standar Terapi Profesional',
      en: 'Myofascial Recovery · Structural Release',
    },
    title: {
      id: 'Deep Tissue Massage',
      en: 'Deep Tissue Myofascial Massage',
    },
    subtitle: {
      id: 'Penanganan fokus pada simpul otot dalam, kekakuan leher-punggung kronis, dan pemulihan pasca-olahraga atau perjalanan jauh.',
      en: 'Targeted deep-layer pressure releasing chronic muscular knots, postural stiffness, and athletic fatigue with anatomical precision.',
    },
    summary: {
      id: 'Terapi jaringan otot dalam yang berfokus pada pelepasan adhesi miofasial di punggung, bahu, dan pinggang menggunakan tekanan lambat dan terukur oleh terapis terlatih.',
      en: 'Focused myofascial release addressing deep muscular adhesions in the back, shoulders, neck, and glutes through slow, deliberate anatomical pressure.',
    },
    longDescription: {
      id: [
        'Ketika pijat relaksasi ringan belum cukup mengurai simpul otot yang membandel, Deep Tissue Massage bekerja lebih dalam pada lapisan fascia dan jaringan ikat otot. Perawatan ini dirancang khusus bagi eksekutif dengan postur duduk berkepanjangan, pegiat olahraga, maupun pelancong yang mengalami kekakuan punggung berat.',
        'Alih-alih menggunakan tekanan cepat yang menyakitkan, terapis bersertifikat kami memulai dengan pemanasan jaringan superfisial sebelum menerapkan tekanan lambat, dalam, dan terkendali menggunakan ruas jari, lengan bawah, serta siku secara anatomis. Teknik ini memberi waktu bagi serat otot untuk menerima tekanan tanpa memicu refleks tegang.',
        'Fokus utama diarahkan pada area rawan cedera ringan seperti otot leher bagian atas, belikat, punggung bawah, serta hamstring dan paha belakang. Sepanjang sesi, terapis terus berkomunikasi untuk memastikan intensitas tekanan berada pada batas yang efektif namun tetap nyaman.',
        'Hasilnya adalah rentang gerak sendi yang kembali lega, berkurangnya rasa tertarik di punggung bawah, serta pemulihan otot yang optimal—tersedia 24 jam dengan pilihan terapis pria atau wanita langsung ke lokasi Anda di Jakarta.',
      ],
      en: [
        'When surface relaxation is not enough to unwind stubborn knots, Deep Tissue Massage reaches the underlying fascia and dense muscle fibers. Designed for executives spending long hours at desks, fitness enthusiasts, and frequent flyers, this therapy targets structural tension at its root.',
        'Rather than rushing with forceful pressure, our trained therapists begin by warming superficial muscle layers before applying slow, sustained strokes using knuckles, forearms, and thumbs along the grain—or across the fibers—of tight tissue. This measured pace allows tight muscle fibers to lengthen safely without guarding.',
        'Particular attention is given to common load-bearing zones: the suboccipital ridge, scapular borders, lumbar spine, and hamstrings. Clear bilingual check-ins throughout the session keep pressure squarely within your productive comfort threshold.',
        'Guests emerge with noticeably freer shoulder mobility, relieved lower-back compression, and faster muscular recovery—delivered privately to your hotel or residence at any hour of the day or night.',
      ],
    },
    pullQuote: {
      id: '“Tekanan yang lambat dan terarah mengurai simpul otot terdalam tanpa meninggalkan rasa tidak nyaman.”',
      en: '“Slow, deliberate depth releases entrenched tension while respecting the body’s natural rhythm.”',
    },
    highlights: {
      id: [
        'Mengurai simpul otot kronis di leher, belikat, dan punggung bawah',
        'Teknik anatomis lambat dan terkendali sesuai ambang nyaman tamu',
        'Ideal pasca-fitness, golf, atau penerbangan jarak jauh',
        'Dilayani terapis pria & wanita profesional 24 jam non-stop',
      ],
      en: [
        'Targets chronic knots in the neck, shoulder blades, and lower back',
        'Measured anatomical pace tailored to your comfort threshold',
        'Recommended post-workout, post-golf, or post-long-haul travel',
        '24/7 dispatch with male or female specialist therapists',
      ],
    },
    therapistNote: {
      id: 'Informasikan area keluhan Anda saat menghubungi admin kami di WhatsApp.',
      en: 'Share specific muscle focus areas when booking via WhatsApp.',
    },
  },
  {
    id: 'swedish-massage',
    slug: 'swedish-massage',
    category: 'therapeutic',
    illustrationVariant: 'swedish',
    readTime: { id: 'Laporan 5 Menit', en: '5 Min Read' },
    kicker: {
      id: 'Klasik Eropa · Terapis Pria & Wanita 24 Jam',
      en: 'Classic European · Male & Female Therapists 24H',
    },
    title: {
      id: 'Swedish Massage',
      en: 'Swedish Massage (Men & Women · 24 Hours)',
    },
    subtitle: {
      id: 'Swedish massage with professional therapists for men and women available 24 hours—ritme klasik yang menenangkan sistem saraf dan sirkulasi.',
      en: 'Swedish massage with professional therapists for men and women available 24 hours—classic European strokes for circulation and calm.',
    },
    summary: {
      id: 'Metode pijat klasik Barat menggunakan lima teknik fundamental—effleurage, petrissage, friction, tapotement, dan vibration—dilayani oleh terapis profesional untuk pria dan wanita yang siaga 24 jam penuh di Jakarta.',
      en: 'Time-honored European massage combining effleurage, petrissage, friction, and gentle rhythmic kneading, delivered by professional therapists for men and women available 24 hours.',
    },
    longDescription: {
      id: [
        'Sebagai standar emas pijat relaksasi internasional di hotel-hotel bintang lima dunia, Swedish Massage menjadi pilihan paling akrab bagi tamu mancanegara yang berkunjung ke Jakarta. Jakarta Love Massage menghadirkan Swedish massage with professional therapists for men and women available 24 hours langsung ke kamar hotel atau apartemen Anda.',
        'Sesi ini bertumpu pada lima gerakan klasik yang mengalir searah aliran darah menuju jantung: usapan panjang yang menghangatkan (effleurage), remasan lembut otot (petrissage), gerakan melingkar terarah pada sendi, ketukan ritmis ringan, serta getaran penenang. Alur ini dirancang untuk merangsang aliran limfatik dan membawa oksigen segar ke seluruh jaringan tubuh.',
        'Berbeda dengan terapi tekanan ekstrem, Swedish Massage menekankan kesinambungan sentuhan dan kehalusan transisi dari satu bagian tubuh ke bagian lainnya. Ketegangan harian mencair secara bertahap sementara detak jantung melambat ke ritme istirahat yang dalam.',
        'Tim terapis pria dan wanita kami terlatih dalam etiket layanan tamu internasional serta fasih berkomunikasi dasar dalam bahasa Inggris dan Indonesia—siap berangkat 24 jam penuh untuk menjamin pengalaman relaksasi kelas dunia.',
      ],
      en: [
        'Recognized across premier international hotels as the benchmark of restorative wellness, Swedish Massage offers comforting familiarity for global travelers arriving in Indonesia’s capital. Jakarta Love Massage provides Swedish massage with professional therapists for men and women available 24 hours directly to your suite or residence.',
        'Structured around five classical techniques flowing toward the heart—long gliding effleurage, rhythmic petrissage kneading, gentle friction around joints, light percussion, and calming vibration—this treatment encourages systemic venous return and oxygenation across fatigued muscle groups.',
        'Unlike aggressive deep work, Swedish Massage prioritizes unbroken continuity of touch and fluid transitions. Everyday mental static dissolves alongside physical stiffness, making it especially restorative before an early morning flight or after evening networking.',
        'Both male and female professional therapists are on standby 24 hours a day, trained in international five-star outcall hospitality and ready to adapt pressure effortlessly to your preference.',
      ],
    },
    pullQuote: {
      id: '“Swedish massage with professional therapists for men and women available 24 hours—kenyamanan standar global di jantung Jakarta.”',
      en: '“Swedish massage with professional therapists for men and women available 24 hours—familiar global mastery in the heart of Jakarta.”',
    },
    highlights: {
      id: [
        'Swedish massage with professional therapists for men and women available 24 hours',
        'Lima teknik klasik Eropa: effleurage, petrissage, friction, tapotement & vibration',
        'Ideal untuk tamu mancanegara, pasangan, maupun pelancong bisnis',
        'Layanan panggilan 24 jam ke seluruh kawasan Jakarta',
      ],
      en: [
        'Swedish massage with professional therapists for men and women available 24 hours',
        'Authentic five-stroke European flow for circulation & stress relief',
        'Tailored for international guests, business travelers, and residents',
        'Discreet 24-hour outcall across all Jakarta districts',
      ],
    },
    therapistNote: {
      id: 'Pilih terapis pria atau wanita langsung melalui admin WhatsApp 24 jam.',
      en: 'Select male or female therapist availability directly on WhatsApp.',
    },
  },
  {
    id: 'love-massage',
    slug: 'love-massage',
    category: 'signature',
    image: assetUrl('/src/assets/images/service_love_massage_1798667030525.jpg'),
    readTime: { id: 'Laporan 5 Menit', en: '5 Min Read' },
    kicker: {
      id: 'Layanan Unggulan · Body to Body Holistic',
      en: 'Signature Experience · Body to Body Holistic',
    },
    title: {
      id: 'Love Massage (Body to Body)',
      en: 'Love Massage (Signature Body to Body)',
    },
    subtitle: {
      id: 'Pengalaman relaksasi penuh kehangatan dengan minyak aromaterapi mewah, ritme menyeluruh, dan privasi penuh berstandar VIP.',
      en: 'Our signature intimate holistic body-to-body relaxation ritual using warm aromatic oils in complete VIP privacy.',
    },
    summary: {
      id: 'Perawatan tanda tangan Jakarta Love Massage yang menghadirkan sensasi relaksasi body-to-body secara lembut, hangat, dan penuh ketenangan menggunakan minyak botani premium dalam suasana ruang privat yang terjaga kerahasiaannya.',
      en: 'Our flagship signature ritual combining warm sensory oil flow, full-surface body-to-body relaxation strokes, and unhurried tranquility tailored for discerning private guests.',
    },
    longDescription: {
      id: [
        'Sebagai layanan unggulan yang menginspirasi nama Jakarta Love Massage, Love Massage (Body to Body) diciptakan bagi tamu yang mendambakan pengalaman relaksasi holistik yang lebih hangat, lembut, dan mendalam daripada pijat konvensional. Seluruh sesi berlangsung secara eksklusif di dalam kamar hotel, apartemen, atau kediaman pribadi Anda dengan kerahasiaan tamu sebagai prioritas utama.',
        'Perawatan dibuka dengan pemanasan tubuh secara perlahan menggunakan perpaduan minyak aromaterapi murni yang menjaga kelancaran gerak dan kehangatan kulit. Melalui teknik body-to-body yang mengalir berkesinambungan, kontak hangat yang merata membantu melepaskan ketegangan emosional maupun fisik secara menyeluruh tanpa tekanan yang menyakitkan.',
        'Irama gerakan yang lambat, tenang, dan penuh perhatian menciptakan ruang jeda dari hiruk-pikuk kota Jakarta. Pencahayaan kamar yang redup, kebersihan terapis yang terjaga ketat, serta komunikasi yang sopan dan profesional memastikan setiap tamu—baik pria maupun wanita—merasa dihormati dan nyaman sepenuhnya sepanjang sesi.',
        'Layanan VIP khusus panggilan ini tersedia selama 24 jam penuh. Informasi detail ketersediaan terapis dan pengaturan kedatangan dapat dikonsultasikan secara langsung dan rahasia melalui WhatsApp resmi kami tanpa daftar harga terbuka.',
      ],
      en: [
        'Bearing the namesake of our house, Love Massage (Body to Body) is crafted for discerning guests seeking a deeply soothing, warm, and unhurried alternative to clinical bodywork. Conducted strictly as a private outcall inside your hotel suite, residence, or apartment, every appointment honors absolute guest discretion.',
        'The ritual begins with calming aromatic warm-up strokes using silky botanical oils chosen for smooth glide and gentle skin nourishment. Through fluid, full-surface body-to-body techniques, continuous warmth helps dissolve both muscular stiffness and accumulated mental stress in one cohesive flow.',
        'Delivered at an unhurried tempo in calm, softly lit surroundings, the experience emphasizes attentiveness, immaculate personal hygiene, and respectful hospitality etiquette for both male and female patrons.',
        'Available exclusively on call 24 hours a day across Jakarta. Therapist profiles, preferences, and arrival timing are shared privately and directly through our official WhatsApp concierge.',
      ],
    },
    pullQuote: {
      id: '“Kehangatan sentuhan holistik dan privasi tanpa kompromi—dirancang untuk ketenangan paripurna di setiap malam Jakarta.”',
      en: '“Unbroken warmth and uncompromising discretion—crafted for quiet restoration at any hour in Jakarta.”',
    },
    highlights: {
      id: [
        'Teknik body-to-body relaksasi holistik dengan minyak aromaterapi hangat',
        'Privasi & kerahasiaan tamu terjaga 100% (layanan VIP panggilan)',
        'Standar kebersihan & keramahan terapis terseleksi',
        'Konsultasi & pemesanan langsung 24 jam via WhatsApp resmi',
      ],
      en: [
        'Signature warm-oil body-to-body holistic relaxation flow',
        'Strict VIP guest privacy and hotel-suite discretion',
        'Vetted, well-groomed therapists adhering to hygiene standards',
        'Private 24-hour consultation directly via official WhatsApp',
      ],
    },
    therapistNote: {
      id: 'Detail ketersediaan & preferensi sesi dibahas secara privat melalui WhatsApp.',
      en: 'Session preferences and availability coordinated privately on WhatsApp.',
    },
  },
];

export const COVERAGE_ZONES: CoverageZone[] = [
  {
    region: { id: 'Jakarta Selatan', en: 'South Jakarta' },
    districts: 'SCBD · Senopati · Kemang · Kuningan · Pondok Indah · Kebayoran Baru',
    arrivalNote: { id: 'Estimasi tiba 25–40 menit', en: '25–40 min dispatch window' },
  },
  {
    region: { id: 'Jakarta Pusat', en: 'Central Jakarta' },
    districts: 'Thamrin · Sudirman · Menteng · Grand Indonesia · Senayan · Cikini',
    arrivalNote: { id: 'Estimasi tiba 25–45 menit', en: '25–45 min dispatch window' },
  },
  {
    region: { id: 'Jakarta Barat & Utara', en: 'West & North Jakarta' },
    districts: 'PIK · Pluit · Kelapa Gading · Puri Indah · Slipi · Tanjung Duren',
    arrivalNote: { id: 'Estimasi tiba 35–55 menit', en: '35–55 min dispatch window' },
  },
  {
    region: { id: 'Jakarta Timur & Sekitarnya', en: 'East Jakarta & Perimeter' },
    districts: 'Cawang · Rawamangun · Halim · Pulomas · Cibubur (by arrangement)',
    arrivalNote: { id: 'Siaga penuh 24 jam', en: '24-hour active dispatch' },
  },
];

export const EDITORIAL_FAQS: EditorialFaq[] = [
  {
    question: {
      id: 'Apakah Jakarta Love Massage memiliki tempat fisik atau hanya khusus panggilan?',
      en: 'Do you operate a walk-in spa venue, or is it strictly outcall service?',
    },
    answer: {
      id: 'Kami beroperasi 100% khusus layanan panggilan (outcall) selama 24 jam. Terapis kami datang langsung ke hotel, apartemen servis, maupun rumah tinggal Anda di wilayah Jakarta sehingga privasi dan waktu istirahat Anda terjaga sepenuhnya.',
      en: 'We operate 100% as a 24-hour private outcall service. Our therapists travel directly to your hotel room, serviced residence, or private home across Jakarta so you enjoy complete privacy without traffic delays.',
    },
  },
  {
    question: {
      id: 'Bagaimana cara mengetahui detail sesi dan pemesanan tanpa daftar harga di website?',
      en: 'Why are rates not listed on the website, and how do I arrange a booking?',
    },
    answer: {
      id: 'Setiap sesi disesuaikan dengan durasi pilihan, jenis perawatan, lokasi penjemputan di Jakarta, dan kebutuhan khusus tamu. Cukup klik tombol WhatsApp resmi kami (081401610376) untuk mendapatkan informasi lengkap secara cepat dan transparan.',
      en: 'Because every outcall is tailored to session duration, treatment selection, and your Jakarta district, our concierge shares transparent details directly via WhatsApp (+62 814-0161-0376) in English or Indonesian.',
    },
  },
  {
    question: {
      id: 'Apakah tersedia terapis pria dan wanita bagi tamu internasional (mancanegara)?',
      en: 'Are both male and female therapists available for international guests?',
    },
    answer: {
      id: 'Ya. Kami memiliki tim terapis pria dan wanita profesional yang terbiasa melayani tamu mancanegara, diplomat, ekspatriat, dan wisatawan di hotel-hotel berbintang di Jakarta dengan komunikasi bahasa Inggris dan Indonesia yang sopan.',
      en: 'Yes. We dispatch vetted male and female therapists experienced in serving international visitors, diplomats, corporate travelers, and expatriates in Jakarta’s premier hotels, communicating politely in English and Indonesian.',
    },
  },
  {
    question: {
      id: 'Apakah layanan benar-benar buka 24 jam termasuk tengah malam atau dini hari?',
      en: 'Is the outcall desk truly staffed 24 hours, including late nights and early mornings?',
    },
    answer: {
      id: 'Benar. Layanan admin WhatsApp dan armada terapis panggilan kami beroperasi 24 jam penuh setiap hari—siap melayani penerbangan malam yang baru mendarat maupun kebutuhan pemulihan dini hari.',
      en: 'Yes. Both our WhatsApp concierge desk and outcall therapist roster operate continuously 24/7—ideal for late-night arrivals into Jakarta or early-morning recovery sessions.',
    },
  },
];

export const UI_COPY: Record<
  Language,
  {
    brandName: string;
    editionTag: string;
    nav: {
      home: string;
      services: string;
      international: string;
      guide: string;
      bookNow: string;
    };
    controls: {
      langLabel: string;
      dayLabel: string;
      nightLabel: string;
      skipSplash: string;
      loadingSubtitle: string;
    };
    hero: {
      deskKicker: string;
      headline: string;
      deck: string;
      byline: string;
      primaryCta: string;
      secondaryCta: string;
      figureCaption: string;
      sidebarHeading: string;
      sidebarLead: string;
      quickIndexLabel: string;
      urgentCta: string;
    };
    statsStrip: Array<{ label: string; value: string }>;
    servicesSection: {
      eyebrow: string;
      heading: string;
      subheading: string;
      filters: Array<{ id: ServiceCategory; label: string }>;
      readFull: string;
      bookViaWa: string;
      plateCaption: string;
    };
    modal: {
      close: string;
      highlightsHeading: string;
      bookTreatment: string;
      outcallOnlyNote: string;
    };
    internationalSection: {
      eyebrow: string;
      heading: string;
      lead: string;
      body: string[];
      pillars: Array<{ title: string; detail: string }>;
      coverageHeading: string;
      faqHeading: string;
    };
    footer: {
      tagline: string;
      notice: string;
      whatsappDirect: string;
      copyright: string;
    };
    mobileNav: {
      home: string;
      services: string;
      desk: string;
      whatsapp: string;
    };
    floatingWaLabel: string;
  }
> = {
  id: {
    brandName: 'Jakarta Love Massage',
    editionTag: 'Edisi Jakarta · Khusus Panggilan 24 Jam · Pria & Wanita',
    nav: {
      home: 'Berita Utama',
      services: 'Layanan',
      international: 'Tamu Mancanegara',
      guide: 'Panduan',
      bookNow: 'WhatsApp 24 Jam',
    },
    controls: {
      langLabel: 'Bahasa',
      dayLabel: 'Siang',
      nightLabel: 'Malam',
      skipSplash: 'Masuk ke Edisi',
      loadingSubtitle: 'Jurnal & Layanan Panggilan Wellness 24 Jam Jakarta',
    },
    hero: {
      deskKicker: 'Laporan Utama · Layanan Panggilan Eksklusif Jakarta',
      headline: 'Standar Baru Pijat Panggilan 24 Jam untuk Tamu Jakarta & Mancanegara',
      deck: 'Menghadirkan Body Massage, Massage Lulur, Totok Wajah, Deep Tissue, Swedish Massage dengan terapis pria & wanita profesional, serta Love Massage (Body to Body) langsung ke kamar hotel dan kediaman pribadi Anda.',
      byline: 'Oleh Meja Redaksi Jakarta Love Massage · Khusus Panggilan (Outcall Only) · Siaga 24 Jam',
      primaryCta: 'Pesan via WhatsApp Sekarang',
      secondaryCta: 'Baca Profil 6 Layanan',
      figureCaption:
        'Fig. 1 — Persiapan suite hotel bintang lima di Jakarta untuk sesi pijat panggilan privat malam hari.',
      sidebarHeading: 'Meja Berita & Dispatch 24 Jam',
      sidebarLead:
        'Tanpa antrean, tanpa perjalanan menembus macet. Seluruh konsultasi jadwal, pilihan terapis pria/wanita, dan koordinasi kedatangan dilayani langsung via WhatsApp tanpa daftar harga terbuka.',
      quickIndexLabel: 'Indeks Perawatan Hari Ini',
      urgentCta: 'Butuh Terapis Segera (24 Jam)',
    },
    statsStrip: [
      { label: 'Jam Operasional', value: 'Buka 24 Jam Non-Stop' },
      { label: 'Model Layanan', value: '100% Khusus Panggilan' },
      { label: 'Terapis Tersedia', value: 'Pria & Wanita Profesional' },
      { label: 'Concierge Resmi', value: 'WhatsApp 081401610376' },
    ],
    servicesSection: {
      eyebrow: 'Kolom Fitur & Deskripsi Mendalam',
      heading: 'Enam Terapi Unggulan untuk Pemulihan Tubuh & Pikiran',
      subheading:
        'Klik “Baca Laporan Lengkap” untuk menyelami ulasan editorial mendalam setiap perawatan, atau hubungi admin kami langsung melalui WhatsApp tanpa menunggu.',
      filters: [
        { id: 'all', label: 'Semua Layanan (6)' },
        { id: 'therapeutic', label: 'Terapi & Pemulihan' },
        { id: 'heritage', label: 'Warisan Nusantara' },
        { id: 'signature', label: 'Layanan Unggulan' },
      ],
      readFull: 'Baca Laporan Lengkap',
      bookViaWa: 'Pesan via WhatsApp',
      plateCaption: 'Plat Ilustrasi 05 — Pola Aliran Effleurage & Petrissage Swedish Klasik.',
    },
    modal: {
      close: 'Tutup Artikel',
      highlightsHeading: 'Ringkasan Standar Sesi',
      bookTreatment: 'Konsultasi & Pesan Layanan Ini di WhatsApp',
      outcallOnlyNote: 'Buka 24 jam · Khusus panggilan ke hotel, apartemen & rumah di Jakarta.',
    },
    internationalSection: {
      eyebrow: 'Buletin Tamu Mancanegara & Eksekutif',
      heading: 'Dirancang untuk Kenyamanan Wisatawan Asing, Diplomat & Eksekutif Jakarta',
      lead: 'Memahami ekspektasi tamu internasional terhadap ketepatan waktu, komunikasi yang santun, kebersihan mutlak, dan privasi penuh.',
      body: [
        'Jakarta merupakan titik temu bisnis Asia Tenggara yang sibuk, tempat ribuan pelancong mancanegara mendarat setiap hari dengan jadwal rapat padat atau kelelahan penerbangan lintas benua. Jakarta Love Massage hadir menjembatani tradisi penyembuhan Nusantara dengan standar hospitality modern yang transparan dan mudah diakses.',
        'Setiap pemesanan dilakukan secara langsung melalui nomor WhatsApp resmi 081401610376 tanpa perantara. Kami sengaja tidak mencantumkan tarif baku di halaman publik agar setiap tamu mendapatkan rekomendasi sesi yang paling sesuai—baik berdasarkan jenis terapi, area hotel di Jakarta, maupun preferensi terapis pria atau wanita.',
      ],
      pillars: [
        {
          title: 'Komunikasi Dwi-Bahasa (ID / EN)',
          detail: 'Admin concierge dan terapis memahami instruksi dalam bahasa Inggris & Indonesia.',
        },
        {
          title: 'Privasi Hotel & Apartemen Terjaga',
          detail: 'Kedatangan terapis rapi, sopan, dan mengikuti prosedur tamu hotel berbintang.',
        },
        {
          title: 'Siaga 24 Jam Penuh',
          detail: 'Melayani kedatangan malam, jet lag dini hari, hingga sesi pemulihan siang hari.',
        },
      ],
      coverageHeading: 'Jangkauan Wilayah Panggilan Jakarta',
      faqHeading: 'Pertanyaan Umum Tamu (Editorial Brief)',
    },
    footer: {
      tagline: 'Jurnal & Concierge Pijat Panggilan 24 Jam Terpercaya di Jakarta.',
      notice: 'Khusus Panggilan (Outcall Only) · Buka 24 Jam · Tersedia Terapis Pria & Wanita',
      whatsappDirect: 'Chat WhatsApp Resmi: 081401610376',
      copyright: '© 2026 Jakarta Love Massage. Seluruh hak cipta dilindungi.',
    },
    mobileNav: {
      home: 'Beranda',
      services: 'Layanan',
      desk: '24 Jam',
      whatsapp: 'WhatsApp',
    },
    floatingWaLabel: 'Chat WhatsApp Jakarta Love Massage',
  },
  en: {
    brandName: 'Jakarta Love Massage',
    editionTag: 'Jakarta Edition · 24-Hour Outcall Only · Men & Women',
    nav: {
      home: 'Front Page',
      services: 'Treatments',
      international: 'Global Guests',
      guide: 'Briefing',
      bookNow: 'WhatsApp 24H',
    },
    controls: {
      langLabel: 'Language',
      dayLabel: 'Day',
      nightLabel: 'Night',
      skipSplash: 'Enter Edition',
      loadingSubtitle: '24-Hour Private Outcall Wellness Journal · Jakarta',
    },
    hero: {
      deskKicker: 'Lead Dispatch · Private Jakarta Outcall Wellness',
      headline: 'The 24-Hour Private Outcall Massage Dispatch for Jakarta & Global Travelers',
      deck: 'Curated Body Massage, Traditional Javanese Lulur, Totok Wajah, Deep Tissue, Swedish Massage with professional therapists for men and women available 24 hours, and signature Love Massage—delivered directly to your hotel or residence.',
      byline: 'By Jakarta Love Massage Editorial Desk · Outcall Service Only · Open 24 Hours',
      primaryCta: 'Reserve via WhatsApp',
      secondaryCta: 'Explore 6 Treatments',
      figureCaption:
        'Fig. 1 — A five-star Jakarta hotel suite prepared for a late-evening private outcall wellness session.',
      sidebarHeading: '24-Hour International Desk',
      sidebarLead:
        'No traffic, no waiting rooms. Scheduling, male or female therapist selection, and suite arrival logistics are arranged privately via WhatsApp with zero public price menus.',
      quickIndexLabel: 'Today’s Treatment Index',
      urgentCta: 'Request Immediate 24H Dispatch',
    },
    statsStrip: [
      { label: 'Operating Hours', value: 'Open 24 Hours Daily' },
      { label: 'Service Format', value: '100% Private Outcall' },
      { label: 'Therapist Roster', value: 'Male & Female Specialists' },
      { label: 'Official Concierge', value: 'WhatsApp +62 814-0161-0376' },
    ],
    servicesSection: {
      eyebrow: 'In-Depth Treatment Features',
      heading: 'Six Curated Bodywork & Heritage Rituals for Complete Recovery',
      subheading:
        'Select “Read Full Feature” for our complete journalistic brief on technique and benefits, or connect directly with our 24-hour WhatsApp concierge.',
      filters: [
        { id: 'all', label: 'All Treatments (6)' },
        { id: 'therapeutic', label: 'Therapeutic & Recovery' },
        { id: 'heritage', label: 'Heritage Rituals' },
        { id: 'signature', label: 'Signature VIP' },
      ],
      readFull: 'Read Full Feature',
      bookViaWa: 'Book on WhatsApp',
      plateCaption: 'Editorial Plate 05 — Classical Swedish Effleurage & Petrissage Motion Study.',
    },
    modal: {
      close: 'Close Article',
      highlightsHeading: 'Session Standards',
      bookTreatment: 'Consult & Book This Treatment on WhatsApp',
      outcallOnlyNote: 'Open 24 hours · Private outcall to Jakarta hotels, apartments & residences.',
    },
    internationalSection: {
      eyebrow: 'International Visitor & Expat Dispatch',
      heading: 'Built for Visiting Executives, Diplomats, and Discerning Global Guests',
      lead: 'Meeting international expectations for punctuality, bilingual clarity, immaculate hygiene, and absolute discretion.',
      body: [
        'As Southeast Asia’s busiest commercial capital, Jakarta welcomes international travelers arriving around the clock after long-haul flights and dense diplomatic or corporate schedules. Jakarta Love Massage bridges authentic Indonesian healing heritage with international five-star outcall standards.',
        'Every appointment is arranged one-on-one through our official WhatsApp concierge (+62 814-0161-0376 / 081401610376). We intentionally omit static price tables on our public journal so our desk can tailor duration, treatment pairing, district dispatch, and therapist preference personally for each guest.',
      ],
      pillars: [
        {
          title: 'Bilingual Concierge (EN / ID)',
          detail: 'Clear English and Indonesian coordination from initial inquiry to therapist arrival.',
        },
        {
          title: 'Five-Star Hotel Etiquette',
          detail: 'Discreet, punctual arrivals respecting luxury hotel and serviced residence protocols.',
        },
        {
          title: 'Continuous 24-Hour Standby',
          detail: 'Active coverage for midnight flight arrivals, jet-lag recovery, and daytime sessions.',
        },
      ],
      coverageHeading: 'Active Jakarta Dispatch Zones',
      faqHeading: 'Traveler’s Briefing & FAQ',
    },
    footer: {
      tagline: 'Jakarta’s 24-Hour Private Outcall Wellness Journal & Concierge.',
      notice: 'Outcall Only · Open 24 Hours · Professional Male & Female Therapists',
      whatsappDirect: 'Official WhatsApp: +62 814-0161-0376',
      copyright: '© 2026 Jakarta Love Massage. All rights reserved.',
    },
    mobileNav: {
      home: 'Front',
      services: 'Services',
      desk: '24H Desk',
      whatsapp: 'WhatsApp',
    },
    floatingWaLabel: 'Chat with Jakarta Love Massage on WhatsApp',
  },
};
