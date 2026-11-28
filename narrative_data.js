'use strict';

// THE LAST SHELTER — Complete Narrative Script & Ending Epilogues (v2.2)
// Faithful to engine.js, narrative_trigger_spec.md, and final_narrative_segments_7_8_10.md

const SEGMENT_META = [
  { id: 1, code: 'S01', title: 'Kepemimpinan Awal', subtitle: 'The First Command' },
  { id: 2, code: 'S02', title: 'Krisis Generator', subtitle: 'The Generator Crisis' },
  { id: 3, code: 'S03', title: 'Pelanggaran Aturan', subtitle: 'The Broken Rule' },
  { id: 4, code: 'S04', title: 'Kelangkaan Obat', subtitle: 'The Medical Shortage' },
  { id: 5, code: 'S05', title: 'Orang Asing di Pintu', subtitle: 'The Outsider at the Door' },
  { id: 6, code: 'S06', title: 'Daya yang Menipis', subtitle: 'The Failing Power' },
  { id: 7, code: 'S07', title: 'Kebenaran yang Tersembunyi', subtitle: 'The Hidden Truth' },
  { id: 8, code: 'S08', title: 'Transmisi Terakhir', subtitle: 'The Final Transmission' },
  { id: 9, code: 'S09', title: 'Dua Puluh Kursi Pertama', subtitle: 'The Twenty Seats' },
  { id: 10, code: 'S10', title: 'Pilihan Terakhir', subtitle: 'The Final Choice' }
];

const PERSON_LABELS = {
  player: { name: 'Anda (Pemain)', role: 'Penghuni / Pemimpin' },
  daniel: { name: 'Daniel', role: 'Koordinator Evakuasi' },
  marcus: { name: 'Marcus', role: 'Mekanik Bunker' },
  ethan: { name: 'Ethan', role: 'Ayah' },
  noah: { name: 'Noah', role: 'Anak' },
  maya: { name: 'Maya', role: 'Petugas Komunikasi' },
  elena: { name: 'Dr. Elena', role: 'Dokter' },
  samuel: { name: 'Samuel', role: 'Mediator' },
  victor: { name: 'Victor', role: 'Pendatang Luar' }
};

function getPersonDisplayName(id) {
  if (PERSON_LABELS[id]) return PERSON_LABELS[id].name;
  if (id.startsWith('child_')) return `Anak #${id.split('_')[1]}`;
  if (id.startsWith('elderly_')) return `Lansia #${id.split('_')[1]}`;
  if (id.startsWith('medical_')) {
    const idx = id.split('_')[1];
    return idx === '1' ? 'Thomas (Rentan Medis #1)' : `Rentan Medis #${idx}`;
  }
  if (id.startsWith('skilled_')) return `Pekerja Terampil #${id.split('_')[1]}`;
  if (id.startsWith('resident_')) return `Warga Umum #${id.split('_')[1]}`;
  return id;
}

function getLeaderName(state) {
  return state.leader === 'player' ? 'Anda' : 'Daniel';
}

