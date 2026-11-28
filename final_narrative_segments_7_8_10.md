# THE LAST SHELTER — Final Narrative Integration
## Segments 7, 8, and 10 | v2.2 Narrative Lock

Dokumen ini menyelesaikan naskah untuk tiga segmen yang memiliki pemicu naratif tambahan di Engine v2.2. Segment 1–6 dan 9 tetap mengikuti naskah yang telah disepakati. Tidak ada karakter bernama baru, tidak ada perubahan jumlah penyintas, dan tidak ada perubahan kapasitas kendaraan.

---

# SEGMENT 7 — THE HIDDEN TRUTH

## Fungsi segmen
Membuka fakta tentang keputusan evakuasi Daniel pada masa lalu. Segmen ini menguji kepercayaan terhadap koordinator, bukan sekadar menentukan apakah Daniel orang baik atau buruk. Pilihan juga menentukan apakah konflik dapat dikelola atau berkembang menjadi perpecahan.

## Adegan

Lampu bunker berkedip dua kali sebelum kembali redup. Bunyi generator terdengar tidak stabil. Di meja tengah, Samuel meletakkan map tua yang ditemukan di antara perlengkapan administrasi darurat.

Daniel berdiri diam ketika melihat map itu.

**Samuel:** "Nama tempat ini ada di laporan evakuasi lama. Ini laporan yang melibatkanmu, Daniel?"

Daniel tidak langsung menjawab.

**Daniel:** "Ada keputusan yang harus dibuat waktu itu. Jalur evakuasi terputus. Kendaraan terakhir tidak bisa kembali. Saya harus memilih siapa yang dibawa lebih dulu."

**Ethan:** "Dan siapa yang ditinggalkan?"

**Daniel:** "Saya tidak akan mengatakan keputusan itu benar. Saya hanya bisa mengatakan bahwa saat itu saya tidak punya pilihan yang baik."

Beberapa orang mulai berbicara bersamaan. Maya mengangkat tangan, meminta semua orang berhenti.

**Maya:** "Kita perlu tahu apa yang sebenarnya terjadi. Tapi kita juga perlu tahu apakah sistem bunker masih aman. Ada peringatan ventilasi yang belum ditangani."

Marcus memeriksa panel. Ia melihat indikator yang terus turun.

**Marcus:** "Daya untuk ventilasi sedang turun. Kita masih punya waktu, tetapi tidak banyak. Saya perlu keputusan sekarang."

### Cabang kondisi khusus: pilihan Segment 6 adalah D

Jika pemain sebelumnya memilih **Segment 6-D (Power Rationing)**, sistem ventilasi sudah bergantung pada daya minimum. Dalam konfrontasi yang berlangsung, peringatan Marcus tidak segera ditangani. Ketika kelompok terus berdebat, aliran udara berhenti dan tekanan sistem turun.

**Marcus:** "Ventilasi mati. Ini bukan alarm palsu. Kita tidak bisa tinggal di sini dalam kondisi seperti ini."

Lampu darurat menyala. Pintu ruang teknis ditutup untuk membatasi kerusakan. Bunker kini tidak lagi aman dihuni. Ini adalah konsekuensi langsung dari keterbatasan daya yang tidak ditangani, bukan kecelakaan acak.

Jika pilihan Segment 6 bukan D, indikator ventilasi tetap bermasalah sesuai kondisi sistem, tetapi kegagalan total ini tidak terjadi hanya karena adegan konfrontasi.

## Pilihan pemain

**A. Buka seluruh laporan kepada kelompok.**

Daniel diminta menjelaskan laporan itu dari awal sampai akhir. Samuel mencatat kesaksian dan Maya memastikan informasi tidak dipotong. Kebenaran diketahui semua orang, tetapi cara Daniel menangani masa lalunya akan memengaruhi penilaian kelompok.

Event: `truth_publicly_revealed`.

**B. Tunda kesimpulan dan lakukan pemeriksaan bersama.**

Pemain meminta Samuel dan Maya memeriksa dokumen serta mencocokkannya dengan keterangan Daniel. Kelompok belum memperoleh seluruh jawaban, tetapi prosesnya lebih teratur.

Event: `truth_under_investigation`.

**C. Konfrontasi Daniel secara langsung.**

Pemain meminta Daniel menjawab di hadapan semua orang: apakah ia menyembunyikan fakta itu karena takut kehilangan kepemimpinan? Daniel mengakui bahwa ia tidak pernah menceritakan seluruh kejadian. Percakapan menjadi tajam. Jika pelanggaran aturan sebelumnya dibiarkan dan Victor juga ditolak, konfrontasi ini mempercepat permusuhan kelompok.

Event: `truth_confrontation`.

