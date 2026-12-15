/**
 * Latimojong Academy — Core Curriculum, Packages, Stories & Custom SVG Assets
 * Pure client-side demonstration data + localStorage persistence helpers.
 */
(function (global) {
  'use strict';

  const STORAGE_KEYS = {
    USERS: 'latimojong_demo_users_v1',
    CURRENT_USER: 'latimojong_current_user_v1',
    PACKAGES: 'latimojong_packages_v1',
    STORIES: 'latimojong_stories_v1',
    LOGS: 'latimojong_purchase_logs_v1',
    ADMIN_SESSION: 'latimojong_admin_session_v1',
    SPONSOR_INQUIRIES: 'latimojong_sponsor_inquiries_v1'
  };

  const GRADE_PHASES = {
    A: {
      id: 'A',
      label: 'Fase A (Kelas 1–2 SD)',
      short: 'Fase A • Kelas 1–2',
      age: '6–8 tahun',
      ipasFocus: 'Mengenal wujud alam, sapaan adat dasar, dan ciri tubuh satwa endemik.'
    },
    B: {
      id: 'B',
      label: 'Fase B (Kelas 3–4 SD)',
      short: 'Fase B • Kelas 3–4',
      age: '8–10 tahun',
      ipasFocus: 'Menghubungkan peran hutan, sungai karst, dan tradisi lokal dalam menjaga ekosistem.'
    },
    C: {
      id: 'C',
      label: 'Fase C (Kelas 5–6 SD)',
      short: 'Fase C • Kelas 5–6',
      age: '10–12 tahun',
      ipasFocus: 'Analisis keseimbangan ekosistem pegunungan, konservasi cagar alam, dan navigasi aman.'
    }
  };

  const MOUNTAINS = [
    {
      id: 'bulusaraung',
      order: 1,
      name: 'Gunung Bulusaraung',
      elevation: '1.353 mdpl',
      elevationNum: 1353,
      region: 'Maros–Pangkep',
      gradeRec: 'Kelas 1–2 (Fase A)',
      tier: 'free',
      basecamp: 'Desa Tompobulu',
      language: 'Bahasa Makassar',
      reserve: 'Cagar Alam Bantimurung & Karaenta (Karst)',
      tagline: 'Gerbang Karst, Mata Air Jernih & Kupu-Kupu Raja',
      sentence: "Tabe', baji'-baji' ki' lampa ri Bulu' untu' jagai je'ne' na olo'-olo'.",
      sentenceMeaning: "Permisi, baik-baik ki' berjalan di gunung untuk menjaga air dan satwa.",
      wordChips: ["Tabe',", "baji'-baji'", "ki'", "lampa", "ri Bulu'", "untu'", "jagai je'ne'", "na olo'-olo'."],
      languageTakeaway: "Aku Tahu! Mengucap 'Tabe'' saat memasuki hutan Tompobulu mengajarkan kita menghormati alam dan warga setempat.",
      o2o: {
        partner: 'Taman Nasional Bantimurung–Bulusaraung',
        discount: 'Diskon 10% Tiket Keluarga',
        codePrefix: 'LTM-BTM',
        commissionNote: 'Komisi afiliasi ekowisata 8% untuk mitra taman alam'
      },
      survivalByPhase: {
        A: {
          title: 'Menyeberang Sungai Karst & Cari Air Bersih',
          prompt: 'Kamu harus menyeberangi sungai karst Bantimurung yang berbatu dan butuh air minum bersih. Langkah aman mana yang dipilih?',
          options: [
            { text: 'Injak batu datar yang kering & minum air dari batang rotan bersih', correct: true },
            { text: 'Melompat cepat di atas batu berlumut hijau yang licin', correct: false },
            { text: 'Minum air keruh di genangan tanah tanpa disaring', correct: false }
          ],
          hint: 'Petunjuk: Batu berlumut sangat licin! Pilih batu datar kering dan manfaatkan batang rotan alami.',
          takeaway: 'Aku Tahu! Hutan karst menyimpan air bersih di dalam tanaman rotan jika hutannya terus dijaga.'
        },
        B: {
          title: 'Navigasi Batu Karst & Sumber Air Hutan Karaenta',
          prompt: 'Di jalur Cagar Alam Karaenta, aliran sungai karst memotong jalan setapak sementara botol air menipis. Apa keputusan terbaikmu?',
          options: [
            { text: 'Uji pijakan batu kapur stabil satu per satu lalu sadap air tetesan batang rotan tua', correct: true },
            { text: 'Menerobos arus sungai deras sambil membawa tas berat di satu tangan', correct: false },
            { text: 'Memetik semua daun muda di tebing karst agar cepat kering', correct: false }
          ],
          hint: 'Petunjuk: Pijakan tiga titik di batu kapur kering menjaga keseimbangan, dan rotan menyimpan air murni.',
          takeaway: 'Aku Tahu! Hutan karst Maros-Pangkep bertindak seperti spons raksasa yang menjaga sungai tetap mengalir.'
        },
        C: {
          title: 'Konservasi Karst & Teknik Survival Batang Rotan',
          prompt: 'Sebagai ketua regu di Bulusaraung, kamu melihat jalur sungai licin dan tanda kekeringan kecil di pos bawah. Kombinasi aksi yang tepat adalah...',
          options: [
            { text: 'Lakukan stepping-stone di batu karst kering, panen air rotan secukupnya tanpa merusak akar, dan catat debit air', correct: true },
            { text: 'Tebang pohon besar di tepi sungai untuk membuat jembatan darurat', correct: false },
            { text: 'Tinggalkan botol plastik di tepi sumber air sebagai penanda arah', correct: false }
          ],
          hint: 'Petunjuk: Jangan menebang pohon atau meninggalkan sampah di Cagar Alam—gunakan teknik tap rotan berkelanjutan.',
          takeaway: 'Aku Tahu! Menjaga tutupan akar pohon di kawasan karst mencegah kekeringan bagi warga Tompobulu dan satwa.'
        }
      },
      animals: [
        {
          id: 'raja-butterfly',
          name: 'Kupu-Kupu Raja',
          latin: 'Troides helena',
          badge: 'Penyerbuk Emas Bantimurung',
          summary: 'Kupu-kupu bersayap lebar hitam dan emas keemasan yang hidup di lembah karst Bantimurung.',
          hotspots: [
            {
              id: 'wings',
              x: 36,
              y: 44,
              title: 'Sayap Hitam-Emas Lebar',
              fact: 'Pola hitam beludru dan kuning emasnya memantulkan cahaya matahari sekaligus menandai kupu-kupu sehat di hutan lembap.',
              takeaway: 'Aku Tahu! Kupu-kupu Raja hanya mau bertelur di hutan yang bersih dan punya tanaman inang sehat.'
            },
            {
              id: 'antennae',
              x: 50,
              y: 22,
              title: 'Antena Pencium Nektar',
              fact: 'Sepasang antena peka di kepalanya mencium aroma bunga hutan dari jarak puluhan meter.',
              takeaway: 'Aku Tahu! Saat mencari nektar, Kupu-kupu Raja membantu penyerbukan bunga hutan.'
            },
            {
              id: 'proboscis',
              x: 56,
              y: 34,
              title: 'Belalai Isap (Proboscis)',
              fact: 'Belalai tipis yang menggulung seperti sedotan dipakai untuk mengisap nektar dan mineral dari tepi sungai jernih.',
              takeaway: 'Aku Tahu! Sungai karst yang bersih memberi mineral penting bagi kupu-kupu Bantimurung.'
            }
          ]
        },
        {
          id: 'black-macaque',
          name: 'Monyet Hitam Sulawesi (Dare)',
          latin: 'Macaca maura',
          badge: 'Penebar Benih Cagar Alam Karaenta',
          summary: 'Primata endemik Sulawesi Selatan berbulu hitam pekat, berekor sangat pendek, dan hidup berkelompok di hutan karst.',
          hotspots: [
            {
              id: 'fur',
              x: 42,
              y: 36,
              title: 'Bulu Hitam Pekat',
              fact: 'Bulu gelapnya membantu menyamar di antara bayangan gua dan kanopi hutan karst Karaenta.',
              takeaway: 'Aku Tahu! Monyet Dare menjaga regenerasi hutan dengan menyebarkan biji buah yang mereka makan.'
            },
            {
              id: 'tail',
              x: 72,
              y: 52,
              title: 'Ekor Pendek',
              fact: 'Berbeda dari monyet berekor panjang, ekor Macaca maura sangat pendek (sekitar 3–4 cm) karena sering berjalan di batu karst.',
              takeaway: 'Aku Tahu! Ekor pendek menjadi ciri khas Monyet Hitam Sulawesi yang mudah dikenali anak-anak.'
            },
            {
              id: 'callosity',
              x: 68,
              y: 62,
              title: 'Bantalan Duduk Merah Muda',
              fact: 'Bantalan kulit berwarna merah muda di bagian belakang tubuhnya membuat Dare nyaman duduk di tebing batu kapur yang keras.',
              takeaway: 'Aku Tahu! Bentuk tubuh Monyet Dare beradaptasi sempurna dengan tebing karst Sulawesi Selatan.'
            }
          ]
        }
      ]
    },
    {
      id: 'bawakaraeng',
      order: 2,
      name: 'Gunung Bawakaraeng',
      elevation: '2.830 mdpl',
      elevationNum: 2830,
      region: 'Gowa',
      gradeRec: 'Kelas 2–3 (Fase A–B)',
      tier: 'paid',
      basecamp: 'Desa Lembanna, Malino',
      language: 'Bahasa Makassar / Dialek Konjo',
      reserve: 'Hutan Pinus & Punggungan Berkabut',
      tagline: 'Navigasi Kabut Pinus & Satwa Nokturnal Malam',
      sentence: "Tabe', nampa ni rammang na bosi, teaki' luppai jagai kaju ri Bulu'.",
      sentenceMeaning: "Permisi, sudah turun kabut dan hujan, jangan lupa menjaga pepohonan di gunung.",
      wordChips: ["Tabe',", "nampa ni", "rammang", "na bosi,", "teaki'", "luppai", "jagai kaju", "ri Bulu'."],
      languageTakeaway: "Aku Tahu! Pepohonan pinus dan hutan gunung menahan air hujan agar tidak longsor ke desa Lembanna.",
      o2o: {
        partner: 'Kawasan Wisata Alam Malino Pine Forest',
        discount: 'Diskon 10% Tiket Masuk & Camping Keluarga',
        codePrefix: 'LTM-MLN',
        commissionNote: 'Komisi afiliasi ekowisata 8% untuk mitra wisata Malino'
      },
      survivalByPhase: {
        A: {
          title: 'Berjalan di Kabut Hutan Pinus',
          prompt: 'Kabut putih tebal tiba-tiba turun di jalur Lembanna! Apa alat dan cara terbaik supaya regu tidak tersesat?',
          options: [
            { text: 'Nyalakan lampu kepala (headlamp) & ikuti pita penanda jalur resmi bersama teman', correct: true },
            { text: 'Berlari cepat sendirian keluar dari jalur pinus', correct: false },
            { text: 'Mematikan semua senter supaya lebih hemat baterai di kabut gelap', correct: false }
          ],
          hint: 'Petunjuk: Jangan pernah berpencar saat berkabut! Nyalakan headlamp dan perhatikan penanda jalur.',
          takeaway: 'Aku Tahu! Headlamp dan penanda jalur membuat pendaki tetap aman tanpa merusak pohon untuk membuat tanda.'
        },
        B: {
          title: 'Navigasi Headlamp & Penanda Jalur Berkabut',
          prompt: 'Jarak pandang di punggungan Bawakaraeng tinggal 5 meter akibat kabut dan gerimis. Bagaimana timmu bergerak aman?',
          options: [
            { text: 'Atur cahaya headlamp arah ke bawah, jaga jarak pandang antar-teman, dan verifikasi penanda jalur di pohon', correct: true },
            { text: 'Sorotkan senter tepat ke mata teman di depan agar terlihat', correct: false },
            { text: 'Membuat jalur pintas menuruni jurang tanpa melihat peta jalur', correct: false }
          ],
          hint: 'Petunjuk: Sinar headlamp yang diarahkan ke tanah menembus kabut lebih baik dan mencegah silau.',
          takeaway: 'Aku Tahu! Mengikuti jalur resmi menjaga akar pohon pinus tetap kuat menahan tanah gunung.'
        },
        C: {
          title: 'Manajemen Risiko Kabut & Konservasi Punggungan',
          prompt: 'Suhu menurun dan kabut menutup persimpangan pos Bawakaraeng. Apa protokol navigasi ramah alam yang paling tepat?',
          options: [
            { text: 'Hentikan langkah sejenak, nyalakan headlamp mode kabut, cek pita penanda resmi, dan pastikan tak ada anggota tertinggal', correct: true },
            { text: 'Kupas kulit pohon pinus dengan pisau untuk membuat panah penunjuk arah', correct: false },
            { text: 'Menyalakan api unggun besar di dekat akar pinus kering saat kabut', correct: false }
          ],
          hint: 'Petunjuk: Melukai kulit pohon pinus bisa mematikan pohon dan membakar serasah memicu kebakaran hutan.',
          takeaway: 'Aku Tahu! Disiplin mengikuti penanda jalur melindungi hutan dari erosi dan menjaga keselamatan seluruh regu.'
        }
      },
      animals: [
        {
          id: 'spectral-tarsier',
          name: 'Tarsius Spektral',
          latin: 'Tarsius fuscus',
          badge: 'Penjaga Malam Hutan Sulawesi',
          summary: 'Primata mungil sebesar genggaman tangan yang aktif di malam hari dan setia pada satu pasangan.',
          hotspots: [
            {
              id: 'eyes',
              x: 42,
              y: 35,
              title: 'Mata Malam Raksasa',
              fact: 'Satu bola mata Tarsius hampir sebesar otaknya, membantunya melihat serangga di gelapnya hutan malam tanpa cahaya.',
              takeaway: 'Aku Tahu! Tarsius adalah pemakan serangga alami yang menjaga keseimbangan populasi hama hutan.'
            },
            {
              id: 'fingers',
              x: 45,
              y: 65,
              title: 'Jari Panjang Pelompat',
              fact: 'Ujung jarinya dilengkapi bantalan lengket khusus untuk mencengkeram batang bambu dan ranting saat melompat jauh.',
              takeaway: 'Aku Tahu! Melompat dari ranting ke ranting membantu Tarsius menghindari pemangsa di lantai hutan.'
            },
            {
              id: 'ears',
              x: 62,
              y: 26,
              title: 'Telinga Radar Berputar',
              fact: 'Telinganya dapat bergerak mandiri seperti radar untuk menangkap suara kepakan sayap serangga malam.',
              takeaway: 'Aku Tahu! Suara bising berlebihan di hutan dapat mengganggu kemampuan berburu Tarsius.'
            }
          ]
        },
        {
          id: 'bear-cuscus',
          name: 'Kuskus Beruang Sulawesi',
          latin: 'Ailurops ursinus',
          badge: 'Marsupial Pemakan Daun Kanopi',
          summary: 'Hewan berkantung (marsupial) berbulu cokelat tebal yang bergerak tenang di pucuk pohon hutan Sulawesi.',
          hotspots: [
            {
              id: 'fur',
              x: 46,
              y: 44,
              title: 'Bulu Cokelat Tebal',
              fact: 'Mantel bulu lebatnya melindungi tubuh Kuskus dari udara dingin pegunungan Bawakaraeng yang berkabut.',
              takeaway: 'Aku Tahu! Kuskus Beruang butuh kanopi pohon yang rapat agar bisa berpindah tanpa turun ke tanah.'
            },
            {
              id: 'tail',
              x: 78,
              y: 54,
              title: 'Ekor Pemegang (Prehensile)',
              fact: 'Ekornya yang panjang dan berujung tanpa bulu bekerja seperti tangan kelima untuk melilit ranting dengan kuat.',
              takeaway: 'Aku Tahu! Ekor prehensile membuat Kuskus aman saat meraih daun muda di ujung dahan tinggi.'
            },
            {
              id: 'claws',
              x: 34,
              y: 66,
              title: 'Kuku Pemanjat Melengkung',
              fact: 'Dua jari pertama pada kaki depannya saling berhadapan untuk menggenggam kulit kayu pinus dan pohon hutan.',
              takeaway: 'Aku Tahu! Menebang pohon tinggi akan memutus jembatan alami Kuskus Beruang di atas kanopi.'
            }
          ]
        }
      ]
    },
    {
      id: 'lompobattang',
      order: 3,
      name: 'Gunung Lompobattang',
      elevation: '2.874 mdpl',
      elevationNum: 2874,
      region: 'Gowa–Bantaeng',
      gradeRec: 'Kelas 3–4 (Fase B)',
      tier: 'paid',
      basecamp: 'Desa Lengkese',
      language: 'Bahasa Bugis & Makassar',
      reserve: 'Hutan Hujan Pegunungan & TWA Malino',
      tagline: 'Ritme Adat Mappalili, Akar Raksasa & Rangkong Sulawesi',
      sentence: "Salama' ki' pole ri ale', tapakalebbi uai na Mappalili untu' alamta.",
      sentenceMeaning: "Selamat datang di hutan, mari kita muliakan air dan tradisi Mappalili untuk alam kita.",
      wordChips: ["Salama' ki'", "pole", "ri ale',", "tapakalebbi", "uai", "na Mappalili", "untu'", "alamta."],
      languageTakeaway: "Aku Tahu! Tradisi Mappalili menandai keselarasan jadwal tanam padi warga desa dengan musim hujan dari hutan gunung.",
      o2o: {
        partner: 'TWA Malino & Ekowisata Lengkese',
        discount: 'Diskon 8% Paket Eduwisata Keluarga',
        codePrefix: 'LTM-LMP',
        commissionNote: 'Komisi afiliasi ekowisata 7% mendukung pemandu lokal Lengkese'
      },
      survivalByPhase: {
        A: {
          title: 'Ritme Genderang Mappalili & Memanjat Akar Pohon',
          prompt: 'Saat melewati akar pohon besar yang curam di Lompobattang, bagaimana cara mendaki yang aman dan kompak?',
          options: [
            { text: 'Pegang tali bantu dengan dua tangan & melangkah mengikuti aba-aba irama regu', correct: true },
            { text: 'Menarik akar tanaman kecil yang rapuh sambil berlari', correct: false },
            { text: 'Saling mendorong teman agar cepat sampai di atas', correct: false }
          ],
          hint: 'Petunjuk: Gunakan tali bantu dan bergerak kompak satu irama seperti ketukan genderang Mappalili!',
          takeaway: 'Aku Tahu! Kompak menjaga irama langkah membuat seluruh anggota tim selamat di tanjakan curam.'
        },
        B: {
          title: 'Sinkronisasi Ritme Mappalili & Tali Akar Curam',
          prompt: 'Di jalur hutan hujan Lengkese, akar pohon basah menanjak curam. Bagaimana kombinasi ritme dan teknik tali yang tepat?',
          options: [
            { text: 'Gunakan tali pengaman di jalur resmi, pijak akar tebal yang kokoh, dan samakan napas lewat ketukan ritme Mappalili', correct: true },
            { text: 'Lepas tali pengaman supaya tangan bebas memetik anggrek hutan', correct: false },
            { text: 'Memotong akar pohon yang melintang di jalur pendakian', correct: false }
          ],
          hint: 'Petunjuk: Akar pohon menahan air hujan bagi sawah di hilir; panjat menggunakan tali bantu tanpa memotong akar.',
          takeaway: 'Aku Tahu! Akar hutan hujan Lompobattang menjaga pasokan air bagi upacara tanam padi Mappalili.'
        },
        C: {
          title: 'Harmoni Ekosistem Air-Hutan & Teknik Tali Lengkese',
          prompt: 'Mengapa tradisi Mappalili di Desa Lengkese sangat bergantung pada kelestarian hutan hujan Gunung Lompobattang?',
          options: [
            { text: 'Hutan hujan mengatur aliran air irigasi sawah sepanjang tahun; saat mendaki kita menjaga akar dengan tali bantu resmi', correct: true },
            { text: 'Karena kayu hutan hujan harus ditebang semua untuk membuat alat musik panen', correct: false },
            { text: 'Karena hutan hujan mencegah turunnya hujan ke lembah Gowa-Bantaeng', correct: false }
          ],
          hint: 'Petunjuk: Pikirkan peran hutan hujan pegunungan sebagai pengatur siklus air pertanian.',
          takeaway: 'Aku Tahu! Kelestarian hutan pegunungan memastikan air irigasi mengalir teratur untuk ketahanan pangan warga.'
        }
      },
      animals: [
        {
          id: 'knobbed-hornbill',
          name: 'Rangkong Julang Sulawesi (Alo)',
          latin: 'Rhyticeros cassidix',
          badge: 'Petani Penebar Biji Hutan Terbesar',
          summary: 'Burung ikonik Sulawesi berukuran besar dengan paruh kuning, balung merah, dan kantung leher biru cerah.',
          hotspots: [
            {
              id: 'bill',
              x: 34,
              y: 38,
              title: 'Paruh Kuning Besar',
              fact: 'Paruh panjang berwarna kuning gading dipakai untuk memetik buah ara hutan dan menelannya utuh lalu menebarkan bijinya jauh.',
              takeaway: 'Aku Tahu! Satu burung Rangkong mampu menanam kembali ratusan pohon buah hutan setiap tahun!'
            },
            {
              id: 'casque',
              x: 42,
              y: 23,
              title: 'Balung Merah (Casque)',
              fact: 'Mahkota merah berongga di atas paruhnya memperkeras suara kepakan dan panggilan di antara kabut hutan tinggi.',
              takeaway: 'Aku Tahu! Rangkong Sulawesi bersarang di lubang pohon tua raksasa yang usianya puluhan tahun.'
            },
            {
              id: 'throat',
              x: 46,
              y: 48,
              title: 'Kantung Leher Biru',
              fact: 'Kantung kulit berwarna biru cerah di tenggorokan berguna untuk menyimpan buah sementara sebelum dibawa ke sarang.',
              takeaway: 'Aku Tahu! Melindungi pohon tua berlubang berarti melindungi rumah keluarga Rangkong Julang.'
            }
          ]
        },
        {
          id: 'palm-civet',
          name: 'Musang Sulawesi',
          latin: 'Macrogalidia musschenbroekii',
          badge: 'Karnivora Pemanjat Hutan Asli',
          summary: 'Musang endemik terbesar di Sulawesi yang pemalu, memiliki bulu cokelat berbintik dan ekor bercincin.',
          hotspots: [
            {
              id: 'coat',
              x: 48,
              y: 48,
              title: 'Bulu Cokelat Berbintik',
              fact: 'Bulu cokelat hangat dengan bintik samar menyamarkan tubuhnya di batang pohon yang ditumbuhi lumut dan pakis.',
              takeaway: 'Aku Tahu! Musang Sulawesi aktif saat senja dan malam untuk menjaga keseimbangan tikus hutan dan buah.'
            },
            {
              id: 'tail',
              x: 76,
              y: 44,
              title: 'Ekor Bercincin Gelap-Terang',
              fact: 'Pola cincin pada ekornya yang panjang berfungsi sebagai penyeimbang tubuh ketika berlari di atas dahan pohon.',
              takeaway: 'Aku Tahu! Hewan pemalu ini menjauhi kebisingan dan membutuhkan hutan primer yang utuh.'
            },
            {
              id: 'whiskers',
              x: 24,
              y: 40,
              title: 'Kumis Sensor Malam',
              fact: 'Kumis panjang di moncongnya peka mendeteksi ranting dan mangsa kecil di celah batu gunung yang gelap.',
              takeaway: 'Aku Tahu! Setiap satwa malam di Lompobattang punya sensor alami unik tanpa merusak lingkungan.'
            }
          ]
        }
      ]
    },
    {
      id: 'nona',
      order: 4,
      name: 'Gunung Nona / Bambapuang',
      elevation: '1.080 mdpl',
      elevationNum: 1080,
      region: 'Enrekang',
      gradeRec: 'Kelas 4–5 (Fase B–C)',
      tier: 'paid',
      basecamp: 'Desa Kotu / Bambapuang',
      language: 'Bahasa Duri / Massenrempulu',
      reserve: 'Tebing Karst & Transisi Lembah Sungai Saddang',
      tagline: 'Punggungan Angin Enrekang, Elang Sulawesi & Rusa Hutan',
      sentence: "Tabe', melo tongan buntu sola salu ke tajagai sola nasang.",
      sentenceMeaning: "Permisi, sungguh indah gunung dan sungai kalau kita jaga bersama-sama.",
      wordChips: ["Tabe',", "melo tongan", "buntu", "sola salu", "ke tajagai", "sola nasang."],
      languageTakeaway: "Aku Tahu! Masyarakat Enrekang menjaga gunung dan Sungai Saddang karena keduanya saling terhubung.",
      o2o: {
        partner: 'Taman Wisata Alam Bambapuang Enrekang',
        discount: 'Diskon 8% Tiket Anjungan & Edukasi Geopark',
        codePrefix: 'LTM-BMP',
        commissionNote: 'Komisi afiliasi ekowisata 8% untuk pengelola wisata Bambapuang'
      },
      survivalByPhase: {
        A: {
          title: 'Berjalan di Punggungan Tebing Karst',
          prompt: 'Angin lembah bertiup kencang di punggungan Bambapuang yang terbuka. Apa posisi dan jalur terbaik?',
          options: [
            { text: 'Tetap di tengah jalur punggungan, jangan mendekati bibir tebing karst', correct: true },
            { text: 'Berdiri di ujung batu tebing untuk berfoto sambil melompat', correct: false },
            { text: 'Melempar batu ke lembah Sungai Saddang di bawah', correct: false }
          ],
          hint: 'Petunjuk: Jauhi bibir tebing yang berangin kencang dan berjalanlah di tengah jalur aman!',
          takeaway: 'Aku Tahu! Menjaga jarak dari tepi tebing karst melindungi diri kita dan satwa yang bersarang di tebing.'
        },
        B: {
          title: 'Navigasi Punggungan & Lembah Sungai Saddang',
          prompt: 'Dari punggungan tinggi, kamu melihat transisi antara tebing karst kering dan lembah Sungai Saddang. Bagaimana cara membaca arah yang aman?',
          options: [
            { text: 'Gunakan Sungai Saddang sebagai penanda arah lembah di peta & berjalan menjauhi tepi tebing berangin', correct: true },
            { text: 'Menuruni tebing karst tegak lurus tanpa tali karena terlihat dekat ke sungai', correct: false },
            { text: 'Membakar rumput kering di punggungan supaya angin membawa asap sebagai sinyal', correct: false }
          ],
          hint: 'Petunjuk: Gunakan bentang alam seperti arah aliran sungai untuk navigasi, jangan pernah membakar rumput sabana.',
          takeaway: 'Aku Tahu! Sabana dan semak di punggungan Bambapuang mencegah tanah longsor langsung ke Sungai Saddang.'
        },
        C: {
          title: 'Analisis Bentang Alam Karst-Saddang & Koridor Satwa',
          prompt: 'Mengapa kawasan transisi tebing karst Bambapuang ke Sungai Saddang penting bagi Elang Sulawesi dan Rusa?',
          options: [
            { text: 'Tebing karst memberi titik pantau udara bagi Elang, sementara vegetasi lembah menyuplai air dan pakan bagi Rusa', correct: true },
            { text: 'Karena tebing karst harus diratakan agar Sungai Saddang bisa melebar ke gunung', correct: false },
            { text: 'Karena Elang hanya berburu di dalam gua gelap tanpa keluar ke lembah', correct: false }
          ],
          hint: 'Petunjuk: Perhatikan hubungan antara ketinggian tebing, angin termal bagi elang, dan sumber air lembah.',
          takeaway: 'Aku Tahu! Keterhubungan tebing, sabana, dan sungai membentuk satu ekosistem utuh di Enrekang.'
        }
      },
      animals: [
        {
          id: 'hawk-eagle',
          name: 'Elang Sulawesi',
          latin: 'Nisaetus lanceolatus',
          badge: 'Penguasa Angin Termal Enrekang',
          summary: 'Burung pemangsa endemik Sulawesi dengan jambul tegak khas di kepala dan sayap lebar.',
          hotspots: [
            {
              id: 'crest',
              x: 44,
              y: 20,
              title: 'Jambul Tegak di Kepala',
              fact: 'Bulu jambul yang berdiri tegak di belakang kepala menjadi ciri khas Elang Sulawesi saat waspada memantau lembah.',
              takeaway: 'Aku Tahu! Keberadaan Elang Sulawesi menandakan rantai makanan di gunung tersebut masih sehat.'
            },
            {
              id: 'wings',
              x: 68,
              y: 44,
              title: 'Sayap Lebar Penjelajah',
              fact: 'Rentang sayapnya yang lebar memanfaatkan angin panas dari Lembah Saddang untuk melayang tanpa banyak mengepak.',
              takeaway: 'Aku Tahu! Elang menghemat energi dengan menunggangi arus udara alami di atas tebing karst.'
            },
            {
              id: 'talons',
              x: 42,
              y: 74,
              title: 'Cakar Tajam Pengendali Hama',
              fact: 'Cakar kuatnya membantu mengendalikan populasi tikus dan ular di sekitar hutan perbatasan ladang warga.',
              takeaway: 'Aku Tahu! Melindungi Elang Sulawesi ikut membantu petani Enrekang menjaga keseimbangan alam.'
            }
          ]
        },
        {
          id: 'forest-deer',
          name: 'Rusa Timor Sulawesi',
          latin: 'Rusa timorensis',
          badge: 'Penjelajah Lembah & Sabana',
          summary: 'Rusa lincah dengan tanduk bercabang pada jantan dan bulu cokelat keabuan yang menyamar di rerumputan.',
          hotspots: [
            {
              id: 'antlers',
              x: 34,
              y: 22,
              title: 'Tanduk Rusa Bercabang',
              fact: 'Rusa jantan memiliki tanduk bercabang indah yang tumbuh alami setiap tahun sebagai tanda kesehatan dan pelindung diri.',
              takeaway: 'Aku Tahu! Rusa liar adalah satwa dilindungi yang hidup damai di padang rumput tepi hutan.'
            },
            {
              id: 'coat',
              x: 54,
              y: 52,
              title: 'Bulu Kamuflase Sabana',
              fact: 'Warna cokelat keabuan bulunya menyatu dengan bayangan semak dan bebatuan karst saat senja.',
              takeaway: 'Aku Tahu! Rusa membantu menjaga rumput sabana tidak terlalu lebat sehingga mengurangi risiko kebakaran alami.'
            },
            {
              id: 'ears',
              x: 44,
              y: 30,
              title: 'Telinga Peka Deteksi Bahaya',
              fact: 'Daun telinganya lebar dan bergerak cepat menangkap suara langkah dari arah lembah.',
              takeaway: 'Aku Tahu! Ketika mengamati satwa liar, pengamat harus tenang agar rusa tidak stres.'
            }
          ]
        }
      ]
    },
    {
      id: 'latimojong',
      order: 5,
      name: 'Gunung Latimojong (Buntu Rantemario)',
      elevation: '3.478 mdpl',
      elevationNum: 3478,
      region: 'Enrekang–Luwu',
      gradeRec: 'Kelas 5–6 (Fase C)',
      tier: 'paid',
      basecamp: 'Desa Karangan',
      language: 'Bahasa Duri & Toraja',
      reserve: 'Hutan Pohon Leda (Rainbow Eucalyptus) & Hutan Lumut',
      tagline: 'Atap Tertinggi Sulawesi, Pohon Leda & Rumah Anoa Pegunungan',
      sentence: "Salama' ki' kendek lako buntu Latimojong, mamali' salama' ki' duka' mengkalao.",
      sentenceMeaning: "Selamat ki' naik ke Latimojong, semoga selamat ki' juga turun.",
      wordChips: ["Salama' ki'", "kendek lako", "buntu Latimojong,", "mamali'", "salama' ki'", "duka'", "mengkalao."],
      languageTakeaway: "Aku Tahu! Doa keselamatan naik dan turun gunung mengajarkan bahwa puncak sejati adalah pulang dengan selamat tanpa merusak alam.",
      o2o: {
        partner: 'Ekowisata Basecamp Karangan & Heritage Luwu–Toraja',
        discount: 'Diskon 10% Paket Wisata Desa Adat & Basecamp',
        codePrefix: 'LTM-LTM',
        commissionNote: 'Komisi afiliasi ekowisata 10% untuk komunitas pemandu Desa Karangan'
      },
      survivalByPhase: {
        A: {
          title: 'Berteduh dari Hujan & Mengenal Pohon Leda Pelangi',
          prompt: 'Hujan dingin turun di Hutan Lumut Latimojong! Apa perlengkapan yang melindungi tubuh dan cara melangkah dekat jejak satwa?',
          options: [
            { text: 'Dirikan tenda darurat (bivak), pakai kain hangat Lipa Sabbe/jaket, dan berjalan pelan tanpa berisik', correct: true },
            { text: 'Berlari berteriak di hutan lumut sambil mengupas kulit Pohon Leda', correct: false },
            { text: 'Tidur di tanah basah tanpa atap pelindung hujan', correct: false }
          ],
          hint: 'Petunjuk: Gunakan bivak pelindung hujan, kain hangat Lipa Sabbe, dan berjalan tenang menghargai satwa!',
          takeaway: 'Aku Tahu! Bivak darurat dan kain tenun hangat melindungi tubuh dari hawa dingin puncak Sulawesi.'
        },
        B: {
          title: 'Bivak Hujan, Lipa Sabbe & Jejak Kaki Hutan Lumut',
          prompt: 'Di jalur Hutan Lumut dekat Pohon Leda, hujan gunung turun dan terlihat jejak kaki Anoa di lumpur. Apa urutan tindakan terbaik?',
          options: [
            { text: 'Pasang bivak cepat tanpa memotong pohon hidup, hangatkan diri dengan Lipa Sabbe, cek kompas, dan amati jejak dengan langkah senyap', correct: true },
            { text: 'Kejar jejak kaki Anoa sambil berteriak agar dia muncul untuk difoto', correct: false },
            { text: 'Potong dahan Pohon Leda warna-warni untuk tiang tenda', correct: false }
          ],
          hint: 'Petunjuk: Jangan potong Pohon Leda yang hidup dan jangan mengejar satwa—gunakan kompas serta langkah senyap.',
          takeaway: 'Aku Tahu! Hutan Lumut Latimojong bertindak seperti spons penyimpan air bagi seluruh sungai besar di Sulawesi Selatan.'
        },
        C: {
          title: 'Ekspedisi Puncak: Bivak, Lipa Sabbe, Kompas & Jejak Anoa',
          prompt: 'Kabut hujan menutup Hutan Lumut Latimojong (3.478 mdpl) saat tim menemukan jejak kuku ganda di dekat batang Pohon Leda (Eucalyptus deglupta). Protokol lengkap yang benar adalah...',
          options: [
            { text: 'Dirikan bivak dengan tali simpul tanpa merusak lumut/Leda, kenakan lapisan hangat Lipa Sabbe, kunci arah kompas menuju Rantemario, dan terapkan silent-walking saat melewati habitat Anoa', correct: true },
            { text: 'Bakar lumut tebal di pohon sebagai penghangat lalu tinggalkan jalur tanpa membaca kompas', correct: false },
            { text: 'Kupas kulit pelangi Pohon Leda untuk oleh-oleh lalu ikuti jejak Anoa masuk ke semak lebat', correct: false }
          ],
          hint: 'Petunjuk: Gabungkan 4 keterampilan puncak: Bivak ramah lingkungan, Lipa Sabbe penahan dingin, navigasi kompas hutan lumut, dan langkah senyap!',
          takeaway: 'Aku Tahu! Puncak Rantemario mengajarkan harmoni antara kearifan budaya lokal (Lipa Sabbe), ilmu navigasi, dan perlindungan satwa langka.'
        }
      },
      animals: [
        {
          id: 'mountain-anoa',
          name: 'Anoa Pegunungan',
          latin: 'Bubalus quarlesi',
          badge: 'Kerbau Mini Endemik Tertinggi Sulawesi',
          summary: 'Mamalia langka kebanggaan Sulawesi yang berukuran seperti kambing besar dengan tanduk lurus ke belakang.',
          hotspots: [
            {
              id: 'size',
              x: 52,
              y: 52,
              title: 'Tubuh Kerbau Mini',
              fact: 'Tingginya hanya sekitar 70 cm, memungkinkan Anoa Pegunungan menyusup lincah di bawah lebatnya akar Hutan Lumut Latimojong.',
              takeaway: 'Aku Tahu! Ukuran tubuh ringkas adalah hasil adaptasi jutaan tahun hidup di hutan pegunungan rapat.'
            },
            {
              id: 'horns',
              x: 34,
              y: 24,
              title: 'Tanduk Lurus ke Belakang',
              fact: 'Berbeda dengan kerbau sawah yang tanduknya melengkung lebar, tanduk Anoa lurus mengarah ke belakang agar tidak tersangkut ranting.',
              takeaway: 'Aku Tahu! Bentuk tanduk lurus membantu Anoa bergerak cepat melewati semak belukar lebat.'
            },
            {
              id: 'hooves',
              x: 42,
              y: 78,
              title: 'Kuku Pendaki Terjal',
              fact: 'Kuku belahnya mencengkeram tanah berlumut basah di lereng curam hingga ketinggian 3.000 meter lebih.',
              takeaway: 'Aku Tahu! Langkah senyap pendaki menjaga Anoa tidak panik dan meninggalkan wilayah mencari makannya.'
            }
          ]
        },
        {
          id: 'babirusa',
          name: 'Babirusa Sulawesi',
          latin: 'Babyrousa celebensis',
          badge: 'Satwa Purba Bertaring Melengkung',
          summary: 'Satwa unik berkulit abu-abu hampir tanpa bulu, terkenal dengan taring atas yang tumbuh menembus moncong.',
          hotspots: [
            {
              id: 'skin',
              x: 55,
              y: 50,
              title: 'Kulit Abu-Abu Halus',
              fact: 'Kulitnya berkerut abu-abu halus dan nyaris tidak berbulu, membuatnya mudah berenang menyeberangi sungai hutan atau berkubang lumpur.',
              takeaway: 'Aku Tahu! Kubangan mineral alami di hutan sangat penting bagi kesehatan kulit Babirusa.'
            },
            {
              id: 'tusks',
              x: 24,
              y: 34,
              title: 'Taring Atas Melengkung ke Atas',
              fact: 'Pada pejantan, sepasang taring atas menembus kulit moncong dan melengkung anggun ke arah dahi sebagai pelindung saat bersaing.',
              takeaway: 'Aku Tahu! Taring unik Babirusa bukan untuk menggali tanah keras, melainkan melindungi wajah dan mata.'
            },
            {
              id: 'snout',
              x: 18,
              y: 48,
              title: 'Moncong Pencium Akar',
              fact: 'Indra penciumannya yang kuat menemukan buah hutan jatuh, jamur, dan akar lunak di lantai hutan lembap.',
              takeaway: 'Aku Tahu! Menjaga lantai hutan bebas dari jerat dan sampah melindungi Babirusa dari kepunahan.'
            }
          ]
        }
      ]
    }
  ];

  const DEFAULT_PACKAGES = [
    {
      id: 'free-bulusaraung',
      name: 'Paket Pemula Gratis',
      badge: 'FREE TIER • B2P',
      priceLabel: 'Rp0',
      priceValue: 0,
      billingCycle: 'Gratis Selamanya',
      tier: 'free',
      unlockedMountains: ['bulusaraung'],
      highlight: false,
      description: 'Coba langsung Sub-Course 1 Gunung Bulusaraung & Cagar Alam Bantimurung–Karaenta tanpa kartu kredit.',
      features: [
        'Akses penuh Sub-Course 1 (Gunung Bulusaraung)',
        'Latihan Bahasa Makassar Desa Tompobulu',
        'Anatomi Interaktif Kupu-Kupu Raja & Macaca maura',
        'Laporan Belajar Mini & Voucher O2O Bantimurung 10%'
      ],
      ctaText: 'Klaim Paket Gratis'
    },
    {
      id: 'pass-5-gunung',
      name: 'Paket Ekspedisi 5 Gunung Sulsel',
      badge: 'PALING POPULER • B2P',
      priceLabel: 'Rp99.000',
      priceValue: 99000,
      billingCycle: '/ semester',
      tier: 'paid',
      unlockedMountains: ['bulusaraung', 'bawakaraeng', 'lompobattang', 'nona', 'latimojong'],
      highlight: true,
      description: 'Buka seluruh ekspedisi 5 gunung dari Bulusaraung hingga puncak tertinggi Sulawesi, Gunung Latimojong.',
      features: [
        'Semua 5 Sub-Course Gunung Sulsel (Fase A, B & C)',
        '5 Bahasa Daerah (Makassar, Konjo, Bugis, Duri, Toraja)',
        'Paspor Digital 10 Satwa Endemik Sulawesi Selatan',
        '5 Voucher Ekowisata O2O (Bantimurung, Malino, Bambapuang, Karangan)'
      ],
      ctaText: 'Buka 5 Gunung Sekarang'
    },
    {
      id: 'family-monthly',
      name: 'Langganan Bulanan Keluarga',
      badge: 'FLEKSIBEL • B2C',
      priceLabel: 'Rp29.000',
      priceValue: 29000,
      billingCycle: '/ bulan',
      tier: 'paid',
      unlockedMountains: ['bulusaraung', 'bawakaraeng', 'lompobattang', 'nona', 'latimojong'],
      highlight: false,
      description: 'Akses bulanan penuh ke seluruh 5 gunung dan Paspor Digital 10 Satwa Endemik untuk belajar santai di rumah.',
      features: [
        'Akses penuh 5 Sub-Course Gunung & misi bertahan hidup',
        'Mode Ubah Fase Kelas (Fase A/B/C) kapan saja',
        'Paspor 10 Satwa Endemik + suara pengucapan interaktif',
        'Dapat dibatalkan kapan saja lewat Gerbang Orang Tua'
      ],
      ctaText: 'Pilih Paket Bulanan'
    },
    {
      id: 'school-bos',
      name: 'Lisensi Kelas SD & Dana BOS',
      badge: 'B2B SEKOLAH • BOS READY',
      priceLabel: 'Rp1.500.000 – Rp3.500.000',
      priceValue: 1500000,
      billingCycle: '/ tahun ajaran',
      tier: 'school',
      unlockedMountains: ['bulusaraung', 'bawakaraeng', 'lompobattang', 'nona', 'latimojong'],
      highlight: false,
      description: 'Lisensi resmi sekolah dasar yang kompatibel dengan anggaran media digital BOS, lengkap dengan Mode Proyektor Kelas.',
      features: [
        'Uji Coba Gratis 14 Hari untuk Guru & Kelas',
        'Mode Proyektor Kelas (tampilan kontras tinggi & teks besar)',
        'Dasbor Penilaian Otomatis IPAS & P5 Kurikulum Merdeka',
        'Laporan progres siswa & sertifikat ekspedisi kelas'
      ],
      ctaText: 'Aktifkan Uji Coba Sekolah'
    }
  ];

  const DEFAULT_STORIES = [
    {
      id: 'story-karst-bantimurung',
      mountainId: 'bulusaraung',
      category: 'Cagar Alam & Karst',
      readTime: '2 menit baca',
      title: 'Mengapa Kupu-Kupu Raja Memilih Lembah Karst Bantimurung?',
      excerpt: 'Tebing kapur Maros–Pangkep menyimpan mata air sejuk dan bunga hutan yang disukai Troides helena.',
      body: 'Di balik tebing karst Gunung Bulusaraung, air hujan meresap perlahan melalui rongga batu kapur lalu muncul sebagai mata air jernih di Cagar Alam Bantimurung dan Karaenta. Air yang bersih menghasilkan kelembapan ideal bagi tanaman inang Kupu-Kupu Raja (Troides helena) serta menjaga buah hutan untuk kelompok Macaca maura. Melalui sapaan adat "Tabe\'" di Desa Tompobulu, siswa belajar bahwa menjaga kebersihan sungai berarti menjaga rumah ratusan kupu-kupu endemik.',
      takeaway: 'Aku Tahu! Air bersih dari bukit karst Bulusaraung menghidupi kupu-kupu dan warga sekitar sekaligus.'
    },
    {
      id: 'story-tarsier-bawakaraeng',
      mountainId: 'bawakaraeng',
      category: 'Satwa Nokturnal',
      readTime: '2 menit baca',
      title: 'Mata Raksasa Tarsius & Rahasia Kabut Pinus Bawakaraeng',
      excerpt: 'Saat kabut Malino turun, satwa malam seperti Tarsius fuscus dan Kuskus Beruang mulai berperan menjaga hutan.',
      body: 'Hutan pinus dan pegunungan berkabut di kaki Gunung Bawakaraeng (2.830 mdpl) menjadi rumah bagi Tarsius Spektral yang matanya sebesar otaknya sendiri! Bersama Kuskus Beruang Sulawesi (Ailurops ursinus) yang memakai ekor pemegang di puncak pohon, keduanya bergantung pada kanopi pohon yang rapat. Itulah sebabnya di Desa Lembanna, warga mengingatkan pendaki untuk menjaga pepohonan agar tidak terjadi longsor maupun hilangnya jembatan alami satwa.',
      takeaway: 'Aku Tahu! Kanopi pohon yang utuh menjadi jalur gerak aman bagi satwa pemalu Sulawesi.'
    },
    {
      id: 'story-mappalili-hornbill',
      mountainId: 'lompobattang',
      category: 'Tradisi & Ekosistem',
      readTime: '3 menit baca',
      title: 'Irama Mappalili & Rangkong Alo Sang Penanam Hutan Lompobattang',
      excerpt: 'Bagaimana tradisi tanam padi di Desa Lengkese terhubung dengan burung Rangkong Julang di puncak hutan hujan?',
      body: 'Di lereng Gunung Lompobattang (2.874 mdpl), warga Desa Lengkese melestarikan tradisi Mappalili sebelum musim tanam dimulai. Ketersediaan air irigasi sawah mereka berasal dari hutan hujan lebat di atasnya. Di hutan itulah burung Rangkong Julang Sulawesi (Rhyticeros cassidix) dengan paruh kuning besarnya memakan buah hutan dan menebarkan bijinya hingga berkilometer jauhnya, menumbuhkan pohon-pohon baru penyerap air hujan.',
      takeaway: 'Aku Tahu! Burung Rangkong menanam pohon baru yang kelak menjaga air sawah warga Lengkese.'
    },
    {
      id: 'story-leda-latimojong',
      mountainId: 'latimojong',
      category: 'Atap Sulawesi',
      readTime: '3 menit baca',
      title: 'Pohon Leda Berbatang Pelangi & Jejak Anoa di Hutan Lumut Latimojong',
      excerpt: 'Di ketinggian 3.478 mdpl, kulit kayu Eucalyptus deglupta berkilau warna-warni menaungi rumah Anoa Pegunungan.',
      body: 'Mendaki dari Desa Karangan menuju Buntu Rantemario (3.478 mdpl), siswa akan menjumpai Pohon Leda (Eucalyptus deglupta) yang kulit batangnya mengelupas memancarkan warna hijau, jingga, hingga ungu alami. Lebih tinggi lagi terdapat Hutan Lumut yang lembap tempat Anoa Pegunungan (Bubalus quarlesi) bertanduk lurus dan Babirusa hidup tenang. Mengenakan kain hangat Lipa Sabbe serta berjalan senyap adalah cara terbaik menghormati atap tertinggi Sulawesi.',
      takeaway: 'Aku Tahu! Hutan Lumut Latimojong menyimpan cadangan air pegunungan dan menjadi benteng terakhir Anoa.'
    }
  ];

  // --- Consistent Vector SVG Icons (2px stroke, aria-hidden for decorative use beside text) ---
  const ICON_PATHS = {
    speaker: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3L2 6"/><path d="M22 6l-3-3"/>',
    mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M5 19l.8 2.2L8 22l-2.2.8L5 25l-.8-2.2L2 22l2.2-.8L5 19z"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'
  };

  function icon(name, extraClass) {
    const body = ICON_PATHS[name] || ICON_PATHS.sparkles;
    const cls = 'ui-icon' + (extraClass ? ' ' + extraClass : '');
    return `<svg viewBox="0 0 24 24" class="${cls}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  // --- Custom Crisp Inline SVGs for all 10 Endemic Animals ---
  function renderAnimalSVG(animalId, hotspots, discoveredIds, selectedHotspotId) {
    const discoveredSet = new Set(discoveredIds || []);
    const hsList = hotspots || [];

    const artMap = {
      'raja-butterfly': `
        <g>
          <ellipse cx="50" cy="76" rx="22" ry="5" fill="#D3BBA3" opacity="0.45"/>
          <!-- Left & Right Lower Gold Wings -->
          <path d="M50 48 C34 48, 22 62, 26 70 C34 74, 44 66, 50 56 Z" fill="#F2B705" stroke="#0F1B36" stroke-width="2.2"/>
          <path d="M50 48 C66 48, 78 62, 74 70 C66 74, 56 66, 50 56 Z" fill="#F2B705" stroke="#0F1B36" stroke-width="2.2"/>
          <!-- Left & Right Upper Velvet Black Wings -->
          <path d="M50 42 C30 22, 12 28, 16 48 C20 56, 38 54, 50 48 Z" fill="#1C2742" stroke="#0F1B36" stroke-width="2.2"/>
          <path d="M50 42 C70 22, 88 28, 84 48 C80 56, 62 54, 50 48 Z" fill="#1C2742" stroke="#0F1B36" stroke-width="2.2"/>
          <!-- Gold Wing Veins -->
          <path d="M24 44 L40 45 M26 37 L42 42 M76 44 L60 45 M74 37 L58 42" stroke="#F2B705" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Body -->
          <ellipse cx="50" cy="48" rx="4.2" ry="14" fill="#0F1B36"/>
          <circle cx="50" cy="33" r="4.5" fill="#0F1B36"/>
          <!-- Proboscis & Antennae -->
          <path d="M50 30 Q43 18 38 19 M50 30 Q57 18 62 19" fill="none" stroke="#0F1B36" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M52 35 Q58 36 56 41" fill="none" stroke="#D87355" stroke-width="1.8" stroke-linecap="round"/>
        </g>`,
      'black-macaque': `
        <g>
          <ellipse cx="50" cy="80" rx="24" ry="5" fill="#D3BBA3" opacity="0.45"/>
          <!-- Short Tail & Pink Callosity -->
          <path d="M68 55 Q77 50 75 45" fill="none" stroke="#1E2538" stroke-width="4" stroke-linecap="round"/>
          <ellipse cx="67" cy="61" rx="6" ry="5" fill="#F29AA8" stroke="#0F1B36" stroke-width="1.6"/>
          <!-- Body -->
          <ellipse cx="52" cy="56" rx="18" ry="14" fill="#1E2538" stroke="#0F1B36" stroke-width="2"/>
          <!-- Legs & Arms -->
          <path d="M38 62 L32 76 M44 64 L42 77 M60 64 L62 77" stroke="#1E2538" stroke-width="5.5" stroke-linecap="round"/>
          <!-- Head & Crest -->
          <circle cx="34" cy="39" r="12" fill="#1E2538" stroke="#0F1B36" stroke-width="2"/>
          <path d="M29 27 Q35 20 42 28" fill="#1E2538" stroke="#0F1B36" stroke-width="1.8"/>
          <!-- Face -->
          <ellipse cx="30" cy="41" rx="6.5" ry="5.5" fill="#5A4B4B"/>
          <circle cx="28" cy="39" r="1.5" fill="#FFFFFF"/>
          <circle cx="33" cy="39" r="1.5" fill="#FFFFFF"/>
          <circle cx="28" cy="39" r="0.8" fill="#0F1B36"/>
          <circle cx="33" cy="39" r="0.8" fill="#0F1B36"/>
        </g>`,
      'spectral-tarsier': `
        <g>
          <!-- Tree Branch -->
          <path d="M18 82 L82 68" stroke="#8B865C" stroke-width="7" stroke-linecap="round"/>
          <!-- Long Tail -->
          <path d="M58 64 Q80 62 84 44" fill="none" stroke="#8E755B" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Body -->
          <ellipse cx="48" cy="53" rx="12" ry="15" fill="#9E8264" stroke="#0F1B36" stroke-width="2"/>
          <ellipse cx="47" cy="55" rx="7" ry="10" fill="#E6D5C1"/>
          <!-- Long Leaping Fingers -->
          <path d="M40 58 L34 73 M46 60 L44 74 M52 58 L54 71" stroke="#B89B7C" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="34" cy="73" r="1.8" fill="#D87355"/>
          <circle cx="44" cy="74" r="1.8" fill="#D87355"/>
          <!-- Ears -->
          <ellipse cx="36" cy="27" rx="5" ry="7" transform="rotate(-25 36 27)" fill="#B89B7C" stroke="#0F1B36" stroke-width="1.8"/>
          <ellipse cx="60" cy="27" rx="5" ry="7" transform="rotate(25 60 27)" fill="#B89B7C" stroke="#0F1B36" stroke-width="1.8"/>
          <!-- Head & Huge Nocturnal Eyes -->
          <circle cx="48" cy="36" r="13" fill="#9E8264" stroke="#0F1B36" stroke-width="2"/>
          <circle cx="42" cy="35" r="5.5" fill="#F4C150" stroke="#0F1B36" stroke-width="1.6"/>
          <circle cx="54" cy="35" r="5.5" fill="#F4C150" stroke="#0F1B36" stroke-width="1.6"/>
          <circle cx="42" cy="35" r="2.8" fill="#0F1B36"/>
          <circle cx="54" cy="35" r="2.8" fill="#0F1B36"/>
          <circle cx="41" cy="33.5" r="1" fill="#FFFFFF"/>
          <circle cx="53" cy="33.5" r="1" fill="#FFFFFF"/>
        </g>`,
      'bear-cuscus': `
        <g>
          <!-- Branch -->
          <path d="M16 74 Q50 64 86 72" fill="none" stroke="#6E6A46" stroke-width="6.5" stroke-linecap="round"/>
          <!-- Prehensile Tail -->
          <path d="M64 52 Q84 48 80 68 Q78 74 72 70" fill="none" stroke="#C9A882" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Thick Brownish Fur Body -->
          <ellipse cx="49" cy="49" rx="19" ry="15" fill="#6F513B" stroke="#0F1B36" stroke-width="2"/>
          <!-- Claws & Limbs -->
          <path d="M35 58 L32 69 M58 58 L60 68" stroke="#5A402E" stroke-width="5.5" stroke-linecap="round"/>
          <!-- Head -->
          <circle cx="32" cy="38" r="10.5" fill="#6F513B" stroke="#0F1B36" stroke-width="2"/>
          <circle cx="36" cy="29" r="3.2" fill="#8B684E" stroke="#0F1B36" stroke-width="1.5"/>
          <ellipse cx="27" cy="40" rx="5" ry="4" fill="#D3BBA3"/>
          <circle cx="29" cy="37" r="1.4" fill="#0F1B36"/>
          <circle cx="23" cy="40" r="1.5" fill="#D87355"/>
        </g>`,
      'knobbed-hornbill': `
        <g>
          <ellipse cx="52" cy="80" rx="20" ry="4.5" fill="#D3BBA3" opacity="0.45"/>
          <!-- Tail & Black Body -->
          <path d="M64 58 L84 74 L74 78 L58 64 Z" fill="#F6F1EB" stroke="#0F1B36" stroke-width="2"/>
          <ellipse cx="54" cy="54" rx="15" ry="18" fill="#18223A" stroke="#0F1B36" stroke-width="2"/>
          <!-- Blue Throat Pouch -->
          <path d="M40 40 Q43 53 50 51 Q52 44 48 37 Z" fill="#3B8AC4" stroke="#0F1B36" stroke-width="1.6"/>
          <!-- Head -->
          <circle cx="44" cy="34" r="9" fill="#18223A" stroke="#0F1B36" stroke-width="2"/>
          <!-- Red Casque -->
          <path d="M34 29 Q42 15 51 25 Q47 32 36 31 Z" fill="#D8553F" stroke="#0F1B36" stroke-width="2"/>
          <!-- Massive Yellow Bill -->
          <path d="M37 31 Q18 33 15 41 Q27 43 39 39 Z" fill="#F4C542" stroke="#0F1B36" stroke-width="2"/>
          <circle cx="43" cy="33" r="2" fill="#F4C542"/>
          <circle cx="43" cy="33" r="1" fill="#0F1B36"/>
          <!-- Feet -->
          <path d="M48 72 L46 79 M58 72 L58 79" stroke="#5A4B4B" stroke-width="3" stroke-linecap="round"/>
        </g>`,
      'palm-civet': `
        <g>
          <ellipse cx="52" cy="78" rx="26" ry="5" fill="#D3BBA3" opacity="0.45"/>
          <!-- Ringed Tail -->
          <path d="M66 50 Q84 44 82 32" fill="none" stroke="#8C6B4F" stroke-width="6" stroke-linecap="round"/>
          <path d="M73 46 L76 45 M79 41 L82 38" stroke="#0F1B36" stroke-width="3" stroke-linecap="round"/>
          <!-- Spotted Brown Body -->
          <ellipse cx="49" cy="54" rx="19" ry="11" fill="#9E7958" stroke="#0F1B36" stroke-width="2"/>
          <circle cx="44" cy="51" r="1.8" fill="#4D3725"/>
          <circle cx="52" cy="55" r="2" fill="#4D3725"/>
          <circle cx="58" cy="50" r="1.7" fill="#4D3725"/>
          <!-- Legs -->
          <path d="M35 62 L33 76 M43 63 L42 76 M56 63 L57 76 M63 61 L65 76" stroke="#5A4230" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Head & Whiskers -->
          <path d="M34 45 L18 46 L26 36 Z" fill="#8C6B4F" stroke="#0F1B36" stroke-width="2"/>
          <circle cx="30" cy="40" r="8" fill="#9E7958" stroke="#0F1B36" stroke-width="2"/>
          <circle cx="28" cy="39" r="1.4" fill="#0F1B36"/>
          <path d="M18 44 L11 42 M18 46 L11 48" stroke="#0F1B36" stroke-width="1.3" stroke-linecap="round"/>
        </g>`,
      'hawk-eagle': `
        <g>
          <!-- Cliff Perch -->
          <path d="M26 82 L68 74 L74 84 L22 84 Z" fill="#D3BBA3" stroke="#0F1B36" stroke-width="1.8"/>
          <!-- Broad Spread Wing -->
          <path d="M46 42 Q74 26 84 44 Q72 58 50 58 Z" fill="#5D4231" stroke="#0F1B36" stroke-width="2"/>
          <path d="M56 44 L76 42 M54 50 L72 50" stroke="#D3BBA3" stroke-width="1.5" stroke-linecap="round"/>
          <!-- Body -->
          <ellipse cx="44" cy="52" rx="11" ry="17" fill="#F6F1EB" stroke="#0F1B36" stroke-width="2"/>
          <path d="M38 48 L50 48 M37 54 L51 54 M39 60 L49 60" stroke="#704E38" stroke-width="2" stroke-linecap="round"/>
          <!-- Head & Upright Crest -->
          <circle cx="42" cy="31" r="8.5" fill="#704E38" stroke="#0F1B36" stroke-width="2"/>
          <path d="M44 23 L48 13 L51 24" fill="#0F1B36"/>
          <!-- Hooked Beak -->
          <path d="M34 30 L26 33 L34 36 Z" fill="#F2B705" stroke="#0F1B36" stroke-width="1.6"/>
          <circle cx="39" cy="30" r="1.5" fill="#F2B705"/>
          <!-- Talons -->
          <path d="M40 69 L38 76 M47 69 L48 76" stroke="#F2B705" stroke-width="2.5" stroke-linecap="round"/>
        </g>`,
      'forest-deer': `
        <g>
          <ellipse cx="52" cy="80" rx="25" ry="4.5" fill="#D3BBA3" opacity="0.45"/>
          <!-- Legs -->
          <path d="M38 60 L36 78 M45 61 L44 78 M59 61 L59 78 M66 60 L68 78" stroke="#8C623E" stroke-width="3.8" stroke-linecap="round"/>
          <!-- Body -->
          <ellipse cx="52" cy="53" rx="18" ry="11" fill="#A6784E" stroke="#0F1B36" stroke-width="2"/>
          <ellipse cx="53" cy="57" rx="12" ry="5" fill="#E6D5C1"/>
          <!-- Neck & Head -->
          <path d="M39 48 L31 32 L38 30 L45 45 Z" fill="#A6784E" stroke="#0F1B36" stroke-width="2"/>
          <ellipse cx="30" cy="32" rx="7.5" ry="5" fill="#A6784E" stroke="#0F1B36" stroke-width="2"/>
          <ellipse cx="41" cy="28" rx="4" ry="2.3" fill="#B88B61" stroke="#0F1B36" stroke-width="1.5"/>
          <!-- Branched Antlers -->
          <path d="M33 27 L31 14 M31 20 L25 16 M37 27 L41 15 M39 20 L45 17" fill="none" stroke="#5A4230" stroke-width="2.3" stroke-linecap="round"/>
          <circle cx="27" cy="31" r="1.4" fill="#0F1B36"/>
        </g>`,
      'mountain-anoa': `
        <g>
          <ellipse cx="52" cy="80" rx="24" ry="4.8" fill="#D3BBA3" opacity="0.45"/>
          <!-- Hooves & Short Sturdy Legs -->
          <path d="M38 62 L37 77 M46 63 L45 77 M58 63 L58 77 M65 62 L66 77" stroke="#3B3538" stroke-width="5.2" stroke-linecap="round"/>
          <!-- Compact Buffalo Body -->
          <ellipse cx="52" cy="54" rx="19" ry="13" fill="#3B3538" stroke="#0F1B36" stroke-width="2"/>
          <!-- Head -->
          <ellipse cx="31" cy="43" rx="9" ry="7.5" fill="#3B3538" stroke="#0F1B36" stroke-width="2"/>
          <!-- Straight Backward-Pointing Horns -->
          <path d="M33 36 L44 21 M36 37 L48 24" fill="none" stroke="#1E2538" stroke-width="3" stroke-linecap="round"/>
          <!-- White Throat/Cheek Accent -->
          <circle cx="28" cy="42" r="1.5" fill="#FFFFFF"/>
          <ellipse cx="30" cy="47" rx="3" ry="1.8" fill="#D3BBA3"/>
        </g>`,
      'babirusa': `
        <g>
          <ellipse cx="52" cy="80" rx="26" ry="4.8" fill="#D3BBA3" opacity="0.45"/>
          <!-- Legs -->
          <path d="M38 62 L37 77 M46 63 L45 77 M59 63 L59 77 M67 62 L68 77" stroke="#7A7F8A" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Smooth Grey Body -->
          <ellipse cx="54" cy="53" rx="20" ry="13" fill="#8C929D" stroke="#0F1B36" stroke-width="2"/>
          <!-- Snout & Head -->
          <ellipse cx="31" cy="46" rx="10" ry="8" fill="#8C929D" stroke="#0F1B36" stroke-width="2"/>
          <ellipse cx="20" cy="48" rx="4.5" ry="3.5" fill="#A6ABB5" stroke="#0F1B36" stroke-width="1.8"/>
          <!-- Upward-Curving Upper Tusks -->
          <path d="M23 44 Q20 30 31 28" fill="none" stroke="#F6F1EB" stroke-width="3" stroke-linecap="round"/>
          <path d="M27 44 Q25 32 34 31" fill="none" stroke="#D3BBA3" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="29" cy="44" r="1.5" fill="#0F1B36"/>
          <ellipse cx="37" cy="40" rx="3" ry="4.5" transform="rotate(20 37 40)" fill="#7A7F8A" stroke="#0F1B36" stroke-width="1.5"/>
        </g>`
    };

    const hotspotsMarkup = hsList
      .map(function (hs, idx) {
        const isDone = discoveredSet.has(hs.id);
        const isSel = selectedHotspotId && selectedHotspotId === hs.id;
        return `
          <g class="svg-hotspot ${isDone ? 'is-discovered' : ''} ${isSel ? 'is-selected' : ''}" data-hotspot-id="${hs.id}" role="button" tabindex="0" aria-label="Titik anatomi ${hs.title}" aria-pressed="${isSel ? 'true' : 'false'}">
            <circle cx="${hs.x}" cy="${hs.y}" r="8" class="hotspot-pulse"/>
            ${isSel ? `<circle cx="${hs.x}" cy="${hs.y}" r="8.8" class="hotspot-halo"/>` : ''}
            <circle cx="${hs.x}" cy="${hs.y}" r="5.2" class="hotspot-dot"/>
            <text x="${hs.x}" y="${hs.y + 1.8}" text-anchor="middle" class="hotspot-num">${isDone ? '✓' : idx + 1}</text>
          </g>`;
      })
      .join('');

    return `
      <svg viewBox="0 0 100 92" class="animal-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi ${animalId}">
        <rect x="2" y="2" width="96" height="88" rx="14" fill="#FBF8F3" stroke="#D3BBA3" stroke-width="1.5"/>
        ${artMap[animalId] || ''}
        ${hotspotsMarkup}
      </svg>
    `;
  }

  function renderMountainBadgeSVG(mountainId, unlocked) {
    const colors = {
      bulusaraung: ['#8B865C', '#D87355'],
      bawakaraeng: ['#686442', '#8B865C'],
      lompobattang: ['#5A6E58', '#D87355'],
      nona: ['#A67C52', '#D87355'],
      latimojong: ['#0F1B36', '#D87355']
    };
    const pair = colors[mountainId] || ['#8B865C', '#D87355'];
    const opacity = unlocked ? '1' : '0.45';
    return `
      <svg viewBox="0 0 64 64" class="mountain-badge-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="opacity:${opacity}">
        <circle cx="32" cy="32" r="29" fill="#F6F1EB" stroke="${pair[0]}" stroke-width="3"/>
        <path d="M12 45 L26 23 L35 35 L43 20 L52 45 Z" fill="${pair[0]}"/>
        <path d="M43 20 L48 31 L42 29 L38 33 Z" fill="#F6F1EB" opacity="0.85"/>
        <circle cx="22" cy="18" r="4" fill="${pair[1]}"/>
      </svg>
    `;
  }

  // --- Storage Initialization & CRUD Accessors ---
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // Ignore storage quota errors gracefully
    }
  }

  function ensureDefaults() {
    if (!localStorage.getItem(STORAGE_KEYS.PACKAGES)) {
      writeJSON(STORAGE_KEYS.PACKAGES, DEFAULT_PACKAGES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.STORIES)) {
      writeJSON(STORAGE_KEYS.STORIES, DEFAULT_STORIES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      const seededUsers = [
        {
          id: 'demo-student-andi',
          name: 'Andi Tenri',
          email: 'andi.tenri@sdmakassar.sch.id',
          gradePhase: 'B',
          schoolName: 'SDN Percontohan Makassar',
          activePackageId: 'free-bulusaraung',
          unlockedMountains: ['bulusaraung'],
          progress: {
            bulusaraung: {
              stage1Done: true,
              stage2Done: true,
              discoveredHotspots: {
                'raja-butterfly': ['wings', 'antennae', 'proboscis'],
                'black-macaque': ['fur', 'tail', 'callosity']
              },
              stage4Done: true,
              voucherCode: 'LTM-BTM-4821'
            }
          },
          createdAt: '2026-12-01T08:30:00Z'
        },
        {
          id: 'demo-student-daeng',
          name: 'Muh. Fajar',
          email: 'fajar.gowa@belajar.id',
          gradePhase: 'C',
          schoolName: 'SD Inpres Malino',
          activePackageId: 'pass-5-gunung',
          unlockedMountains: ['bulusaraung', 'bawakaraeng', 'lompobattang', 'nona', 'latimojong'],
          progress: {
            bulusaraung: {
              stage1Done: true,
              stage2Done: true,
              discoveredHotspots: {
                'raja-butterfly': ['wings', 'antennae', 'proboscis'],
                'black-macaque': ['fur', 'tail', 'callosity']
              },
              stage4Done: true,
              voucherCode: 'LTM-BTM-9104'
            },
            bawakaraeng: {
              stage1Done: true,
              stage2Done: false,
              discoveredHotspots: { 'spectral-tarsier': ['eyes'] },
              stage4Done: false,
              voucherCode: null
            }
          },
          createdAt: '2026-12-04T10:15:00Z'
        }
      ];
      writeJSON(STORAGE_KEYS.USERS, seededUsers);
    }
    if (!localStorage.getItem(STORAGE_KEYS.LOGS)) {
      const seededLogs = [
        {
          id: 'log-seed-1',
          userName: 'Andi Tenri',
          userEmail: 'andi.tenri@sdmakassar.sch.id',
          packageId: 'free-bulusaraung',
          packageName: 'Paket Pemula Gratis',
          amount: 0,
          method: 'Aktivasi Gratis B2P',
          timestamp: '2026-12-01T08:32:00Z'
        },
        {
          id: 'log-seed-2',
          userName: 'Muh. Fajar',
          userEmail: 'fajar.gowa@belajar.id',
          packageId: 'pass-5-gunung',
          packageName: 'Paket Ekspedisi 5 Gunung Sulsel',
          amount: 99000,
          method: 'QRIS Simulasi + Parent Gate',
          timestamp: '2026-12-04T10:20:00Z'
        }
      ];
      writeJSON(STORAGE_KEYS.LOGS, seededLogs);
    }
  }

  function getPackages() {
    ensureDefaults();
    return readJSON(STORAGE_KEYS.PACKAGES, DEFAULT_PACKAGES);
  }

  function savePackages(pkgs) {
    writeJSON(STORAGE_KEYS.PACKAGES, pkgs);
  }

  function resetPackages() {
    writeJSON(STORAGE_KEYS.PACKAGES, DEFAULT_PACKAGES);
    return DEFAULT_PACKAGES;
  }

  function getStories() {
    ensureDefaults();
    return readJSON(STORAGE_KEYS.STORIES, DEFAULT_STORIES);
  }

  function saveStories(stories) {
    writeJSON(STORAGE_KEYS.STORIES, stories);
  }

  function resetStories() {
    writeJSON(STORAGE_KEYS.STORIES, DEFAULT_STORIES);
    return DEFAULT_STORIES;
  }

  function getUsers() {
    ensureDefaults();
    return readJSON(STORAGE_KEYS.USERS, []);
  }

  function saveUsers(users) {
    writeJSON(STORAGE_KEYS.USERS, users);
  }

  function getPurchaseLogs() {
    ensureDefaults();
    return readJSON(STORAGE_KEYS.LOGS, []);
  }

  function addPurchaseLog(entry) {
    const logs = getPurchaseLogs();
    logs.unshift(entry);
    writeJSON(STORAGE_KEYS.LOGS, logs);
  }

  function getSponsorInquiries() {
    return readJSON(STORAGE_KEYS.SPONSOR_INQUIRIES, []);
  }

  function addSponsorInquiry(entry) {
    const list = getSponsorInquiries();
    list.unshift(entry);
    writeJSON(STORAGE_KEYS.SPONSOR_INQUIRIES, list);
  }

  function getMountainById(id) {
    return MOUNTAINS.find(function (m) { return m.id === id; }) || MOUNTAINS[0];
  }

  function getAllAnimals() {
    const out = [];
    MOUNTAINS.forEach(function (m) {
      m.animals.forEach(function (a) {
        out.push(Object.assign({}, a, { mountainId: m.id, mountainName: m.name }));
      });
    });
    return out;
  }

  function formatIDR(num) {
    if (!num || num === 0) return 'Rp0';
    return 'Rp' + Number(num).toLocaleString('id-ID');
  }

  ensureDefaults();

  global.LatimojongData = {
    STORAGE_KEYS: STORAGE_KEYS,
    GRADE_PHASES: GRADE_PHASES,
    MOUNTAINS: MOUNTAINS,
    DEFAULT_PACKAGES: DEFAULT_PACKAGES,
    DEFAULT_STORIES: DEFAULT_STORIES,
    icon: icon,
    renderAnimalSVG: renderAnimalSVG,
    renderMountainBadgeSVG: renderMountainBadgeSVG,
    getPackages: getPackages,
    savePackages: savePackages,
    resetPackages: resetPackages,
    getStories: getStories,
    saveStories: saveStories,
    resetStories: resetStories,
    getUsers: getUsers,
    saveUsers: saveUsers,
    getPurchaseLogs: getPurchaseLogs,
    addPurchaseLog: addPurchaseLog,
    getSponsorInquiries: getSponsorInquiries,
    addSponsorInquiry: addSponsorInquiry,
    getMountainById: getMountainById,
    getAllAnimals: getAllAnimals,
    formatIDR: formatIDR
  };
})(window);