const SEGMENTS = {
  1: {
    id: 1,
    title: 'SEGMENT 1 — KEPEMIMPINAN AWAL',
    subtitle: 'Menentukan siapa yang memegang komando di tengah kekacauan awal',
    getScene(state) {
      return [
        { type: 'narration', text: 'Pintu baja bunker menutup dengan dentuman berat yang menggetarkan debu dari langit-langit. Tiga puluh orang berkumpul di ruang utama yang remang-remang: tujuh tokoh inti, dua puluh dua penyintas lain dari berbagai usia, dan Anda sendiri.' },
        { type: 'narration', text: 'Suara dengung generator sementara terdengar tidak stabil. Beberapa anak menangis pelan sementara Thomas, salah satu penyintas dengan kondisi medis rentan, bersandar di dinding sambil mengatur napas.' },
        { type: 'dialogue', speaker: 'Daniel', text: 'Daftar penghuni sudah saya catat. Kita punya tiga puluh orang di sini, cadangan air terbatas, dan jalur komunikasi luar belum tersambung. Kita butuh satu garis komando yang jelas sebelum keadaan memburuk.' },
        { type: 'dialogue', speaker: 'Samuel', text: 'Orang-orang perlu tahu siapa yang bertanggung jawab—apakah kita menyerahkannya pada koordinator yang sudah ada, atau menentukan arah baru bersama.' },
        { type: 'narration', text: 'Semua mata tertuju ke tengah ruangan. Keputusan pertama ini akan membentuk bagaimana kelompok memandang otoritas hingga akhir.' }
      ];
    },
    choices: {
      A: {
        label: 'Ambil alih komando secara langsung',
        summary: 'Anda menetapkan diri sebagai pemimpin tanpa menunggu pemungutan suara.',
        outcome: 'Anda melangkah ke depan dan menyatakan bahwa situasi darurat tidak memberi ruang untuk perdebatan panjang. Daniel mundur selangkah dengan tatapan datar. Sebagian warga mematuhi perintah awal Anda, namun beberapa lainnya saling berpandangan ragu.'
      },
      B: {
        label: 'Ajukan diri dengan persetujuan kelompok',
        summary: 'Anda meminta mandat terbuka dari seluruh penghuni untuk memimpin.',
        outcome: 'Anda berbicara lugas mengenai perlunya koordinasi terpusat dan meminta persetujuan terbuka. Samuel membantu menengahi suara di ruangan. Mayoritas mengangguk setuju, memberi Anda mandat kepemimpinan yang sah.'
      },
      C: {
        label: 'Biarkan Daniel tetap menjadi koordinator',
        summary: 'Anda menolak peran pemimpin dan membiarkan struktur awal berjalan.',
        outcome: 'Anda menyatakan akan membantu dari barisan belakang dan membiarkan Daniel melanjutkan tugasnya sebagai koordinator evakuasi. Sebagian orang lega dengan kesinambungan ini, meski pertanyaan tentang siapa yang benar-benar memegang kendali tetap menggantung.'
      },
      D: {
        label: 'Pilih Daniel secara resmi berdasarkan kompetensinya',
        summary: 'Anda mendorong kelompok memberi mandat resmi kepada Daniel karena pengalamannya.',
        outcome: 'Anda menegaskan bahwa pengalaman evakuasi Daniel adalah aset terbaik yang dimiliki kelompok saat ini. Dengan dukungan terbuka dari Anda dan Dr. Elena, kelompok secara resmi mengukuhkan Daniel sebagai pemimpin.'
      }
    }
  },

  2: {
    id: 2,
    title: 'SEGMENT 2 — KRISIS GENERATOR',
    subtitle: 'Lonjakan beban listrik mengancam sistem pendukung kehidupan bunker',
    getScene(state) {
      const leader = getLeaderName(state);
      return [
        { type: 'narration', text: 'Belum genap satu jam sejak pintu tertutup, lampu ruang utama berkedip tajam. Bau ozon tipis tercium dari koridor ruang teknis.' },
        { type: 'dialogue', speaker: 'Marcus', text: 'Generator sementara mengalami lonjakan beban. Daya kita terbatas, dan kalau panel utama tidak segera distabilkan, sektor tempat tinggal bisa kehilangan penerangan dan sirkulasi udara.' },
        { type: 'dialogue', speaker: 'Ethan', text: 'Noah dan anak-anak berada di dekat lorong selatan. Kalau listrik padam di sana, mereka yang paling dulu terdampak!' },
        { type: 'narration', text: `Pandangan beralih kepada ${leader === 'Anda' ? 'Anda' : 'Daniel dan Anda'}. Waktu hanya hitungan menit sebelum pemutus arus otomatis memutus sektor.` }
      ];
    },
    choices: {
      A: {
        label: 'Ikuti protokol darurat bunker secara ketat',
        summary: 'Terapkan prosedur standar penutupan sektor untuk menahan beban listrik.',
        outcome: 'Protokol darurat dijalankan sesuai buku panduan. Sektor non-esensial diputus sementara, menahan lonjakan arus. Sistem bertahan pada daya terbatas dengan disiplin yang jelas.'
      },
      B: {
        label: 'Berikan wewenang teknis penuh kepada Marcus',
        summary: 'Percayakan keputusan teknis dan akses ruang mesin sepenuhnya pada Marcus.',
        outcome: 'Marcus mengambil kendali penuh atas panel distribusi dan memintas jalur yang kelebihan beban. Keputusannya cepat dan efektif, sekaligus menetapkan otoritas teknisnya di bunker.'
      },
      C: {
        label: 'Prioritaskan pemindahan penyintas rentan',
        summary: 'Evakuasi anak-anak, lansia, dan pasien medis ke zona aman terlebih dahulu.',
        outcome: 'Sebelum menyentuh panel, Anda mengarahkan pemindahan Noah, anak-anak lain, para lansia, dan Thomas ke ruang tengah yang lebih hangat dan terang. Ketegangan mereda meski generator tetap berada pada daya terbatas.'
      },
      D: {
        label: 'Kerahkan respons kolektif bersama penghuni',
        summary: 'Bagi tugas secara gotong royong untuk mengamankan kabel, logistik, dan penghuni.',
        outcome: 'Semua warga yang mampu bergerak serentak: pekerja terampil membantu Marcus, sementara warga umum mengatur penerangan darurat. Kerja sama ini memperkuat rasa kebersamaan kelompok.'
      }
    }
  },

  3: {
    id: 3,
    title: 'SEGMENT 3 — PELANGGARAN ATURAN',
    subtitle: 'Persediaan ransum ditemukan berkurang di luar jadwal pembagian',
    getScene(state) {
      return [
        { type: 'narration', text: 'Ketegangan di ruang penyimpanan logistik pecah pada malam pertama. Samuel menemukan dua kotak ransum dan beberapa botol air bersih yang dibuka tanpa izin.' },
        { type: 'dialogue', speaker: 'Samuel', text: 'Ini bukan sekadar soal makanan yang hilang. Kalau setiap orang merasa bisa mengambil bagian di luar giliran, kepercayaan di tempat ini akan runtuh sebelum bantuan datang.' },
        { type: 'dialogue', speaker: 'Maya', text: 'Orang yang melakukannya mengaku panik karena khawatir pembagian berikutnya terlambat. Tapi semua orang melihat kejadian ini.' },
        { type: 'narration', text: 'Bisik-bisik mulai terdengar di antara warga. Cara kelompok menangani pelanggaran pertama ini akan menentukan standar keadilan dan persatuan di bunker.' }
      ];
    },
    choices: {
      A: {
        label: 'Tegakkan aturan dan jatuhkan sanksi tegas',
        summary: 'Berlakukan hukuman pengurangan jatah kerja dan pembatasan akses.',
        outcome: 'Aturan ditegakkan tanpa kompromi. Pelanggar dikenai sanksi dan pembatasan akses ke ruang logistik. Ketertiban terjaga, namun suasana menjadi kaku dan menyimpan bibit ketidakpuasan.'
      },
      B: {
        label: 'Berikan kesempatan kedua dengan pengawasan',
        summary: 'Maafkan pelanggaran pertama dengan syarat pemantauan berkala.',
        outcome: 'Kelompok memutuskan tidak menjatuhkan hukuman berat. Pelanggar diberi kesempatan kedua di bawah pengawasan Samuel. Sebagian warga menghargai kelonggaran ini, meski ada yang menganggapnya terlalu lunak.'
      },
      C: {
        label: 'Tinjau ulang aturan secara kolektif',
        summary: 'Ajak seluruh penghuni membahas ulang sistem pembagian agar lebih transparan.',
        outcome: 'Samuel memfasilitasi pertemuan terbuka. Jadwal distribusi ransum ditempel di papan utama dan diawasi bergantian oleh perwakilan warga. Proses kolektif ini meredakan kecurigaan dan memperkuat persatuan.'
      },
      D: {
        label: 'Abaikan pelanggaran untuk menjaga ketenangan',
        summary: 'Tutup kasus tanpa sanksi atau pembahasan agar tidak memicu keributan.',
        outcome: 'Keputusan untuk tidak menindak pelanggaran memicu gumaman kecewa. Beberapa warga merasa aturan tidak lagi berarti, sementara sebagian lainnya mulai mempertanyakan ketegasan kepemimpinan.'
      }
    }
  },

  4: {
    id: 4,
    title: 'SEGMENT 4 — KELANGKAAN OBAT',
    subtitle: 'Persediaan medis menyusut sementara kondisi Thomas dan penyintas lain membutuhkan perhatian',
    getScene(state) {
      return [
        { type: 'narration', text: 'Di sudut klinik darurat, Dr. Elena menyusun kotak-kotak obat yang tersisa di atas meja lipat. Jumlahnya jauh dari cukup jika mereka harus bertahan lebih lama dari perkiraan.' },
        { type: 'dialogue', speaker: 'Dr. Elena', text: 'Antibiotik dan obat pernapasan kita menipis. Thomas dan dua penyintas medis lainnya membutuhkan dosis teratur, sementara beberapa warga mulai mengalami kelelahan dan infeksi ringan.' },
        { type: 'dialogue', speaker: 'Ethan', text: 'Bagaimana kalau anak-anak jatuh sakit? Kita harus tahu siapa yang diprioritaskan sebelum semuanya habis.' },
        { type: 'narration', text: 'Apa pun keputusan yang diambil, Dr. Elena tetap memegang otoritas akhir untuk memastikan tidak ada tindakan yang membahayakan keselamatan pasien.' }
      ];
    },
    choices: {
      A: {
        label: 'Serahkan keputusan medis sepenuhnya kepada Dr. Elena',
        summary: 'Percayakan triase dan distribusi obat pada penilaian profesional dokter.',
        outcome: 'Dr. Elena menyusun daftar prioritas klinis yang ketat. Semua pihak menerima keputusan berbasis medis tersebut tanpa intervensi politik kelompok.'
      },
      B: {
        label: 'Putuskan alokasi obat melalui musyawarah kelompok',
        summary: 'Libatkan perwakilan warga dalam menyepakati pembagian stok medis.',
        outcome: 'Bersama Dr. Elena, perwakilan warga membahas kebutuhan masing-masing sektor. Dr. Elena tetap memvalidasi batas aman setiap dosis sebelum disetujui.'
      },
      C: {
        label: 'Prioritaskan pasien dengan peluang pulih tercepat',
        summary: 'Fokuskan stok terbatas pada pasien yang dapat segera kembali berfungsi.',
        outcome: 'Kebijakan efisiensi ini memicu perdebatan emosional di antara keluarga penyintas rentan, meski Dr. Elena memastikan pasien kritis seperti Thomas tetap mendapat perlindungan minimum.'
      },
      D: {
        label: 'Bagikan persediaan obat secara merata dengan dosis hemat',
        summary: 'Atur dosis konservatif agar setiap orang yang membutuhkan mendapat bagian.',
        outcome: 'Dr. Elena menyesuaikan jadwal pemberian obat dengan dosis hemat yang tetap aman secara klinis. Tidak ada yang merasa dianakemaskan, meski pemulihan berjalan lebih lambat.'
      }
    }
  },

  5: {
    id: 5,
    title: 'SEGMENT 5 — ORANG ASING DI PINTU',
    subtitle: 'Seorang penyintas luar bernama Victor memohon masuk saat kondisi di luar memburuk',
    getScene(state) {
      return [
        { type: 'narration', text: 'Ketukan keras terdengar dari pintu kedap udara luar, disusul suara interkom yang berderak. Di layar kamera pemantau yang buram, tampak seorang pria sendirian mengenakan jaket berdebu.' },
        { type: 'dialogue', speaker: 'Victor (Interkom)', text: 'Tolong! Nama saya Victor. Saya terpisah dari rombongan sebelumnya. Udara di luar makin beracun, saya tidak punya tempat lain untuk berlindung!' },
        { type: 'dialogue', speaker: 'Marcus', text: 'Kapasitas kita sudah tiga puluh orang. Menambah satu orang berarti menambah beban udara, air, dan ransum.' },
        { type: 'dialogue', speaker: 'Maya', text: 'Tapi membiarkannya di luar tanpa perlindungan berarti membiarkannya menghadapi bahaya sendirian.' },
        { type: 'narration', text: 'Ruangan terbelah. Keputusan tentang Victor akan mengubah jumlah penghuni bunker—atau meninggalkan nasibnya di luar pintu baja.' }
      ];
    },
    choices: {
      A: {
        label: 'Buka pintu dan terima Victor masuk',
        summary: 'Izinkan Victor bergabung sebagai penghuni ke-31 tanpa syarat tambahan.',
        outcome: 'Pintu kedap udara dibuka. Victor melangkah masuk dengan napas tersengal dan berterima kasih. Populasi bunker kini bertambah menjadi 31 orang.'
      },
      B: {
        label: 'Tolak Victor dan pertahankan pintu tertutup',
        summary: 'Demi keamanan dan daya tampung bunker, Victor tidak diizinkan masuk.',
        outcome: 'Interkom dimatikan dengan berat hati. Bayangan Victor perlahan menjauh dari layar kamera. Keputusan itu meninggalkan keheningan yang menekan dan memicu ketegangan di dalam kelompok.'
      },
      C: {
        label: 'Terima Victor dengan pengawasan ketat',
        summary: 'Izinkan Victor masuk (populasi 31), tetapi batasi akses dan awasi gerak-geriknya.',
        outcome: 'Victor diterima masuk setelah menjalani pemeriksaan barang bawaan dan ditempatkan di area yang diawasi. Populasi menjadi 31 orang dengan kewaspadaan tinggi.'
      },
      D: {
        label: 'Minta Victor menjelaskan latar belakangnya terlebih dahulu',
        summary: 'Buka sesi tanya jawab terbuka melalui interkom sebelum kelompok memutuskan.',
        getOutcome(state) {
          const intro = 'Victor menjelaskan asal-usulnya secara terbuka. ';
          return intro + (state.victorAccepted
            ? 'Kelompok memutuskan menerimanya dengan pengawasan. Populasi bunker kini 31 orang.'
            : 'Di tengah mandat yang lemah dan konflik soal aturan, kelompok tidak mencapai kepercayaan yang cukup. Victor tetap berada di luar.');
        }
      }
    }
  },

  6: {
    id: 6,
    title: 'SEGMENT 6 — DAYA YANG MENIPIS',
    subtitle: 'Sistem kelistrikan utama mendekati batas kritis sebelum bantuan tiba',
    getScene(state) {
      return [
        { type: 'narration', text: 'Alarm kuning menyala di panel ruang teknis. Indikator daya turun lebih cepat dari perkiraan, dan suara dengung generator sementara mulai tersendat.' },
        { type: 'dialogue', speaker: 'Marcus', text: 'Kita tidak bisa terus berjalan dengan kondisi sementara seperti ini. Saya bisa mencoba perbaikan penuh sekarang, atau kita beralih ke cadangan, atau kita hemat daya secara ketat.' },
        { type: 'dialogue', speaker: 'Dr. Elena', text: 'Apa pun pilihannya, jangan sampai sistem ventilasi dan air terganggu. Pasien medis tidak akan bertahan kalau sirkulasi udara melemah.' },
        { type: 'narration', text: 'Keputusan di ruang mesin ini akan menentukan ketahanan fisik bunker menghadapi fase paling genting.' }
      ];
    },
    choices: {
      A: {
        label: 'Minta Marcus memperbaiki generator utama',
        summary: 'Lakukan perbaikan menyeluruh untuk memulihkan sistem kelistrikan.',
        outcome: 'Marcus bekerja berjam-jam di ruang mesin dengan peralatan terbatas. Ketika ia menyalakan kembali sakelar utama, dengung generator kembali stabil. Sistem kelistrikan bunker berhasil diperbaiki.'
      },
      B: {
        label: 'Terapkan penghematan daya bertahap',
        summary: 'Kurangi beban lampu dan perangkat non-vital tanpa mematikan sistem utama.',
        outcome: 'Lampu di lorong samping dipadamkan. Generator sementara tetap bertahan, namun keterbatasan daya terus membayangi seluruh aktivitas bunker.'
      },
      C: {
        label: 'Aktifkan generator cadangan',
        summary: 'Pindahkan beban ke unit cadangan agar bunker tetap beroperasi.',
        outcome: 'Generator cadangan meraung pelan dan mengambil alih pasokan listrik. Bunker tetap beroperasi, meski kapasitasnya tidak sepenuhnya pulih seperti sistem utama.'
      },
      D: {
        label: 'Berlakukan penjatahan daya ketat',
        summary: 'Pangkas daya secara drastis di hampir semua sektor untuk memperpanjang cadangan.',
        outcome: 'Penjatahan daya ekstrem diberlakukan. Sebagian besar ruang menjadi gelap dan dingin, sementara sistem ventilasi kini berjalan di ambang daya minimum yang sangat rentan.'
      }
    }
  },

  7: {
    id: 7,
    title: 'SEGMENT 7 — KEBENARAN YANG TERSEMBUNYI',
    subtitle: 'Arsip evakuasi lama mengungkap masa lalu Daniel tepat saat peringatan ventilasi berbunyi',
    getScene(state) {
      const isS6D = state.choices[6] === 'D';
      const blocks = [
        { type: 'narration', text: 'Lampu bunker berkedip dua kali sebelum kembali redup. Bunyi generator terdengar tidak stabil. Di meja tengah, Samuel meletakkan map tua yang ditemukan di antara perlengkapan administrasi darurat.' },
        { type: 'narration', text: 'Daniel berdiri diam ketika melihat map itu.' },
        { type: 'dialogue', speaker: 'Samuel', text: 'Nama tempat ini ada di laporan evakuasi lama. Ini laporan yang melibatkanmu, Daniel?' },
        { type: 'dialogue', speaker: 'Daniel', text: 'Ada keputusan yang harus dibuat waktu itu. Jalur evakuasi terputus. Kendaraan terakhir tidak bisa kembali. Saya harus memilih siapa yang dibawa lebih dulu.' },
        { type: 'dialogue', speaker: 'Ethan', text: 'Dan siapa yang ditinggalkan?' },
        { type: 'dialogue', speaker: 'Daniel', text: 'Saya tidak akan mengatakan keputusan itu benar. Saya hanya bisa mengatakan bahwa saat itu saya tidak punya pilihan yang baik.' },
        { type: 'narration', text: 'Beberapa orang mulai berbicara bersamaan. Maya mengangkat tangan, meminta semua orang berhenti.' },
        { type: 'dialogue', speaker: 'Maya', text: 'Kita perlu tahu apa yang sebenarnya terjadi. Tapi kita juga perlu tahu apakah sistem bunker masih aman. Ada peringatan ventilasi yang belum ditangani.' },
        { type: 'narration', text: 'Marcus memeriksa panel. Ia melihat indikator yang terus turun.' },
        { type: 'dialogue', speaker: 'Marcus', text: 'Daya untuk ventilasi sedang turun. Kita masih punya waktu, tetapi tidak banyak. Saya perlu keputusan sekarang.' }
      ];
      if (isS6D) {
        blocks.push({
          type: 'warning',
          text: 'PERINGATAN KRITIS (Efek Penjatahan Daya S6-D): Karena penjatahan daya sebelumnya, sistem ventilasi sudah bergantung pada daya minimum. Jika perdebatan berubah menjadi konfrontasi langsung (Pilihan C), peringatan Marcus tidak akan sempat ditangani dan ventilasi akan mati total!'
        });
      }
      return blocks;
    },
    choices: {
      A: {
        label: 'Buka seluruh laporan kepada kelompok',
        summary: 'Minta Daniel menjelaskan isi laporan secara terbuka dari awal hingga akhir.',
        outcome: 'Daniel diminta menjelaskan laporan itu dari awal sampai akhir. Samuel mencatat kesaksian dan Maya memastikan informasi tidak dipotong. Kebenaran diketahui semua orang, memengaruhi cara kelompok menilai kepemimpinan.'
      },
      B: {
        label: 'Tunda kesimpulan dan lakukan pemeriksaan bersama',
        summary: 'Minta Samuel dan Maya mencocokkan dokumen dengan keterangan Daniel secara tertib.',
        outcome: 'Samuel dan Maya memeriksa dokumen serta mencocokkannya dengan keterangan Daniel. Kelompok belum memperoleh seluruh jawaban, tetapi prosesnya berjalan lebih teratur dan sistem ventilasi tetap terkendali.'
      },
      C: {
        label: 'Konfrontasi Daniel secara langsung',
        summary: 'Desak Daniel di hadapan semua orang mengenai apakah ia menyembunyikan fakta.',
        getOutcome(state) {
          if (state.choices[6] === 'D') {
            return 'Anda mendesak Daniel di hadapan semua orang. Percakapan menjadi tajam dan memanas. Dalam konfrontasi yang berlangsung, peringatan Marcus tidak segera ditangani—aliran udara berhenti dan tekanan sistem turun! Marcus berseru: "Ventilasi mati. Ini bukan alarm palsu. Kita tidak bisa tinggal di sini dalam kondisi seperti ini." Lampu darurat menyala, pintu ruang teknis ditutup. Bunker kini UNINHABITABLE (tidak lagi aman dihuni).';
          }
          return 'Anda meminta Daniel menjawab di hadapan semua orang apakah ia menyembunyikan fakta karena takut kehilangan kepemimpinan. Daniel mengakui ia tidak pernah menceritakan seluruh kejadian. Percakapan menjadi tajam dan memperlebar jarak di antara kelompok.';
        }
      },
      D: {
        label: 'Simpan laporan dan fokus pada evakuasi',
        summary: 'Tutup pembahasan masa lalu Daniel agar kelompok tetap fokus pada penyelamatan.',
        outcome: 'Dokumen disimpan kembali. Keputusan ini menjaga fokus jangka pendek dan mencegah keributan langsung, tetapi pertanyaan tentang masa lalu Daniel tetap menggantung tanpa jawaban.'
      }
    }
  },

  8: {
    id: 8,
    title: 'SEGMENT 8 — TRANSMISI TERAKHIR',
    subtitle: 'Sinyal penyelamat masuk—kualitas balasan menentukan nasib rute konvoi dan titik perlindungan',
    getScene(state) {
      const blocks = [
        { type: 'narration', text: 'Radio komunikasi mengeluarkan bunyi statis. Maya menoleh ke arah perangkat dan segera mengatur frekuensi. Suara operator dari luar terdengar terputus-putus.' },
        { type: 'dialogue', speaker: 'Operator Radio', text: 'Kami menerima sinyal kalian. Konfirmasi jumlah penyintas, kondisi akses, dan koordinat terakhir. Kendaraan evakuasi sedang disiapkan.' },
        { type: 'narration', text: 'Maya menatap peta yang terbentang di meja.' },
        { type: 'dialogue', speaker: 'Maya', text: 'Kita punya satu kesempatan untuk mengirim informasi yang benar. Kalau koordinat salah atau informasi tidak lengkap, mereka bisa kehilangan waktu.' },
        { type: 'dialogue', speaker: 'Daniel', text: 'Kita tidak bisa menunggu sampai semua hal pasti. Tapi kita juga tidak boleh mengirim sesuatu yang belum kita verifikasi.' }
      ];
      if (state.bunker.ventilation === 'failed') {
        blocks.push({
          type: 'warning',
          text: 'KONDISI BUNKER UNINHABITABLE: Ventilasi bunker telah mati total. Anda sangat membutuhkan titik perlindungan alternatif jika ada penyintas yang tidak mendapat kursi kendaraan evakuasi.'
        });
      }
      return blocks;
    },
    choices: {
      A: {
        label: 'Kirim balasan segera dengan informasi yang tersedia',
        summary: 'Kirim jumlah penyintas dan kondisi bunker secepatnya tanpa menunda.',
        outcome: 'Maya mengirim jumlah penyintas, kondisi bunker, dan kebutuhan mendesak. Pesan diterima. Tim penyelamat mengonfirmasi bahwa kendaraan pertama berkapasitas 20 kursi sedang bergerak menuju lokasi.'
      },
      B: {
        label: 'Verifikasi sinyal dan rute sebelum membalas',
        summary: 'Cocokkan frekuensi, titik koordinat, dan jalur masuk sebelum mengirim.',
        outcome: 'Maya mencocokkan frekuensi, titik koordinat, dan jalur masuk dengan teliti. Prosesnya lebih lambat, tetapi konfirmasi rute menjadi sangat kuat dan kendaraan pertama dipastikan menuju bunker.'
      },
      C: {
        label: 'Kirim koordinat seluruh penyintas dan titik perlindungan',
        summary: 'Sertakan peta fasilitas pemeliharaan bawah tanah & titik terakhir Victor (jika di luar).',
        getOutcome(state) {
          let text = 'Maya mengirim koordinat bunker dan lokasi fasilitas pemeliharaan bawah tanah yang tercantum pada peta teknis lama—ruang perlindungan darurat yang terhubung ke jalur servis di dekat bunker. Tim penyelamat mengonfirmasi koordinat dapat dijangkau.';
          if (!state.victorAccepted) {
            text += ' Karena Victor sebelumnya berada di luar, tim penyelamat juga memeriksa titik terakhirnya dan mengonfirmasi bahwa Victor telah ditemukan di sekitar titik perlindungan tersebut dalam keadaan aman!';
          }
          if (deriveBunkerLabel(state) === 'Uninhabitable') {
            text += ' Jika ada yang tertinggal saat kendaraan kedua berangkat, mereka dapat dipindahkan ke ruang perlindungan pemeliharaan ini.';
          }
          return text;
        }
      },
      D: {
        label: 'Tunda pengiriman sampai informasi dianggap lengkap',
        summary: 'Tahan transmisi untuk mengumpulkan data tambahan, berisiko melemahkan jendela sinyal.',
        outcome: 'Saat kelompok menunggu konfirmasi tambahan, jendela komunikasi melemah. Tim penyelamat tetap menemukan bunker dari sinyal darurat lama sehingga kendaraan pertama tetap tiba, namun jalur lanjutan setelah meninggalkan bunker gagal diverifikasi. Keselamatan 20 penumpang kendaraan pertama kelak tetap belum terkonfirmasi (in transit).'
      }
    }
  },

  9: {
    id: 9,
    title: 'SEGMENT 9 — DUA PULUH KURSI PERTAMA',
    subtitle: 'Kendaraan pertama tiba dengan kapasitas tepat 20 kursi',
    getScene(state) {
      const blocks = [
        { type: 'narration', text: 'Suara mesin berat terdengar dari lorong akses luar. Operator radio mengonfirmasi kendaraan pertama telah tiba di titik jemput dengan kapasitas tepat dua puluh kursi.' },
        { type: 'dialogue', speaker: 'Maya', text: 'Kita mendapat satu kesempatan untuk mengatur keberangkatan pertama. Dua puluh kursi. Anda dan saya harus tetap berada di sini terlebih dahulu untuk mengoordinasikan tahap berikutnya.' },
        { type: 'dialogue', speaker: 'Samuel', text: 'Semua mata melihat daftar ini. Kita harus menentukan siapa yang naik lebih dulu—dan memastikan tidak ada nama ganda atau orang yang tidak layak perjalanan.' }
      ];
      if (state.communication.delayed) {
        blocks.push({
          type: 'warning',
          text: 'CATATAN TRANSMISI (S8-D): Karena transmisi sebelumnya tertunda, rute lanjutan kendaraan pertama setelah meninggalkan bunker tidak terverifikasi.'
        });
      }
      return blocks;
    },
    choices: {
      A: {
        label: 'Prioritaskan penyintas rentan',
        summary: 'Anak-anak, lansia, dan penyintas medis didahulukan; sisa kursi ditentukan lewat undian.',
        outcome: 'Anak-anak (termasuk Noah), para lansia, serta Thomas dan penyintas medis lainnya diprioritaskan naik ke kendaraan pertama. Sisa kursi diisi melalui undian yang adil. Dua puluh penumpang berangkat.'
      },
      B: {
        label: 'Undian untuk semua yang memenuhi syarat',
        summary: 'Semua penghuni selain Anda dan Maya memiliki peluang yang sama.',
        outcome: 'Undian dilakukan secara terbuka bagi seluruh penghuni yang layak bepergian (selain Anda dan Maya). Dua puluh nama terpilih dan segera menuju kendaraan pertama.'
      },
      C: {
        label: 'Prioritaskan keterampilan penting',
        summary: 'Mekanik, tenaga medis, dan koordinator didahulukan; sisa kursi lewat undian.',
        outcome: 'Penghuni dengan keterampilan penting—termasuk Marcus, Dr. Elena, Daniel, dan para pekerja terampil—diprioritaskan untuk menjaga kelangsungan tahap evakuasi berikutnya, sementara sisa kursi diisi melalui undian.'
      },
      D: {
        label: 'Prioritaskan kesiapan perjalanan aktual',
        summary: 'Pilih berdasarkan kesiapan fisik dan kondisi aktual untuk melakukan perjalanan segera.',
        outcome: 'Berdasarkan pemeriksaan kesiapan perjalanan aktual di lapangan, dua puluh penumpang yang paling siap segera diberangkatkan dengan kendaraan pertama.'
      }
    }
  },

  10: {
    id: 10,
    title: 'SEGMENT 10 — PILIHAN TERAKHIR',
    subtitle: 'Kendaraan kedua hanya memiliki 9 kursi—seseorang harus tetap tinggal',
    getScene(state) {
      const remainingCount = state.initialPopulation - state.firstVehicleManifest.length - (state.victorAccepted ? 0 : 0);
      const presentCount = Object.values(state.people).filter(p => p.alive && p.location === 'bunker').length;
      const mustStay = Math.max(0, presentCount - 9);
      return [
        { type: 'narration', text: 'Suara mesin kendaraan pertama menghilang dari lorong luar. Kelompok yang tersisa berdiri di ruang utama. Sebagian kursi kosong. Daftar penghuni di tangan Samuel kini menjadi daftar orang yang belum berangkat.' },
        { type: 'dialogue', speaker: 'Operator Radio', text: 'Kendaraan kedua dapat mengangkut sembilan orang. Siapkan daftar akhir. Kami tidak dapat menjanjikan kendaraan ketiga.' },
        { type: 'narration', text: `Maya melihat daftar itu dan menghitung ulang nama-nama yang masih berada di bunker: tersisa ${presentCount} orang, sementara hanya ada 9 kursi.` },
        { type: 'dialogue', speaker: 'Maya', text: `Kita punya sembilan kursi. Dengan ${presentCount} orang yang masih di sini, berarti ${mustStay} orang harus tetap tinggal.` },
        { type: 'dialogue', speaker: 'Samuel', text: 'Kita harus memastikan keputusan ini tidak menghapus suara orang yang akan menanggung akibatnya.' }
      ];
    },
    choices: {
      A: {
        label: 'Terima tawaran Maya untuk tetap tinggal',
        summary: 'Maya bersedia tinggal menjaga komunikasi; jika butuh orang kedua, dicari lewat undian/sukarelawan.',
        outcome: 'Maya menyatakan secara sukarela bahwa ia bersedia tinggal untuk memastikan proses keberangkatan selesai dan komunikasi tetap berjalan selama mungkin. Daftar sembilan penumpang kendaraan kedua ditetapkan.'
      },
      B: {
        label: 'Lakukan undian untuk seluruh orang yang memenuhi syarat',
        summary: 'Tidak ada pengecualian untuk Anda maupun Maya; sembilan nama dipilih lewat undian.',
        outcome: 'Tidak ada pengecualian otomatis bagi siapa pun. Anda, Maya, dan semua yang tersisa masuk ke dalam daftar undian. Sembilan nama yang terpilih melangkah ke kendaraan kedua.'
      },
      C: {
        label: 'Minta persetujuan Maya dan keputusan kelompok',
        summary: 'Pastikan kesediaan Maya secara eksplisit dan libatkan kelompok menentukan bila ada orang kedua.',
        outcome: 'Maya menegaskan kembali kesediaannya secara sukarela tanpa paksaan. Kelompok kemudian menuntaskan penentuan daftar akhir untuk sembilan kursi kendaraan kedua.'
      },
      D: {
        label: 'Gantikan Maya dan tetap tinggal',
        summary: 'Anda menyatakan bersedia tinggal di belakang agar Maya dapat berangkat.',
        outcome: 'Anda menyatakan bersedia menggantikan Maya dan tetap tinggal di belakang. Maya dapat masuk dalam daftar keberangkatan kendaraan kedua, sementara Anda menyaksikan pintu kendaraan kedua bersiap ditutup.'
      }
    }
  }
};

