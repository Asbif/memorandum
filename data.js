// Latimojong Board: Course & Wildlife Data
// ponytail: Static data only, no backend integration yet

const MOUNTAINS = [
  {
    id: 1,
    name: 'Gunung Bulusaraung',
    elevation: 1353,
    region: 'Maros-Pangkep',
    basecamp: 'Desa Tompobulu',
    tier: 'free',
    gradePhase: 'A',
    grades: '1-2',
    language: 'Makassar',
    sentence: "Tabe', baji'-baji' ki' lampa ri Bulu' untu' jagai je'ne' na olo'-olo'.",
    sentenceTranslation: 'Permisi, hati-hati kita jalan ke Gunung untuk jaga air dan alam.',
    reserve: 'Bantimurung & Karaenta Karst',
    ecology: 'Hutan karst, gua kapur, air terjun, kupu-kupu endemik',
    animals: [1, 2],
    challenges: [
      {
        id: 'c1-1',
        type: 'stepping-stones',
        title: 'Menyeberang Sungai Karst',
        instruction: 'Susun batu untuk menyeberang sungai tanpa basah',
        correctPattern: [0, 2, 4, 6],
        hint: 'Pilih batu datar yang kuat'
      },
      {
        id: 'c1-2',
        type: 'butterfly-habitat',
        title: 'Mencari Kupu-Kupu Raja',
        instruction: 'Tunjuk tanaman yang disukai kupu-kupu',
        correctAnswer: 'pipevine',
        hint: 'Kupu-kupu Raja suka tanaman pipa'
      }
    ]
  },
  {
    id: 2,
    name: 'Gunung Bawakaraeng',
    elevation: 2830,
    region: 'Gowa',
    basecamp: 'Desa Lembanna, Malino',
    tier: 'paid',
    gradePhase: 'B',
    grades: '2-3',
    language: 'Makassar/Konjo',
    sentence: "Tabe', nampa ni rammang na bosi, teaki' luppai jagai kaju ri Bulu'.",
    sentenceTranslation: 'Permisi, datang kabut dan dingin, jangan lupa jaga pohon di Gunung.',
    reserve: 'Pine Forests & Misty Ridges',
    ecology: 'Hutan pinus, kabut dingin, jalur pendakian',
    animals: [3, 4],
    challenges: [
      {
        id: 'c2-1',
        type: 'bivouac',
        title: 'Membuat Bivak Darurat',
        instruction: 'Susun ranting dan daun pinus untuk bivak',
        correctPattern: ['branches-angled', 'pine-needles', 'entrance-east'],
        hint: 'Atap miring, pintu menghadap timur'
      },
      {
        id: 'c2-2',
        type: 'mist-navigation',
        title: 'Navigasi dalam Kabut',
        instruction: 'Ikuti kompas ke arah basecamp',
        correctAnswer: 'southeast',
        hint: 'Basecamp ada di tenggara'
      }
    ]
  },
  {
    id: 3,
    name: 'Gunung Lompobattang',
    elevation: 2874,
    region: 'Gowa-Bantaeng',
    basecamp: 'Desa Lengkese',
    tier: 'paid',
    gradePhase: 'B',
    grades: '3-4',
    language: 'Bugis & Makassar',
    sentence: "Salama' ki' pole ri ale', tapakalebbi uai na Mappalili untu' alamta.",
    sentenceTranslation: 'Selamat datang kembali, kita pelihara air dan upacara Mappalili untuk alam kita.',
    reserve: 'TWA Malino & Mappalili Harvest Rhythm',
    ecology: 'Hutan hujan pegunungan, tradisi Mappalili, pertanian teras',
    animals: [5, 6],
    challenges: [
      {
        id: 'c3-1',
        type: 'water-rattan',
        title: 'Mencari Air dari Rotan',
        instruction: 'Potong rotan yang menyimpan air',
        correctAnswer: 'thick-green-rattan',
        hint: 'Rotan hijau tebal biasanya berisi air'
      },
      {
        id: 'c3-2',
        type: 'lipa-sabbe',
        title: 'Memakai Sarung Lipa Sabbe',
        instruction: 'Kenakan sarung tenun untuk hangatkan tubuh di kabut',
        correctAnswer: 'wrap-double',
        hint: 'Lilitkan dua kali untuk lebih hangat'
      }
    ]
  },
  {
    id: 4,
    name: 'Gunung Nona / Bambapuang',
    elevation: 1080,
    region: 'Enrekang',
    basecamp: 'Desa Kotu',
    tier: 'paid',
    gradePhase: 'C',
    grades: '4-5',
    language: 'Duri / Massenrempulu',
    sentence: "Tabe', melo tongan buntu sola salu ke tajagai sola nasang.",
    sentenceTranslation: 'Permisi, ingin sekali gunung dan sungai kita jaga dengan kasih sayang.',
    reserve: 'Karst Cliffs & Saddang Valley',
    ecology: 'Tebing karst, Lembah Saddang, keanekaragaman burung',
    animals: [7, 8],
    challenges: [
      {
        id: 'c4-1',
        type: 'tracking',
        title: 'Melacak Jejak Rusa',
        instruction: 'Ikuti jejak kaki rusa dengan diam',
        correctPattern: ['step-silent', 'avoid-sticks', 'downwind'],
        hint: 'Jalan pelan, hindari ranting, posisi searah angin'
      },
      {
        id: 'c4-2',
        type: 'eagle-spotting',
        title: 'Mengamati Elang Sulawesi',
        instruction: 'Cari elang di puncak tebing tinggi',
        correctAnswer: 'cliff-top-west',
        hint: 'Elang suka bertengger di tebing barat'
      }
    ]
  },
  {
    id: 5,
    name: 'Gunung Latimojong / Buntu Rantemario',
    elevation: 3478,
    region: 'Enrekang-Luwu',
    basecamp: 'Desa Karangan',
    tier: 'paid',
    gradePhase: 'C',
    grades: '5-6',
    language: 'Duri & Toraja',
    sentence: "Salama' ki' kendek lako buntu Latimojong, mamali' salama' ki' duka' mengkalao.",
    sentenceTranslation: 'Selamat naik ke gunung Latimojong, semoga selamat kita tidak tersesat.',
    reserve: 'Rainbow Eucalyptus & Moss Forest',
    ecology: 'Pohon Leda (Rainbow Eucalyptus), hutan lumut, puncak tertinggi Sulawesi Selatan',
    animals: [9, 10],
    challenges: [
      {
        id: 'c5-1',
        type: 'compass-summit',
        title: 'Navigasi Kompas ke Puncak',
        instruction: 'Ikuti bearing kompas 047° ke puncak Rantemario',
        correctAnswer: '047',
        hint: 'Puncak ada di arah timur laut (047°)'
      },
      {
        id: 'c5-2',
        type: 'moss-forest',
        title: 'Melewati Hutan Lumut',
        instruction: 'Jalan pelan di hutan lumut tanpa merusak ekosistem',
        correctPattern: ['step-on-roots', 'avoid-moss', 'single-file'],
        hint: 'Injak akar pohon, hindari lumut'
      }
    ]
  }
];