Jika Segment 6-D juga dipilih, adegan ini menjadi saat kelompok gagal merespons peringatan ventilasi. Bunker menjadi Uninhabitable.

**D. Simpan laporan dan fokus pada evakuasi.**

Pemain memutuskan bahwa kelompok belum memiliki waktu untuk membahas masa lalu Daniel. Dokumen disimpan. Keputusan ini menjaga fokus jangka pendek, tetapi pertanyaan tentang Daniel tetap belum terjawab.

Event: `truth_withheld`.

## Penutup segmen

Radio komunikasi mengeluarkan bunyi statis. Maya menoleh ke arah perangkat.

**Maya:** "Kita mendapat sinyal dari luar. Mereka meminta konfirmasi lokasi dan jumlah orang yang masih berada di bunker. Kita harus menjawab sekarang."

Layar radio menampilkan empat opsi respons.

---

# SEGMENT 8 — THE FINAL TRANSMISSION

## Fungsi segmen
Menentukan kualitas komunikasi terakhir dengan tim penyelamat. Pilihan ini tidak mengubah kapasitas kendaraan. Pilihan menentukan apakah koordinat, rute, dan nasib orang di luar bunker dapat dikonfirmasi.

## Adegan

Maya mengatur frekuensi radio. Suara operator dari luar terdengar terputus-putus.

**Operator Radio:** "Kami menerima sinyal kalian. Konfirmasi jumlah penyintas, kondisi akses, dan koordinat terakhir. Kendaraan evakuasi sedang disiapkan."

Maya menatap peta yang terbentang di meja.

**Maya:** "Kita punya satu kesempatan untuk mengirim informasi yang benar. Kalau koordinat salah atau informasi tidak lengkap, mereka bisa kehilangan waktu."

Daniel melihat ke arah kelompok.

**Daniel:** "Kita tidak bisa menunggu sampai semua hal pasti. Tapi kita juga tidak boleh mengirim sesuatu yang belum kita verifikasi."

## Pilihan pemain

**A. Kirim balasan segera dengan informasi yang tersedia.**

Maya mengirim jumlah penyintas, kondisi bunker, dan kebutuhan mendesak. Pesan diterima. Tim penyelamat mengonfirmasi bahwa mereka sedang bergerak menuju lokasi.

Event: `transmission_reply_sent`.

**B. Verifikasi sinyal dan rute sebelum membalas.**

Pemain meminta Maya mencocokkan frekuensi, titik koordinat, dan jalur masuk. Prosesnya lebih lambat, tetapi konfirmasi rute menjadi lebih kuat. Tim penyelamat menerima informasi yang sudah diperiksa.

Event: `transmission_verified`.

**C. Kirim koordinat seluruh penyintas dan titik perlindungan.**

Pemain meminta Maya mengirim koordinat bunker, titik terakhir Victor terlihat jika Victor ditolak, dan lokasi fasilitas pemeliharaan bawah tanah yang tercantum pada peta teknis lama.

Maya menemukan penanda fasilitas tersebut. Fasilitas itu merupakan ruang perlindungan pemeliharaan yang terhubung ke jalur servis di dekat bunker. Tempat ini bukan bunker kedua dan bukan kendaraan tambahan. Ruang tersebut memiliki perlindungan dasar dan dapat digunakan sementara jika bunker utama tidak lagi aman.

Tim penyelamat mengonfirmasi bahwa koordinat dapat dijangkau. Jika Victor berada di luar dan belum diterima masuk, tim juga mengonfirmasi bahwa ia telah ditemukan di sekitar titik perlindungan tersebut dan berada dalam keadaan aman.

Jika bunker kemudian dinyatakan Uninhabitable, orang-orang yang tidak memperoleh kursi kendaraan dapat dipindahkan ke fasilitas pemeliharaan ini setelah kendaraan kedua berangkat.

Event: `survivor_coordinates_sent`.

**D. Tunda pengiriman sampai informasi dianggap lengkap.**

Pemain meminta Maya menunggu konfirmasi tambahan. Namun, jendela komunikasi melemah. Tim penyelamat masih menerima sinyal darurat lama dan tetap menemukan bunker, sehingga kendaraan pertama tetap tiba. Akan tetapi, jalur lanjutan kendaraan setelah meninggalkan bunker tidak berhasil diverifikasi.

Maya tidak menyatakan bahwa kendaraan itu hancur atau seluruh penumpangnya meninggal. Yang dapat dipastikan hanyalah kendaraan pertama berangkat, lalu kehilangan kontak. Sampai akhir cerita, keselamatan 20 penumpangnya belum terkonfirmasi.

Event: `transmission_delayed`, `first_convoy_lost_contact`, `first_convoy_route_unverified`.