function deriveBunkerLabel(state) {
  const b = state.bunker;
  if (b.ventilation === 'failed' || b.water === 'failed' || b.structure === 'critical' || b.structure === 'failed') return 'Uninhabitable';
  if (b.generator === 'temporary' || b.generator === 'backup_active' || b.generator === 'failed' || b.power === 'critical' || b.ventilation === 'impaired' || b.water === 'impaired' || b.structure === 'damaged') return 'Damaged';
  return 'Habitable';
}

const ENDING_NARRATIVES = {
  E01: {
    tierId: 'beyond_survival',
    tierLabel: 'Tier I — Beyond Survival',
    idTitle: 'Fajar Baru',
    epilogue: 'Seluruh penyintas berhasil diselamatkan dalam koordinasi yang solid. Kepemimpinan diterima sepenuhnya, kelompok tetap bersatu, dan bunker bertahan dalam kondisi layak huni hingga detik terakhir. Di luar tembok baja yang telah menunaikan tugasnya, fajar baru menyambut tanpa satu pun nyawa yang tertinggal dalam ketidakpastian.'
  },
  E02: {
    tierId: 'beyond_survival',
    tierLabel: 'Tier I — Beyond Survival',
    idTitle: 'Cahaya yang Bertahan',
    epilogue: 'Meski sistem bunker mengalami kerusakan dan harus bertahan dengan daya terbatas, kepercayaan terhadap kepemimpinan dan persatuan kelompok tidak pernah patah. Semua penyintas dipastikan aman—baik yang dievakuasi maupun yang bertahan di tempat yang masih cukup layak memberi perlindungan.'
  },
  E03: {
    tierId: 'a_new_beginning',
    tierLabel: 'Tier II — A New Beginning',
    idTitle: 'Keberangkatan yang Penuh Harap',
    epilogue: 'Kelompok melangkah menuju masa depan dengan persatuan yang utuh dan bunker yang tetap layak huni. Namun tidak semua orang bisa dipastikan keselamatannya—bayangan nasib di luar pintu atau mereka yang terpisah menjadi pengingat sunyi di balik keberhasilan evakuasi.'
  },
  E04: {
    tierId: 'a_new_beginning',
    tierLabel: 'Tier II — A New Beginning',
    idTitle: 'Penyelamatan yang Terbelah',
    epilogue: 'Semua penyintas berhasil mencapai lokasi aman dan bunker tetap layak huni, namun luka perselisihan di antara kelompok belum sepenuhnya sembuh. Mereka selamat secara fisik, tetapi membawa perpecahan yang harus diselesaikan setelah badai berlalu.'
  },
  E05: {
    tierId: 'a_new_beginning',
    tierLabel: 'Tier II — A New Beginning',
    idTitle: 'Pertanyaan tentang Kepemimpinan',
    epilogue: 'Seluruh penyintas selamat dan bunker tetap utuh, namun cara komando diambil atau dijalankan meninggalkan tanda tanya besar di benak kelompok. Persatuan masih terjaga, tetapi legitimasi kepemimpinan akan terus diuji di babak kehidupan berikutnya.'
  },
  E06: {
    tierId: 'fragile_hope',
    tierLabel: 'Tier III — Fragile Hope',
    idTitle: 'Kemenangan yang Hampa',
    epilogue: 'Bunker tetap kokoh dan kelompok di dalam tetap bersatu, namun penundaan transmisi membuat dua puluh penumpang kendaraan pertama berangkat tanpa konfirmasi rute lanjutan. Mereka tidak dinyatakan gugur, tetapi ketiadaan kabar mengubah keberhasilan evakuasi menjadi penantian yang menyiksa.'
  },
  E07: {
    tierId: 'fragile_hope',
    tierLabel: 'Tier III — Fragile Hope',
    idTitle: 'Hari Esok yang Tak Pasti',
    epilogue: 'Dengan bunker yang rusak, kepemimpinan yang dipertanyakan, dan hanya sebagian penyintas yang dapat dipastikan keselamatannya, kelompok bertahan di atas fondasi yang rapuh. Persatuan menjadi satu-satunya pegangan di tengah ketidakpastian hari esok.'
  },
  E08: {
    tierId: 'fragile_hope',
    tierLabel: 'Tier III — Fragile Hope',
    idTitle: 'Aliansi yang Retak',
    epilogue: 'Kepemimpinan memang masih diakui secara formal, tetapi perpecahan kelompok, kerusakan bunker, dan nasib sebagian penyintas yang belum terkonfirmasi membuat aliansi yang dibangun sejak hari pertama retak di ujung jalan.'
  },
  E09: {
    tierId: 'fragile_hope',
    tierLabel: 'Tier III — Fragile Hope',
    idTitle: 'Perlindungan dalam Keraguan',
    epilogue: 'Ventilasi bunker telah mati total sehingga fasilitas utama tidak lagi layak dihuni. Berkat koordinat yang dikirim tepat waktu, mereka yang tertinggal berhasil berpindah ke ruang perlindungan pemeliharaan yang aman. Semua selamat, meski dalam keraguan dan keterbelahan kelompok.'
  },
  E10: {
    tierId: 'fragile_hope',
    tierLabel: 'Tier III — Fragile Hope',
    idTitle: 'Tatanan yang Rapuh',
    epilogue: 'Meski bunker tetap layak huni dan kelompok masih berusaha menjaga persatuan, legitimasi kepemimpinan telah ditolak sepenuhnya. Sebagian penyintas memang aman, tetapi tatanan sosial di antara mereka berdiri di atas es yang sangat tipis.'
  },
  E11: {
    tierId: 'broken_shelter',
    tierLabel: 'Tier IV — Broken Shelter',
    idTitle: 'Bunker yang Bermusuhan',
    epilogue: 'Konflik yang dibiarkan berlarut, penolakan, dan konfrontasi mengubah ketegangan menjadi permusuhan terbuka. Di dalam bunker yang rusak dan dengan hanya sebagian penyintas yang terkonfirmasi selamat, tidak ada lagi rasa saling percaya.'
  },
  E12: {
    tierId: 'broken_shelter',
    tierLabel: 'Tier IV — Broken Shelter',
    idTitle: 'Pemimpin yang Tak Diinginkan',
    epilogue: 'Secara teknis seluruh penyintas berada di tempat yang aman meski bunker mengalami kerusakan. Namun kepemimpinan telah ditolak dan kelompok terbelah—sebuah penyelamatan yang berhasil secara angka, tetapi gagal menjaga kepercayaan manusia di dalamnya.'
  },
  E13: {
    tierId: 'broken_shelter',
    tierLabel: 'Tier IV — Broken Shelter',
    idTitle: 'Di Balik Reruntuhan',
    epilogue: 'Bunker tidak lagi dapat dihuni akibat kegagalan sistem, otoritas kepemimpinan ditolak, dan permusuhan melumpuhkan kerja sama. Hanya sebagian penyintas yang berhasil mencapai lokasi aman, meninggalkan reruntuhan sistem yang gagal.'
  },
  E14: {
    tierId: 'broken_shelter',
    tierLabel: 'Tier IV — Broken Shelter',
    idTitle: 'Harga dari Otoritas',
    epilogue: 'Kepemimpinan masih bertahan di atas kertas, namun kelompok telah jatuh ke dalam permusuhan terbuka, bunker mengalami kerusakan, dan mayoritas penyintas—termasuk konvoi pertama yang kehilangan kontak—belum dapat dipastikan keselamatannya.'
  },
  E15: {
    tierId: 'total_collapse',
    tierLabel: 'Tier V — Total Collapse',
    idTitle: 'Keheningan Terakhir',
    epilogue: 'Kepemimpinan ditolak, kelompok terpecah oleh permusuhan, ventilasi bunker mati total, dan mayoritas penyintas belum mencapai tempat aman yang terkonfirmasi. Di balik pintu baja yang dingin, hanya tersisa keheningan dari keputusan-keputusan yang gagal menyelamatkan keadaan.'
  },
  E16: {
    tierId: 'total_collapse',
    tierLabel: 'Tier V — Total Collapse',
    idTitle: 'Tak Ada yang Memimpin',
    epilogue: 'Dengan legitimasi yang dipertanyakan tanpa arah, permusuhan di antara sesama penyintas, bunker yang tidak lagi layak huni, dan mayoritas penyintas yang nasibnya tak terkonfirmasi, tidak ada lagi sosok yang mampu menyatukan sisa-sisa harapan.'
  }
};