const ANIMALS = [
  {
    id: 1,
    name: 'Kupu-Kupu Raja',
    scientificName: 'Troides helena',
    mountainId: 1,
    type: 'insect',
    habitat: 'Hutan karst dataran rendah, sekitar air terjun',
    hotspots: [
      { id: 'wing', label: 'Sayap Hitam-Kuning', fact: 'Sayap kuning cerah untuk peringatan bahaya ke pemangsa!' },
      { id: 'proboscis', label: 'Belalai Panjang', fact: 'Belalai panjang untuk hisap nektar dari bunga dalam!' }
    ],
    conservationStatus: 'Dilindungi',
    funFact: 'Kupu-kupu terbesar di Indonesia dengan lebar sayap 20 cm!'
  },
  {
    id: 2,
    name: 'Monyet Hitam Sulawesi',
    scientificName: 'Macaca maura',
    mountainId: 1,
    type: 'mammal',
    habitat: 'Hutan karst, gua, dekat sumber air',
    hotspots: [
      { id: 'tail', label: 'Ekor Pendek', fact: 'Ekor sangat pendek, beda dengan monyet lain!' },
      { id: 'cheeks', label: 'Kantung Pipi', fact: 'Kantung pipi untuk simpan makanan sementara!' }
    ],
    conservationStatus: 'Terancam (Endangered)',
    funFact: 'Hidup berkelompok hingga 50 ekor dan suka mandi di air terjun!'
  },
  {
    id: 3,
    name: 'Tarsius Spektral',
    scientificName: 'Tarsius fuscus',
    mountainId: 2,
    type: 'mammal',
    habitat: 'Hutan pinus, semak bambu, aktif malam',
    hotspots: [
      { id: 'eyes', label: 'Mata Besar', fact: 'Mata terbesar dari semua mamalia dibanding ukuran tubuh!' },
      { id: 'fingers', label: 'Jari Panjang', fact: 'Jari panjang dengan bantalan lengket untuk panjat pohon!' }
    ],
    conservationStatus: 'Rentan (Vulnerable)',
    funFact: 'Kepala bisa putar 180 derajat seperti burung hantu!'
  },
  {
    id: 4,
    name: 'Kuskus Beruang Sulawesi',
    scientificName: 'Ailurops ursinus',
    mountainId: 2,
    type: 'mammal',
    habitat: 'Hutan pinus pegunungan, kanopi pohon',
    hotspots: [
      { id: 'tail', label: 'Ekor Prenensil', fact: 'Ekor kuat bisa pegang dahan seperti tangan kelima!' },
      { id: 'nose', label: 'Hidung Merah Muda', fact: 'Hidung merah muda untuk cium bau daun favorit!' }
    ],
    conservationStatus: 'Rentan (Vulnerable)',
    funFact: 'Herbivora nokturnal yang tidur memeluk dahan sepanjang siang!'
  },
  {
    id: 5,
    name: 'Julang Sulawesi',
    scientificName: 'Rhyticeros cassidix',
    mountainId: 3,
    type: 'bird',
    habitat: 'Hutan hujan pegunungan, pohon buah tinggi',
    hotspots: [
      { id: 'casque', label: 'Tanduk Kepala', fact: 'Tanduk besar di kepala untuk amplifikasi suara panggilan!' },
      { id: 'feathers', label: 'Bulu Hitam Mengkilap', fact: 'Bulu hitam mengkilap dengan ekor putih kontras!' }
    ],
    conservationStatus: 'Rentan (Vulnerable)',
    funFact: 'Monogami seumur hidup dan sarang di lubang pohon tinggi!'
  },
  {
    id: 6,
    name: 'Musang Sulawesi',
    scientificName: 'Macrogalidia musschenbroekii',
    mountainId: 3,
    type: 'mammal',
    habitat: 'Hutan hujan pegunungan, aktif malam',
    hotspots: [
      { id: 'tail', label: 'Ekor Panjang', fact: 'Ekor panjang untuk keseimbangan saat panjat pohon!' },
      { id: 'teeth', label: 'Gigi Tajam', fact: 'Gigi tajam untuk makan serangga, cacing, dan buah!' }
    ],
    conservationStatus: 'Rentan (Vulnerable)',
    funFact: 'Sangat jarang terlihat, aktif sendirian di malam hari!'
  },
  {
    id: 7,
    name: 'Elang Sulawesi',
    scientificName: 'Nisaetus lanceolatus',
    mountainId: 4,
    type: 'bird',
    habitat: 'Hutan karst, tebing tinggi, lembah terbuka',
    hotspots: [
      { id: 'talons', label: 'Cakar Kuat', fact: 'Cakar tajam dan kuat untuk tangkap mangsa!' },
      { id: 'crest', label: 'Jambul Kepala', fact: 'Jambul hitam di kepala berdiri saat waspada!' }
    ],
    conservationStatus: 'Rentan (Vulnerable)',
    funFact: 'Pemangsa puncak yang berburu tupai, tikus, dan burung kecil!'
  },
  {
    id: 8,
    name: 'Rusa Timor Sulawesi',
    scientificName: 'Rusa timorensis',
    mountainId: 4,
    type: 'mammal',
    habitat: 'Hutan terbuka, padang rumput, lembah',
    hotspots: [
      { id: 'antlers', label: 'Tanduk Bercabang', fact: 'Tanduk bercabang tiga pada rusa jantan dewasa!' },
      { id: 'hooves', label: 'Kuku Belah', fact: 'Kuku belah untuk jalan di medan berbatu dan licin!' }
    ],
    conservationStatus: 'Rentan (Vulnerable)',
    funFact: 'Aktif senja dan fajar, hidup berkelompok dipimpin betina dewasa!'
  },
  {
    id: 9,
    name: 'Anoa Pegunungan',
    scientificName: 'Bubalus quarlesi',
    mountainId: 5,
    type: 'mammal',
    habitat: 'Hutan lumut pegunungan tinggi, dekat sumber air',
    hotspots: [
      { id: 'horns', label: 'Tanduk Lurus', fact: 'Tanduk lurus pendek, beda dengan anoa dataran rendah!' },
      { id: 'coat', label: 'Bulu Tebal', fact: 'Bulu coklat tebal untuk tahan dingin di ketinggian!' }
    ],
    conservationStatus: 'Terancam Kritis (Critically Endangered)',
    funFact: 'Sapi liar terkecil di dunia, endemik Sulawesi, sangat pemalu!'
  },
  {
    id: 10,
    name: 'Babirusa Sulawesi',
    scientificName: 'Babyrousa celebensis',
    mountainId: 5,
    type: 'mammal',
    habitat: 'Hutan lumut, dekat sungai pegunungan',
    hotspots: [
      { id: 'tusks', label: 'Taring Melengkung', fact: 'Taring atas tumbuh menembus moncong dan melengkung ke belakang!' },
      { id: 'skin', label: 'Kulit Abu-Abu', fact: 'Kulit abu-abu nyaris tanpa bulu, suka berkubang lumpur!' }
    ],
    conservationStatus: 'Terancam (Endangered)',
    funFact: 'Nama berarti "babi-rusa", taring bisa tumbuh sampai tembus tengkorak!'
  }
];