## Penutup segmen

Suara operator kembali terdengar.

**Operator Radio:** "Kendaraan pertama akan mencapai lokasi kalian. Kapasitasnya dua puluh orang. Siapkan daftar penumpang dan kondisi setiap orang."

Maya mematikan radio.

**Maya:** "Kita mendapat satu kesempatan untuk mengatur keberangkatan pertama. Dua puluh kursi. Kita harus tahu siapa yang paling membutuhkan perjalanan ini dan siapa yang masih harus tinggal untuk mengoordinasikan tahap berikutnya."

---

# TRANSISI SEGMENT 9 — THE TWENTY SEATS

Segment 9 tetap menggunakan empat keputusan yang telah disepakati:

- **A. Prioritaskan penyintas rentan.** Anak-anak, lansia, dan orang dengan kebutuhan medis diprioritaskan. Kursi tersisa ditentukan melalui undian.
- **B. Undian untuk semua yang memenuhi syarat.** Semua orang yang layak bepergian memiliki peluang yang sama.
- **C. Prioritaskan keterampilan penting.** Orang dengan keterampilan penting bagi kelangsungan hidup dan evakuasi diprioritaskan. Kursi tersisa ditentukan melalui undian.
- **D. Prioritaskan kesiapan perjalanan.** Prioritas berdasarkan kondisi medis dan kesiapan aktual untuk melakukan perjalanan, bukan penilaian nilai seseorang.

Kapasitas tetap 20. Pemain dan Maya tidak masuk kendaraan pertama selama keduanya masih hidup, berada di bunker, dan mampu menjalankan tugas koordinasi. Jika salah satu tidak mampu, tugasnya dialihkan secara masuk akal. Daniel tetap menjadi koordinator jika ia dipilih sebagai pemimpin pada Segment 1.

Setelah kendaraan pertama berangkat, radio kembali menyala. Operator menyampaikan bahwa kendaraan kedua sedang disiapkan dan memiliki sembilan kursi. Informasi ini menjadi pembuka Segment 10.

---

# SEGMENT 10 — THE FINAL CHOICE

## Fungsi segmen
Menentukan siapa yang berangkat dengan kendaraan kedua dan siapa yang tetap tinggal. Ini bukan ujian moral dengan satu jawaban benar. Setiap pilihan memiliki konsekuensi nyata terhadap pemain, Maya, dan orang-orang yang tersisa.

## Adegan

Suara mesin kendaraan pertama menghilang dari lorong luar. Kelompok yang tersisa berdiri di ruang utama. Sebagian kursi kosong. Daftar penghuni di tangan Samuel kini menjadi daftar orang yang belum berangkat.

Radio menyala.

**Operator Radio:** "Kendaraan kedua dapat mengangkut sembilan orang. Siapkan daftar akhir. Kami tidak dapat menjanjikan kendaraan ketiga."

Maya melihat daftar itu. Ia menghitung ulang nama-nama yang masih berada di bunker.

**Maya:** "Kita punya sembilan kursi. Jumlah orang yang tersisa bergantung pada siapa yang sudah berangkat dan siapa yang masih mampu melakukan perjalanan. Kalau ada lebih dari sembilan orang, seseorang harus tetap tinggal. Mungkin lebih dari satu."

**Samuel:** "Kita harus memastikan keputusan ini tidak menghapus suara orang yang akan menanggung akibatnya."

Daniel, jika masih menjadi koordinator, meminta kelompok memberi perhatian pada daftar akhir. Jika pemain memimpin, pemain mengambil peran tersebut. Jika legitimasi kepemimpinan sudah melemah, pertemuan berlangsung dengan ketegangan yang sesuai dengan keadaan kelompok.

## Pilihan pemain

**A. Terima tawaran Maya untuk tetap tinggal.**

Maya menyatakan bahwa ia bersedia tinggal untuk memastikan proses keberangkatan selesai dan komunikasi dengan tim penyelamat tetap berjalan selama mungkin. Persetujuannya harus dinyatakan secara sukarela dan tidak boleh dipaksakan.

Jika hanya satu orang harus tinggal, Maya menjadi orang tersebut. Jika dua orang harus tinggal, kelompok mencari sukarelawan kedua. Jika tidak ada sukarelawan, orang kedua ditentukan melalui undian di antara mereka yang memenuhi syarat.

Event: `maya_volunteers`, `voluntary_stay_process`.

**B. Lakukan undian untuk seluruh orang yang memenuhi syarat.**

Tidak ada pengecualian otomatis untuk pemain atau Maya. Semua orang yang masih berada di bunker dan layak melakukan perjalanan masuk ke daftar undian. Sembilan orang terpilih berangkat. Jika jumlah orang yang memenuhi syarat tidak melebihi sembilan, semua berangkat.