// Epilog untuk ending yang tidak cocok persis: disusun hanya dari fakta aktual.
const AXIS_SENTENCES = {
  leadership: {
    Accepted: 'Kepemimpinan tetap diterima oleh kelompok.',
    Questioned: 'Legitimasi kepemimpinan masih dipertanyakan.',
    Rejected: 'Kelompok telah menolak kepemimpinan yang ada.'
  },
  unity: {
    United: 'Kelompok tetap bersatu.',
    Divided: 'Kelompok terbelah oleh perselisihan yang belum selesai.',
    Hostile: 'Ketegangan telah berubah menjadi permusuhan terbuka.'
  },
  evacuation: {
    'All Safe': 'Semua orang terkonfirmasi aman, baik yang dievakuasi maupun yang tinggal di tempat berlindung.',
    'Some Safe': 'Tidak semua orang dapat dipastikan keselamatannya.',
    'Majority Not Saved': 'Sebagian besar orang belum terkonfirmasi mencapai tempat aman. Nasib mereka belum diketahui.'
  },
  bunker: {
    Habitable: 'Bunker masih layak dihuni.',
    Damaged: 'Bunker mengalami kerusakan atau keterbatasan sistem.',
    Uninhabitable: 'Bunker utama tidak lagi layak dihuni.'
  }
};

function getEpilogue(ending, actual) {
  if (ending.exact) return ENDING_NARRATIVES[ending.id].epilogue;
  return ['leadership', 'unity', 'evacuation', 'bunker']
    .map(axis => AXIS_SENTENCES[axis][actual[axis]])
    .join(' ');
}

const _narrativeExports = {
  getEpilogue,
  SEGMENT_META,
  PERSON_LABELS,
  SEGMENTS,
  ENDING_NARRATIVES,
  getPersonDisplayName
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = _narrativeExports;
}
if (typeof window !== 'undefined') {
  window.LastShelterNarrative = _narrativeExports;
}