const PACKAGES = [
  {
    id: 'free',
    name: 'Ekspedisi Pemula',
    subtitle: 'Gratis Selamanya',
    price: 0,
    priceLabel: 'Rp0',
    duration: 'Unlimited',
    mountains: [1],
    features: [
      'Akses Gunung Bulusaraung (1.353 mdpl)',
      '2 satwa endemik: Kupu-Kupu Raja & Monyet Hitam',
      '2 tantangan survival hutan',
      'Kuis bahasa Makassar dasar',
      'Lencana digital: Penjelajah Karst',
      'Paspor digital: 2 spesies'
    ],
    cta: 'Aktifkan Gratis',
    popular: false
  },
  {
    id: 'semester',
    name: 'Full 5 Gunung - Pass Semester',
    subtitle: 'Paling Populer',
    price: 99000,
    priceLabel: 'Rp99.000',
    duration: '6 Bulan (1 Semester)',
    mountains: [1, 2, 3, 4, 5],
    features: [
      'Akses ke semua 5 gunung (Bulusaraung s/d Latimojong)',
      '10 satwa endemik Sulawesi Selatan',
      '10 tantangan survival progresif',
      '5 kuis bahasa: Makassar, Bugis, Duri, Toraja',
      '5 lencana puncak digital',
      'Paspor digital lengkap: 10 spesies',
      'Voucher diskon 10% kunjungan Bantimurung/Malino',
      'Sertifikat ekspedisi digital'
    ],
    cta: 'Beli Sekarang',
    popular: true
  },
  {
    id: 'monthly',
    name: 'Pass Keluarga Bulanan',
    subtitle: 'Fleksibel',
    price: 29000,
    priceLabel: 'Rp29.000',
    duration: 'Per Bulan',
    mountains: [1, 2, 3, 4, 5],
    features: [
      'Akses ke semua 5 gunung',
      '10 satwa endemik Sulawesi Selatan',
      'Semua fitur ekspedisi',
      'Hingga 3 profil anak',
      'Perpanjang otomatis (bisa batal kapan saja)'
    ],
    cta: 'Langganan',
    popular: false
  },
  {
    id: 'school',
    name: 'Lisensi Sekolah BOS',
    subtitle: 'B2B untuk SD',
    price: 1500000,
    priceLabel: 'Rp1.500.000 - Rp3.500.000',
    duration: 'Per Tahun (hingga 300 siswa)',
    mountains: [1, 2, 3, 4, 5],
    features: [
      'Dashboard guru: monitor progres IPAS & P5',
      'Mode Proyektor Kelas (uji coba 14 hari)',
      'Hingga 300 akun siswa',
      'Laporan ekspedisi digital per kelas',
      'Integrasi Kurikulum Merdeka',
      'Dukungan teknis prioritas'
    ],
    cta: 'Hubungi Kami',
    popular: false
  },
  {
    id: 'csr',
    name: 'Sponsorship Rute Gunung B2G/CSR',
    subtitle: 'Kolaborasi Dampak',
    price: 25000000,
    priceLabel: 'Rp25 Juta - Rp75 Juta',
    duration: 'Per Rute Gunung (3-5 Tahun)',
    mountains: [1, 2, 3, 4, 5],
    features: [
      'Sponsorship 1 rute ekspedisi gunung',
      'Logo mitra di halaman rute',
      'Laporan dampak tahunan: jumlah siswa terlayani',
      'Co-branding voucher eco-tourism',
      'Press release kolaborasi konservasi',
      'Beasiswa akses untuk 1.000-5.000 siswa dari keluarga prasejahtera'
    ],
    cta: 'Ajukan Proposal',
    popular: false
  }
];

