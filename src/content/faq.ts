export const generalFaq = [
  {
    question: "Layanan apa yang paling cocok untuk memulai?",
    answer:
      "Untuk sebagian besar bisnis, kami menyarankan mulai dari fondasi digital (website dan lead capture) atau dashboard sederhana, sebelum masuk ke sistem yang lebih kompleks seperti ERP.",
  },
  {
    question: "Apakah SAKA hanya melayani perusahaan besar?",
    answer:
      "Tidak. SAKA melayani bisnis dari skala UMKM yang sedang tumbuh hingga perusahaan menengah yang butuh sistem lebih terintegrasi.",
  },
  {
    question: "Bagaimana proses kerja sama dengan SAKA?",
    answer:
      "Prosesnya dimulai dari konsultasi awal untuk memahami kebutuhan Anda, dilanjutkan dengan proposal dan cakupan kerja (SOW), lalu proses pengembangan bertahap hingga go-live dan dukungan pasca-implementasi.",
  },
  {
    question: "Apakah SAKA menangani kebutuhan di luar keahlian internal, seperti cybersecurity?",
    answer:
      "Kebutuhan spesialis seperti cybersecurity, cloud, atau jaringan kompleks akan diidentifikasi sejak awal. Jika dibutuhkan pihak spesialis atau vendor eksternal, opsi tersebut akan dibahas secara transparan bersama klien sebelum masuk ke cakupan proyek.",
  },
] as const;

export const aiAssistantFallbackFaq = [
  {
    keywords: ["erp", "sistem", "manajemen"],
    answer:
      "ERP kompleks belum ditawarkan sebagai layanan siap implementasi. Kami dapat menerima inquiry untuk evaluasi kebutuhan.",
  },
  {
    keywords: ["website", "web"],
    answer:
      "SAKA merancang dan membangun website korporat yang fokus pada kecepatan, SEO, dan menghasilkan leads — bukan sekadar tampilan. Lihat halaman Layanan > Web Development.",
  },
  {
    keywords: ["dashboard", "data", "bi", "laporan"],
    answer:
      "Kami membantu mengubah data yang tersebar menjadi dashboard yang mudah dipahami dan langsung bisa ditindaklanjuti. Lihat halaman Layanan > Business Intelligence.",
  },
  {
    keywords: ["ai", "otomasi", "automation", "chatbot"],
    answer:
      "Otomasi dan AI kompleks masih memerlukan validasi kapabilitas dan ruang lingkup sebelum penawaran.",
  },
  {
    keywords: ["harga", "biaya", "price", "budget"],
    answer:
      "Biaya proyek bergantung pada cakupan dan kompleksitas kebutuhan Anda. Cara terbaik untuk mendapatkan estimasi akurat adalah melalui sesi konsultasi awal — silakan isi formulir di halaman Kontak.",
  },
] as const;