Event: `second_evacuation_lottery`.

**C. Minta persetujuan Maya dan keputusan kelompok.**

Pemain meminta Maya menyatakan kembali apakah ia sungguh bersedia tinggal. Setelah itu, kelompok menentukan apakah ada orang kedua yang perlu tinggal. Jika kelompok mencapai kesepakatan, keputusan dijalankan. Jika terjadi kebuntuan, orang kedua dipilih melalui undian di antara mereka yang memenuhi syarat.

Persetujuan Maya tidak boleh dianggap ada jika ia tidak menyatakannya dengan jelas. Jika Maya tidak tersedia atau tidak mampu tinggal, kelompok harus menentukan pengganti melalui proses yang sama.

Event: `maya_voluntary_consent_confirmed`, `group_second_stay_decision`.

**D. Gantikan Maya dan tetap tinggal.**

Pemain menyatakan bersedia menggantikan Maya dan tinggal di belakang. Maya dapat berangkat jika memenuhi syarat perjalanan. Jika masih ada orang kedua yang harus tinggal, kelompok menentukan orang tersebut secara terpisah. Tidak ada jaminan bahwa pemain akan mendapat kesempatan evakuasi berikutnya.

Event: `player_volunteers_to_stay`, `player_left_behind`.

## Konsekuensi akhir

Setelah kendaraan kedua berangkat, Samuel memeriksa daftar akhir. Tidak ada orang yang boleh muncul di dua manifest kendaraan. Tidak ada orang yang sudah meninggal atau tidak layak bepergian yang boleh dicatat sebagai penumpang.

Jika bunker masih Habitable atau Damaged, orang yang tertinggal hanya dapat disebut aman apabila kondisi bunker memang masih memungkinkan mereka tinggal dengan aman.

Jika bunker Uninhabitable dan koordinat fasilitas pemeliharaan telah dikirim pada Segment 8-C, orang yang tertinggal dipindahkan ke ruang perlindungan pemeliharaan. Jika koordinat tidak pernah dikirim, cerita tidak boleh menganggap fasilitas itu tersedia atau aman bagi mereka.

Jika kendaraan pertama kehilangan kontak akibat Segment 8-D, keselamatan 20 penumpangnya tetap belum terkonfirmasi. Cerita tidak boleh mengubah ketidakpastian itu menjadi kepastian hidup atau mati tanpa bukti tambahan.

## Adegan penutup sebelum ending

Pintu kendaraan kedua tertutup. Suara mesin perlahan menjauh.

Orang-orang yang berangkat membawa harapan yang belum tentu utuh. Orang-orang yang tinggal harus menghadapi tempat yang tersisa dan segala konsekuensinya.

Samuel melihat daftar di tangannya. Ia tidak merobeknya. Ia melipatnya dengan hati-hati.

**Samuel:** "Kita menghitung kursi. Kita menghitung persediaan. Kita menghitung waktu. Tapi pada akhirnya, setiap angka di daftar ini adalah seseorang."

Layar meredup. Sistem menghitung keadaan akhir berdasarkan fakta yang benar-benar terjadi: legitimasi kepemimpinan, persatuan kelompok, keselamatan penyintas, kondisi bunker, dan nasib setiap karakter.

**THE END — [ENDING TITLE]**

---

## Kontinuitas wajib untuk implementasi

1. Segment 7 hanya memicu kegagalan ventilasi total jika Segment 6-D diikuti Segment 7-C. Teks harus menampilkan kegagalan tersebut secara eksplisit.
2. Segment 8-D berarti kendaraan pertama tetap tiba dan berangkat dengan 20 penumpang, tetapi keselamatan lanjutan mereka belum terkonfirmasi. Jangan menyebut mereka meninggal.
3. Segment 8-C mengirim koordinat fasilitas pemeliharaan yang sudah tercatat pada peta teknis. Fasilitas ini hanya menjadi tempat perlindungan alternatif jika bunker Uninhabitable.
4. Segment 8-C dapat mengonfirmasi Victor aman jika ia ditolak dan masih berada di luar.
5. Segment 9 tetap 20 kursi. Pemain dan Maya dikecualikan dari kendaraan pertama selama keduanya hadir dan mampu menjalankan tugas koordinasi.
6. Segment 10 tetap 9 kursi. Jika lebih dari sembilan orang memenuhi syarat, orang yang tinggal ditentukan oleh pilihan dan prosedur yang dijelaskan.
7. Jangan menambahkan kematian, karakter bernama, kendaraan ketiga, atau perubahan jumlah penyintas melalui teks ini.
8. Ending resolver tidak boleh mengubah fakta cerita demi mencocokkan judul ending.