const FIELD_NOTES = [
  {
    id: 1,
    title: 'Taman Wisata Alam Bantimurung: Kerajaan Kupu-Kupu',
    date: '2026-11-15',
    author: 'Tim Ekspedisi Latimojong',
    image: 'karst-waterfall',
    summary: 'Bantimurung punya lebih dari 250 spesies kupu-kupu! Alfred Russel Wallace, naturalis Inggris, menjulukinya "The Kingdom of Butterfly" tahun 1857.',
    content: 'Di kaki Gunung Bulusaraung, kawasan karst Maros-Pangkep menyimpan keanekaragaman kupu-kupu tertinggi di Indonesia. Air terjun Bantimurung menjadi habitat Kupu-Kupu Raja (Troides helena) yang dilindungi. Gua-gua karst di sekitarnya juga jadi rumah kelelawar dan walet.'
  },
  {
    id: 2,
    title: 'Hutan Pinus Malino: Kabut Dingin di Ketinggian',
    date: '2026-11-20',
    author: 'Tim Ekspedisi Latimojong',
    image: 'pine-mist',
    summary: 'Hutan pinus Malino di kaki Bawakaraeng berada di ketinggian 1.200-1.500 mdpl. Suhu bisa turun hingga 15°C, sempurna untuk habitat Tarsius malam!',
    content: 'Tarsius Spektral (Tarsius fuscus) adalah primata terkecil di dunia dengan mata sebesar tubuhnya. Aktif berburu serangga di malam hari. Jangan pakai senter terang karena mata mereka sangat sensitif!'
  },
  {
    id: 3,
    title: 'Upacara Mappalili: Menjaga Harmoni Alam',
    date: '2026-11-25',
    author: 'Tim Ekspedisi Latimojong',
    image: 'mappalili-ritual',
    summary: 'Mappalili adalah ritual syukur panen tradisional Bugis-Makassar. Dilakukan sebelum tanam padi sebagai bentuk menghormati Dewi Sri dan alam.',
    content: 'Di lereng Gunung Lompobattang, petani masih menjalankan Mappalili. Ritual ini mengajarkan kita pentingnya menjaga keseimbangan alam—tidak mengambil lebih dari yang kita butuhkan.'
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Aisyah Putri, Kelas 4 SD',
    school: 'SD Negeri 123 Makassar',
    avatar: 'student-girl',
    rating: 5,
    text: 'Seru banget! Aku belajar banyak soal kupu-kupu dan monyet Sulawesi. Sekarang aku pengen banget ke Bantimurung beneran!',
    badge: 'Penjelajah Karst',
    note: '(Konten demo, bukan testimoni terverifikasi)'
  },
  {
    id: 2,
    name: 'Ibu Nurhayati, Orang Tua Siswa',
    school: 'Orang tua dari Muhammad Rizki (Kelas 3)',
    avatar: 'parent',
    rating: 5,
    text: 'Platform ini bagus untuk pembelajaran IPAS anak saya. Dia jadi lebih tertarik belajar alam dan budaya lokal dibanding main game.',
    badge: 'Orang Tua',
    note: '(Konten demo, bukan testimoni terverifikasi)'
  },
  {
    id: 3,
    name: 'Pak Ahmad, Guru IPAS',
    school: 'SD Inpres Malino, Gowa',
    avatar: 'teacher',
    rating: 5,
    text: 'Sangat membantu untuk integrasi Kurikulum Merdeka! Mode Proyektor Kelas memudahkan saya mengajar ekspedisi digital bareng-bareng.',
    badge: 'Guru Mitra',
    note: '(Konten demo, bukan testimoni terverifikasi)'
  }
];

// Export for other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MOUNTAINS, ANIMALS, PACKAGES, FIELD_NOTES, TESTIMONIALS };
}
