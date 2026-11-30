import { ProjectCaseStudy } from "@/lib/types";

// Satu sumber data project: dipakai section "Project Pilihan" di homepage
// DAN halaman case study app/projects/[slug]. Tambah project = tambah 1 objek di sini.
//
// Angka dan detail di bawah diambil dari artikel blog di posts/. Bagian yang belum
// ada datanya ditandai TODO di komentar (tidak tampil di website).

export const projects: ProjectCaseStudy[] = [
  {
    slug: "sentiment-analysis",
    num: "01",
    title: "Sentiment Analysis",
    category: "Machine Learning · NLP",
    tagline:
      "Analisis sentimen review aplikasi Indonesia menggunakan LSTM Bi-directional, akurasi 91% pada dataset Gojek & Shopee.",
    stack: ["Python", "TensorFlow", "Streamlit", "Pandas", "NumPy"],
    diagram: { layout: "chain", steps: ["Review", "Preprocess", "Bi-LSTM", "Sentimen"], highlight: 2 },
    metrics: [
      { value: "91%", label: "Akurasi validasi" },
      { value: "0.89", label: "F1-score" },
      { value: "15K", label: "Review dilatih" },
    ],
    problem:
      "Review aplikasi di Play Store masuk ribuan setiap hari dan sebagian besar ditulis dalam bahasa informal: \"gokilll bgt\", \"ga bisa login mulu\". Membacanya satu per satu tidak mungkin, padahal di situlah keluhan dan kepuasan pengguna tercatat.",
    approach:
      "Preprocessing teks berbahasa Indonesia (normalisasi kata, kamus slang, pembersihan noise, tokenisasi), lalu melatih LSTM Bi-directional yang membaca kalimat dari dua arah untuk menangkap konteks. Model dilatih 20 epoch pada 15.000 review dan dibungkus menjadi demo interaktif dengan Streamlit.",
    architecture: [
      "Pengumpulan & labeling review Gojek dan Shopee (positif, netral, negatif)",
      "Pipeline preprocessing: normalisasi, kamus slang, tokenisasi, embedding",
      "Model LSTM Bi-directional dua lapis (TensorFlow/Keras)",
      "Demo interaktif dengan Streamlit",
    ],
    result: [
      "Akurasi validasi 91% (training 94%)",
      "F1-score 0.89 pada tiga kelas sentimen",
      "Data bersih + model sederhana (88%) ternyata mengalahkan model kompleks + data kotor (79%)",
    ],
    postSlug: "sentiment-analysis-indonesia",
    // TODO: isi link demo Streamlit & repo GitHub kalau sudah publik.
    demoUrl: "",
    repoUrl: "",
  },
  {
    slug: "n8n-lead-automation",
    num: "02",
    title: "n8n Lead Automation",
    category: "Workflow Automation",
    tagline:
      "Workflow otomasi lead form berbasis webhook: integrasi Google Sheets, notifikasi Slack, dan SMS via Twilio. Self-hosted di Railway.",
    stack: ["n8n", "Railway", "Twilio", "Google Sheets", "Slack"],
    diagram: { layout: "fanout", source: "Form", hub: "n8n", branches: ["Sheets", "Slack", "Twilio"] },
    metrics: [
      { value: "<5 mnt", label: "Waktu respons tim" },
      { value: "4 jam", label: "Waktu respons sebelumnya" },
    ],
    problem:
      "Lead dari form website diproses manual: dicatat ke spreadsheet satu per satu, dan tim sales baru tahu ada calon klien jauh setelah form dikirim. Rata-rata waktu respons tim sekitar 4 jam.",
    approach:
      "Membangun workflow otomatis: setiap submission form masuk lewat webhook, langsung dicatat ke Google Sheets, tim mendapat notifikasi Slack real-time, dan calon lead menerima pesan konfirmasi otomatis via Twilio. Seluruh workflow di-host sendiri di Railway agar hemat biaya dan fleksibel.",
    architecture: [
      "Form submission → webhook trigger (n8n)",
      "Node validasi & transformasi data",
      "Tulis ke Google Sheets (log lead)",
      "Notifikasi tim via Slack",
      "Pesan konfirmasi otomatis via Twilio",
      "Hosting: Railway (self-hosted n8n instance)",
    ],
    result: [
      "Waktu respons tim turun dari rata-rata 4 jam ke di bawah 5 menit",
      "Ratusan lead diproses otomatis tanpa satu pun terlewat",
    ],
    postSlug: "n8n-lead-automation",
    demoUrl: "",
    repoUrl: "",
  },
  {
    slug: "htl-reactor-ai-control",
    num: "03",
    title: "HTL Reactor AI Control",
    category: "IoT · AI Control",
    tagline:
      "Sistem kontrol reaktor Hydrothermal Liquefaction menggunakan sensor NIR dan model AI untuk monitoring parameter secara real-time.",
    stack: ["Python", "Arduino", "NIR Sensor"],
    diagram: { layout: "chain", steps: ["Reaktor", "Sensor NIR", "Arduino", "Model AI"], highlight: 3, feedback: "kontrol adaptif" },
    problem:
      "Reaktor HTL (Hydrothermal Liquefaction) untuk pengolahan limbah pangan perlu pemantauan parameter proses secara presisi agar hasil konversi optimal. Pemantauan manual sulit menangkap perubahan kondisi secara real-time.",
    // TODO: sebutkan jenis model AI (regresi, PID adaptif berbasis ML, dsb) dan
    // parameter yang dikendalikan (suhu, tekanan, waktu tinggal).
    approach:
      "Memasang sensor NIR (Near-Infrared) pada reaktor untuk membaca komposisi bahan secara non-invasif. Data dikirim ke mikrokontroler Arduino, lalu diproses model AI untuk kontrol adaptif parameter proses.",
    architecture: [
      "Sensor NIR membaca komposisi bahan secara real-time",
      "Mikrokontroler Arduino sebagai jembatan sensor ↔ sistem kontrol",
      "Model AI memproses data sensor untuk keputusan kontrol adaptif",
      "Dashboard monitoring parameter proses",
    ],
    // TODO: peningkatan efisiensi konversi (angka), dan konteks riset (skripsi, kompetisi, publikasi).
    result: [],
    demoUrl: "",
    repoUrl: "",
  },
  {
    slug: "abko",
    num: "04",
    title: "ABKO",
    category: "IoT · Monitoring",
    tagline:
      "Sistem IoT monitoring dan kontrol kesehatan buah: penimbangan otomatis dan pemantauan suhu ruang penyimpanan.",
    stack: ["Python", "Arduino", "Load Cell", "DHT12"],
    diagram: { layout: "fanin", inputs: ["Load cell", "DHT12"], hub: "Arduino", output: "Monitoring" },
    // TODO: perkuat dengan konteks asli (untuk siapa, skala penyimpanan, dsb).
    problem:
      "Kesehatan buah di penyimpanan dipengaruhi suhu ruang dan terlihat dari perubahan beratnya. Memantau keduanya secara manual dan terus-menerus sulit dilakukan.",
    approach:
      "Sensor load cell menimbang buah, sensor DHT12 membaca suhu dan kelembapan ruang penyimpanan. Arduino mengumpulkan kedua data tersebut, lalu Python mengolahnya untuk monitoring dan kontrol kondisi penyimpanan.",
    architecture: [
      "Sensor load cell untuk penimbangan buah",
      "Sensor DHT12 untuk suhu & kelembapan penyimpanan",
      "Arduino sebagai pengumpul data sensor",
      "Python untuk pengolahan data & monitoring",
    ],
    // TODO: hasil terukur (akurasi timbangan, rentang suhu yang dijaga, dsb).
    result: [],
    demoUrl: "",
    repoUrl: "",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
