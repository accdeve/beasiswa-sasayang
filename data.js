// Data Beasiswa S2 Fokus Design Experience (UX/UI, IxD, HCI, Service Design)
// Negara: Korea Selatan, Jepang, Hungaria, Eropa (EU/Multi-country), Rusia, Malaysia
// Dilengkapi: Nearest Deadline, Batas Waktu dengan Tahun Jelas (2026/2027), dan Rincian Dokumen Resmi

const SCHOLARSHIP_DATA = [
  {
    "id": "kr-kaist-id",
    "country": "Korea",
    "countryCode": "KR",
    "countryFlag": "🇰🇷",
    "scholarshipName": "Global Korea Scholarship (GKS) & KAIST International Graduate Scholarship",
    "scholarshipType": "Fully Funded (Pemerintah & Universitas)",
    "coverageLevel": "Full Ride",
    "university": "KAIST (Korea Advanced Institute of Science and Technology)",
    "city": "Daejeon",
    "campus": "Main Campus (Daejeon)",
    "department": "Department of Industrial Design",
    "programName": "M.S. in Industrial Design (Focus: UX Design & Human-AI Interaction)",
    "degree": "Master of Science (M.S.)",
    "duration": "2 Tahun (+ 1 Tahun Belajar Bahasa Korea untuk GKS)",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Fall 2027 (September 2027) & Spring 2027 (Maret 2027)",
    "deadline": {
      "gksEmbassy": "15 Februari - Awal Maret 2027 (Batas Kirim Berkas Fisik ke Kedubes Jakarta)",
      "gksUniversity": "Maret - April 2027 (Jalur Universitas KAIST)",
      "kaistDirectFall": "Akhir Maret 2027 (Early Fall Direct KAIST)",
      "kaistDirectSpring": "September - Oktober 2026/2027"
    },
    "fundingBenefits": [
      "100% Bebas Biaya Kuliah (Tuition Fee)",
      "Uang saku bulanan: 1,000,000 KRW (~Rp 11.5 - 12 Juta/bulan)",
      "Tiket pesawat ekonomi PP Indonesia - Korea",
      "Tunjangan kedatangan (Settlement allowance) 200,000 KRW",
      "Asuransi kesehatan nasional Korea (NHIS)",
      "Kursus Bahasa Korea gratis 1 tahun di universitas terakreditasi NIIED",
      "Hibah penyelesaian tesis 100,000 KRW"
    ],
    "requirements": {
      "gpa": "Min. 80% dari skala 100, atau IPK minimal 2.64/4.0 (disarankan >3.2/4.0)",
      "language": "IELTS min. 6.5 / TOEFL iBT min. 83 (TOPIK tidak wajib, tapi nilai plus)",
      "background": "S1 Desain Industri, DKV, Ilmu Komputer, Psikologi, atau bidang interdisipliner terkait",
      "documents": [
        "Formulir Aplikasi Resmi (GKS / KAIST Portal)",
        "Personal Statement & Statement of Purpose (SOP)",
        "Curriculum Vitae (CV) format akademik/desain",
        "2 Surat Rekomendasi Akademik dari Dosen Pembimbing S1",
        "Ijazah & Transkrip S1 (Wajib Apostille/Legalisir Kedutaan)",
        "Sertifikat Bahasa Inggris Asli",
        "Salinan Paspor Pemohon & Orang Tua (Bukti Kewarganegaraan)"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Digital Portfolio (PDF maks. 20-30 halaman atau Link Website). Sangat fokus pada UX Case Study: User Research, Persona, Journey Map, Wireframing, High-Fidelity UI, Interactive Prototyping, dan Usability Testing.",
        "tips": "KAIST sangat menghargai integrasi antara riset teknologi masa depan (AI, Human-Robot Interaction, Tangible UI) dengan metodologi user experience yang teruji."
      }
    },
    "curriculumHighlights": [
      "Human-Centered Design Research Methodology",
      "Interactive Product-Service Systems (PSS)",
      "Data-Driven UX & Intelligent Interface Design",
      "Tangible & Embodied Interaction Lab",
      "Design Strategy for Emerging Technologies"
    ],
    "officialUrl": "https://id.kaist.ac.kr",
    "portalUrl": "https://www.studyinkorea.go.kr",
    "notes": "KAIST memiliki lab interaksi desain paling terkemuka di Asia Timur dengan kerjasama industri bersama Samsung, LG, dan Naver.",
    "nearestDeadline": {
      "date": "2027-02-15",
      "displayDate": "15 Februari 2027",
      "scheme": "Jalur Kedubes GKS",
      "description": "Batas pengiriman berkas fisik & portofolio ke Kedubes Korea di Jakarta"
    }
  },
  {
    "id": "kr-snu-design",
    "country": "Korea",
    "countryCode": "KR",
    "countryFlag": "🇰🇷",
    "scholarshipName": "Global Korea Scholarship (GKS) & SNU Global Scholarship (GS)",
    "scholarshipType": "Fully Funded / Tuition Waiver + Stipend",
    "coverageLevel": "Full Ride",
    "university": "Seoul National University (SNU)",
    "city": "Seoul",
    "campus": "Gwanak Main Campus",
    "department": "College of Fine Arts - Department of Design",
    "programName": "MFA / M.S. in Design (Media Experience & Visual Interaction Track)",
    "degree": "Master of Fine Arts (MFA) / Master of Science",
    "duration": "2 Tahun",
    "languageOfInstruction": "Bilingual (Korea & Inggris)",
    "intakePeriod": "Fall 2027 (September 2027) & Spring 2027 (Maret 2027)",
    "deadline": {
      "gksEmbassy": "20 Februari - Maret 2027 (Jalur Kedubes di Jakarta)",
      "snuDirectFall": "Februari - Maret 2027 (Pendaftaran Online SNU Admissions)",
      "snuDirectSpring": "Juli - Agustus 2027"
    },
    "fundingBenefits": [
      "Pembebasan uang kuliah penuh (100% Tuition Waiver)",
      "Uang saku bulanan SNU GS: 1,200,000 KRW/bulan (atau via GKS 1,000,000 KRW)",
      "Tiket pesawat PP",
      "Akomodasi asrama Gwanak Residence Hall (tersedia opsi subsidi)",
      "Asuransi kesehatan lengkap"
    ],
    "requirements": {
      "gpa": "IPK S1 min. 3.3/4.0 (Sangat kompetitif)",
      "language": "TOPIK level 3+ (sangat disarankan level 4) ATAU TOEFL iBT 80+ / IELTS 6.0+",
      "background": "S1 Desain, Seni Media, Interaksi, Arsitektur, atau Multimedia",
      "documents": [
        "Aplikasi Online SNU Portal",
        "Personal Statement & Study Plan (termasuk topik tesis desain pengalaman)",
        "2 Surat Rekomendasi",
        "Ijazah & Transkrip Terlegalisir Apostille",
        "Portofolio Karya Desain Resmi SNU"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio digital komprehensif (10-15 proyek terpilih). Harus memperlihatkan eksplorasi konseptual, desain antarmuka interaktif, dan kepekaan sosial terhadap pengalaman pengguna.",
        "tips": "SNU menyukai pelamar yang memiliki kedalaman filosofis desain, tidak hanya membuat wireframe aplikasi biasa, melainkan merancang pengalaman budaya/sosial masa depan."
      }
    },
    "curriculumHighlights": [
      "User Experience Philosophy & Speculative Design",
      "Interactive Media Art & Spatial Experience",
      "Service & Social Innovation Design",
      "Information Architecture & Multi-sensory Experience"
    ],
    "officialUrl": "https://design.snu.ac.kr",
    "portalUrl": "https://en.snu.ac.kr/admission/graduate/application",
    "notes": "Universitas #1 di Korea Selatan dengan reputasi akademik tertinggi dan jaringan alumni global.",
    "nearestDeadline": {
      "date": "2027-02-20",
      "displayDate": "20 Februari 2027",
      "scheme": "GKS Embassy & SNU Fall Direct",
      "description": "Batas submit dokumen GKS Kedubes & portal online SNU Admissions"
    }
  },
  {
    "id": "kr-hongik-idas",
    "country": "Korea",
    "countryCode": "KR",
    "countryFlag": "🇰🇷",
    "scholarshipName": "Hongik IDAS Global Scholarship & GKS University Track",
    "scholarshipType": "Tuition Waiver (50% - 100%) + GKS Option",
    "coverageLevel": "Partial to Full",
    "university": "Hongik University",
    "city": "Seoul",
    "campus": "Daehangno Campus (IDAS)",
    "department": "International Design School for Advanced Studies (IDAS)",
    "programName": "Master of Design (Digital Media & UX/Service Design Track)",
    "degree": "Master of Design (M.Des)",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Spring 2027 (Maret 2027) & Fall 2027 (September 2027)",
    "deadline": {
      "gksTrack": "28 Februari - Maret 2027 (GKS University Track)",
      "hongikFall": "April - Mei 2027 (Pendaftaran Langsung Jalur Mandiri IDAS)",
      "hongikSpring": "Oktober - November 2026/2027"
    },
    "fundingBenefits": [
      "Beasiswa IDAS International: Potongan uang kuliah 50% hingga 100% berdasarkan portofolio",
      "Jika melalui GKS: Full tuition + Uang saku 1,000,000 KRW/bulan + Tiket PP",
      "Kesempatan Graduate Assistantship (TA/RA) di lab riset industri dengan gaji bulanan"
    ],
    "requirements": {
      "gpa": "IPK min. 3.0/4.0",
      "language": "IELTS 6.0+ / TOEFL iBT 80+ (Tidak memerlukan TOPIK)",
      "background": "Terbuka bagi lulusan Desain, Multimedia, CS, Bisnis, atau Psikologi",
      "documents": [
        "Formulir Aplikasi IDAS Online",
        "Study Plan & Career Objective",
        "Surat Rekomendasi",
        "Portofolio Digital (format PDF/Web)",
        "Transkrip Nilai & Ijazah S1"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portfolio digital 10-20 halaman: menampilkan alur berpikir problem-solving, UI design prototype (Figma/Principle), serta implementasi riset pengguna nyata.",
        "tips": "IDAS adalah sekolah desain profesional paling berorientasi industri di Korea. Sorot proyek yang dapat dikomersilkan atau memecahkan masalah industri nyata."
      }
    },
    "curriculumHighlights": [
      "Strategic UX/UI Design & Design Thinking",
      "Smart Product & Interaction Systems",
      "Service Design & Customer Journey Transformation",
      "Design Entrepreneurship & Industry Capstone"
    ],
    "officialUrl": "https://idas.hongik.ac.kr",
    "portalUrl": "https://idas.hongik.ac.kr/idas/admissions_international.html",
    "notes": "Koneksi magang dan proyek langsung dengan raksasa industri seperti Samsung Electronics, LG Display, dan CJ ENM.",
    "nearestDeadline": {
      "date": "2027-02-28",
      "displayDate": "28 Februari 2027",
      "scheme": "GKS Univ Track & IDAS",
      "description": "Batas pendaftaran GKS University Track & seleksi portofolio IDAS"
    }
  },
  {
    "id": "kr-unist-cde",
    "country": "Korea",
    "countryCode": "KR",
    "countryFlag": "🇰🇷",
    "scholarshipName": "UNIST Full Graduate Fellowship & GKS Track",
    "scholarshipType": "Fully Funded (Semua Mahasiswa Internasional Diterima Dapat Beasiswa)",
    "coverageLevel": "Full Ride",
    "university": "UNIST (Ulsan National Institute of Science and Technology)",
    "city": "Ulsan",
    "campus": "UNIST Main Campus",
    "department": "Graduate School of Creative Design Engineering",
    "programName": "M.S. in Design (Human-Experience Design & Interaction Engineering)",
    "degree": "Master of Science (M.S.)",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Fall 2027 (September 2027) & Spring 2027 (Maret 2027)",
    "deadline": {
      "fallIntake": "15 Februari - Maret 2027 (UNIST Graduate Fall Admissions)",
      "springIntake": "Agustus - September 2026/2027"
    },
    "fundingBenefits": [
      "100% Bebas Biaya Kuliah (Semua mahasiswa reguler otomatis dijamin)",
      "Uang saku bulanan UNIST Fellowship: ~800,000 - 1,100,000 KRW/bulan",
      "Akomodasi asrama modern bersubsidi di dalam kampus",
      "Dukungan dana riset & conference internasional"
    ],
    "requirements": {
      "gpa": "IPK min. 3.0/4.0",
      "language": "IELTS min. 6.5 / TOEFL iBT 80+ / TOEIC 800+",
      "background": "Desain, Rekayasa Komputer, Interaksi Manusia, Psikologi Kognitif",
      "documents": [
        "Aplikasi Online UNIST",
        "Statement of Purpose (SOP)",
        "2 Surat Rekomendasi",
        "Portofolio Digital",
        "Transkrip & Ijazah S1"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio yang mendemonstrasikan keahlian Human-Centered Design, usability engineering, serta prototipe interaktif fungsional.",
        "tips": "UNIST memiliki fasilitas lab kelas dunia. Cocokkan minatmu dengan profil lab dosen (misal: Ergonomics, Interaction, XR Lab)."
      }
    },
    "curriculumHighlights": [
      "Cognitive Ergonomics & Usability Evaluation",
      "Interactive Physical Computing & IoT Experience",
      "Healthcare UX & Assistive Technology Design",
      "AI-Driven Experience Synthesis"
    ],
    "officialUrl": "https://cde.unist.ac.kr",
    "portalUrl": "https://adm-int.unist.ac.kr",
    "notes": "Salah satu 4 institut sains dan teknologi nasional Korea (bersama KAIST, GIST, DGIST) dengan pendanaan riset melimpah.",
    "nearestDeadline": {
      "date": "2027-02-15",
      "displayDate": "15 Februari 2027",
      "scheme": "UNIST Graduate Fall Admissions",
      "description": "Pendaftaran online & upload portofolio beasiswa penuh CDE UNIST"
    }
  },
  {
    "id": "jp-keio-kmd",
    "country": "Jepang",
    "countryCode": "JP",
    "countryFlag": "🇯🇵",
    "scholarshipName": "MEXT Scholarship (University Recommendation & Embassy Track) & Keio Design Merit",
    "scholarshipType": "Fully Funded (Pemerintah Jepang MEXT)",
    "coverageLevel": "Full Ride",
    "university": "Keio University",
    "city": "Yokohama / Tokyo",
    "campus": "Hiyoshi Campus (KMD)",
    "department": "Graduate School of Media Design (KMD)",
    "programName": "Master of Media Design (Focus: Experience Design & Embodied Media)",
    "degree": "Master of Media Design",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris (Program Bilingual)",
    "intakePeriod": "Fall 2027 (September 2027) & Spring 2027 (April 2027)",
    "deadline": {
      "kmdPeriod3": "4 Desember 2026 (KMD Period III Application Submission)",
      "kmdPeriod4": "Januari - Februari 2027 (KMD Period IV Application)",
      "mextEmbassyTrack": "April - Mei 2027 (Jalur Kedubes Jepang di Jakarta)",
      "kmdPeriod1": "Mei - Juni 2027 (Intake Spring 2028)"
    },
    "fundingBenefits": [
      "100% Biaya kuliah ditanggung (Tuition & Entrance Fee Waived)",
      "Tunjangan hidup bulanan MEXT: ~144,000 JPY/bulan (~Rp 15 - 16 Juta/bulan)",
      "Tiket pesawat PP Indonesia - Tokyo",
      "Bebas biaya visa & fasilitas riset project studio KMD"
    ],
    "requirements": {
      "gpa": "IPK MEXT min. 2.30 dari skala 3.00 (setara IPK ~3.2/4.0)",
      "language": "TOEFL iBT 85+ atau IELTS 6.5+ (Bahasa Jepang TIDAK diwajibkan)",
      "background": "Terbuka bagi latar belakang multidisiplin: Desain, Seni, IT, Bisnis, Arsitektur",
      "documents": [
        "Aplikasi Online KMD Portal",
        "Statement of Purpose (SoP)",
        "KMD Creative Challenge (Esai khusus pemecahan masalah desain inovatif)",
        "2 Surat Rekomendasi",
        "Ijazah & Transkrip S1",
        "Portofolio Digital atau Video Demo Proyek"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Format fleksibel: Website link atau PDF portofolio yang menampilkan inovasi interaksi, prototipe media digital, pengalaman sensorik, atau solusi desain disruptif.",
        "tips": "KMD sangat menekankan konsep 'Real Project' di mana desain harus siap diuji ke dunia nyata (prototyping cepat, user testing, dampak sosial/pasar)."
      }
    },
    "curriculumHighlights": [
      "Embodied Media & Haptic Interaction",
      "Global Innovation & Service Experience",
      "Real Projects (Laboratorium Desain Kolaboratif)",
      "Sensory Experience & Spatial Computing",
      "Disruptive Design Strategy"
    ],
    "officialUrl": "https://www.kmd.keio.ac.jp",
    "portalUrl": "https://www.kmd.keio.ac.jp/admissions",
    "notes": "Keio KMD merupakan pelopor media interaksi dunia yang digagas oleh pakar interaksi digital ternama (Prof. Masa Inakage, dll).",
    "nearestDeadline": {
      "date": "2026-12-04",
      "displayDate": "4 Desember 2026",
      "scheme": "KMD Period III Application",
      "description": "Batas akhir submit web entry & portofolio Period III untuk masuk Fall 2027"
    }
  },
  {
    "id": "jp-utokyo-gsii",
    "country": "Jepang",
    "countryCode": "JP",
    "countryFlag": "🇯🇵",
    "scholarshipName": "MEXT Scholarship (Embassy Track) & UTokyo Fellowship",
    "scholarshipType": "Fully Funded",
    "coverageLevel": "Full Ride",
    "university": "The University of Tokyo (UTokyo)",
    "city": "Tokyo",
    "campus": "Hongo Main Campus",
    "department": "Graduate School of Interdisciplinary Information Studies (GSII)",
    "programName": "Master of Science in Information Studies (Emerging Design & Informatics Course)",
    "degree": "Master of Science",
    "duration": "2 Tahun",
    "languageOfInstruction": "Bahasa Inggris & Jepang",
    "intakePeriod": "Fall 2027 (September 2027) & Spring 2027 (April 2027)",
    "deadline": {
      "utokyoDirect": "10 Desember 2026 (Batas Kontak Calon Profesor & Screening UTokyo)",
      "mextEmbassy": "April - Mei 2027 (Kedubes Jepang di Jakarta)",
      "fallAdmissions": "Desember 2026 - Januari 2027"
    },
    "fundingBenefits": [
      "100% Bebas biaya kuliah & pendaftaran",
      "Tunjangan bulanan MEXT: 147,000 JPY/bulan (~Rp 15.5 Juta/bln)",
      "Tiket pesawat PP Indonesia - Tokyo",
      "Akses lab riset HCI dan komputasi interaktif paling canggih di Jepang"
    ],
    "requirements": {
      "gpa": "IPK min. 3.4/4.0 (Sangat tinggi dan kompetitif)",
      "language": "TOEFL iBT 90+ / IELTS 7.0+",
      "background": "Ilmu Komputer, Desain Interaksi, Media Digital, Teknik Sistem Informasi",
      "documents": [
        "Surat Persetujuan Calon Profesor Pembimbing (Letter of Acceptance dari Lab UTokyo)",
        "Research Proposal Terstruktur (Sangat menentukan)",
        "Transkrip Nilai & Ijazah S1 Legalisir",
        "2 Surat Rekomendasi Akademik",
        "Portofolio Riset & Proyek Interaksi"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Dokumentasi proyek UX, sistem interaksi hardware-software, antarmuka HCI, atau karya eksperimen interaktif yang didukung metodologi riset.",
        "tips": "Wajib menghubungi calon profesor (supervisor) jauh-jauh hari dengan mengirimkan CV, abstrak riset interaksi, dan portofolio sebelum mendaftar resmi."
      }
    },
    "curriculumHighlights": [
      "Human-Computer Interaction (HCI) Theory & Lab",
      "User Interface Systems & Interaction Techniques",
      "Augmented & Virtual Reality Experience",
      "Information Design & Visualization",
      "Ubiquitous Computing & Ambient UX"
    ],
    "officialUrl": "https://www.iii.u-tokyo.ac.jp/en",
    "portalUrl": "https://www.iii.u-tokyo.ac.jp/en/admissions",
    "notes": "Universitas #1 di Jepang dengan reputasi akademik dan sitasi riset sains interaksi kelas dunia.",
    "nearestDeadline": {
      "date": "2026-12-10",
      "displayDate": "10 Desember 2026",
      "scheme": "Kontak Calon Profesor & UTokyo Direct",
      "description": "Batas menghubungi calon profesor pembimbing untuk Letter of Acceptance (LoA)"
    }
  },
  {
    "id": "jp-kyushu-design",
    "country": "Jepang",
    "countryCode": "JP",
    "countryFlag": "🇯🇵",
    "scholarshipName": "MEXT University Recommendation & Kyushu University International Scholarship",
    "scholarshipType": "Fully Funded (MEXT) / Tuition Waiver",
    "coverageLevel": "Full Ride",
    "university": "Kyushu University",
    "city": "Fukuoka",
    "campus": "Ohashi Design Campus",
    "department": "Graduate School of Design",
    "programName": "Master of Design (Human-Centered Design & UX Strategy Course)",
    "degree": "Master of Design",
    "duration": "2 Tahun",
    "languageOfInstruction": "English Course (International Master's Program)",
    "intakePeriod": "Fall 2027 (Oktober 2027) & Spring 2027 (April 2027)",
    "deadline": {
      "mextUnivRecommendation": "15 Desember 2026 - Januari 2027 (Jalur Rekomendasi Kampus MEXT)",
      "directFall": "April - Mei 2027 (General Fall Master Admissions)"
    },
    "fundingBenefits": [
      "Biaya kuliah dan pendaftaran 100% gratis (MEXT)",
      "Uang saku bulanan 144,000 JPY/bulan",
      "Biaya hidup di Fukuoka jauh lebih terjangkau dibandingkan Tokyo",
      "Tiket pesawat PP disediakan"
    ],
    "requirements": {
      "gpa": "IPK min. 3.0/4.0",
      "language": "IELTS 6.0+ / TOEFL iBT 80+",
      "background": "Desain Produk, Komunikasi Visual, Desain Pengalaman, Ergonomi, IT",
      "documents": [
        "Aplikasi Khusus Graduate School of Design",
        "Rencana Penelitian (Research Plan for UX/Human Experience)",
        "Portofolio Karya Desain Lengkap",
        "Surat Rekomendasi Dosen",
        "Ijazah & Transkrip S1"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "PDF portofolio desain terstruktur yang menunjukkan pemahaman Human-Centered Design (HCD), ergonomi kognitif, dan user usability.",
        "tips": "Kampus Ohashi Kyushu adalah satu-satunya fakultas desain terintegrasi di universitas nasional Jepang (bekas Kyushu Institute of Design)."
      }
    },
    "curriculumHighlights": [
      "Human-Centered Design (HCD) & Usability Engineering",
      "Kansei Information Science & User Emotion Design",
      "Design Strategy & Social Innovation",
      "Digital Media & Interactive Environments"
    ],
    "officialUrl": "https://www.design.kyushu-u.ac.jp/en/home",
    "portalUrl": "https://www.design.kyushu-u.ac.jp/en/admissions",
    "notes": "Pusat keunggulan riset Kansei Design (desain berbasis respons emosional dan psikologis manusia terhadap antarmuka produk).",
    "nearestDeadline": {
      "date": "2026-12-15",
      "displayDate": "15 Desember 2026",
      "scheme": "MEXT University Recommendation",
      "description": "Batas pengajuan berkas beasiswa MEXT jalur rekomendasi universitas Kyushu"
    }
  },
  {
    "id": "jp-tsukuba-artdesign",
    "country": "Jepang",
    "countryCode": "JP",
    "countryFlag": "🇯🇵",
    "scholarshipName": "MEXT Scholarship & Tsukuba Scholarship for International Students",
    "scholarshipType": "Fully Funded / Tuition Waiver",
    "coverageLevel": "Full Ride",
    "university": "University of Tsukuba",
    "city": "Tsukuba, Ibaraki",
    "campus": "Tsukuba Central Campus",
    "department": "Graduate School of Comprehensive Human Sciences",
    "programName": "Master of Art and Design (Interactive Product & UX/Kansei Design)",
    "degree": "Master of Art and Design",
    "duration": "2 Tahun",
    "languageOfInstruction": "English & Japanese",
    "intakePeriod": "Fall 2027 (Oktober 2027) & Spring 2027 (April 2027)",
    "deadline": {
      "tsukubaFall": "20 Desember 2026 - Januari 2027 (Tsukuba Fall Master Admissions)",
      "mextEmbassy": "April - Mei 2027 (Jalur Kedubes Jepang di Jakarta)"
    },
    "fundingBenefits": [
      "Bebas biaya SPP / Tuition 100%",
      "Uang saku MEXT: 144,000 JPY/bulan",
      "Tiket pesawat PP",
      "Fasilitas living labs di kota sains Tsukuba"
    ],
    "requirements": {
      "gpa": "IPK min. 3.0/4.0",
      "language": "TOEFL iBT 80+ / IELTS 6.0+",
      "background": "Desain, Seni Rupa, Rekayasa Interaksi, Ergonomi",
      "documents": [
        "Aplikasi Masuk Pascasarjana Tsukuba",
        "Rencana Riset Tesis Master",
        "Portofolio Digital",
        "Ijazah & Transkrip Nilai"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio karya visual dan interaktif yang memadukan estetika, kegunaan pengguna, dan teknologi.",
        "tips": "Tsukuba adalah kota riset sains nomor satu di Jepang; proyek desain seringkali berkolaborasi dengan lembaga riset nasional seperti AIST."
      }
    },
    "curriculumHighlights": [
      "Interactive Product Design & Prototyping",
      "Kansei Experience & User Psychology",
      "Spatial Interaction & Ambient Intelligence",
      "Visual Information Design"
    ],
    "officialUrl": "https://www.geijutsu.tsukuba.ac.jp/en",
    "portalUrl": "https://www.tsukuba.ac.jp/en/admissions/graduate",
    "notes": "Salah satu universitas negeri tertua dan terkemuka di Jepang dengan tradisi seni dan sains yang kuat.",
    "nearestDeadline": {
      "date": "2026-12-20",
      "displayDate": "20 Desember 2026",
      "scheme": "Tsukuba Fall Master Admissions",
      "description": "Pendaftaran online & submission proposal riset desain Tsukuba"
    }
  },
  {
    "id": "hu-mome-ixd",
    "country": "Hungaria",
    "countryCode": "HU",
    "countryFlag": "🇭🇺",
    "scholarshipName": "Stipendium Hungaricum Scholarship (Pemerintah Hungaria & Kemendikbud RI)",
    "scholarshipType": "Fully Funded (Government-to-Government)",
    "coverageLevel": "Full Ride",
    "university": "Moholy-Nagy University of Art and Design (MOME)",
    "city": "Budapest",
    "campus": "MOME Campus Zugligeti út (Budapest)",
    "department": "Media Institute & Design Institute",
    "programName": "Master of Arts in Interaction Design (IxD) & MA in Social Design",
    "degree": "Master of Arts (MA)",
    "duration": "2 Tahun (4 Semester)",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Fall 2027 (1 September 2027)",
    "deadline": {
      "stipendiumHungaricumPortal": "15 Januari 2027 (Pukul 14:00 CET via DreamApply)",
      "kemendikbudNomination": "Desember 2026 - Pertengahan Januari 2027 (Verifikasi Kemendikbudristek)",
      "momePortfolioExam": "Maret - April 2027 (Ujian Masuk / Seleksi & Wawancara Kampus)"
    },
    "fundingBenefits": [
      "100% Bebas Seluruh Biaya Kuliah (Full Tuition Waiver)",
      "Uang saku bulanan: HUF 43,700/bulan (~Rp 1.9 Juta/bln)",
      "Akomodasi gratis di asrama kampus ATAU bantuan sewa tempat tinggal HUF 40,000/bulan (Total saku ~Rp 3.7 Juta/bln)",
      "Asuransi kesehatan lengkap di Hungaria (hingga HUF 65,000/tahun)",
      "Biaya visa pelajar gratis dan bebas biaya administrasi kampus"
    ],
    "requirements": {
      "gpa": "IPK min. 3.0/4.0 dari jenjang S1",
      "language": "Sertifikat Bahasa Inggris level B2 (IELTS 6.0 - 6.5 / TOEFL iBT 72 - 80+)",
      "background": "S1 Desain (Grafis, Produk, Media), Ilmu Komputer/Informatika, Psikologi, atau Arsitektur",
      "documents": [
        "Pendaftaran Online di portal apply.stipendiumhungaricum.hu",
        "Motivation Letter (Fokus pada motivasi mempelajari Interaction/UX Design di MOME)",
        "Proof of English Proficiency (IELTS/TOEFL)",
        "Ijazah S1 & Transkrip Nilai (Diterjemahkan ke Bahasa Inggris tersumpah)",
        "Surat Keterangan Sehat (Medical Certificate)",
        "Salinan Paspor Aktif",
        "Nominated by Indonesian Sending Partner (Kemendikbudristek)"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Professional Interaction Design Portfolio: 5-8 proyek terperinci. Menunjukkan problem framing, user research (interview/survei), user flow diagram, wireframe lo-fi/hi-fi, interactive prototype (Figma/Web), dan evaluasi user feedback. Sertakan tautan video demo atau live prototype jika ada.",
        "tips": "MOME tidak mencari portofolio yang sekadar 'gambar UI cantik'. Mereka sangat menilai critical thinking: mengapa solusi ini penting bagi pengguna dan dampak sosial/lingkungannya!"
      }
    },
    "curriculumHighlights": [
      "Human-Centered Interaction Design Foundations",
      "UX Research & Quantitative/Qualitative User Testing",
      "Physical Interaction & Tangible Computing",
      "Service Design & Systems Thinking",
      "Speculative & Critical Future Interactions"
    ],
    "officialUrl": "https://mome.hu/en",
    "portalUrl": "https://apply.stipendiumhungaricum.hu",
    "notes": "MOME adalah universitas seni dan desain paling prestisius di Eropa Tengah, dinamai dari pionir Bauhaus László Moholy-Nagy. Kampus dan lab teknologinya sangat mutakhir.",
    "nearestDeadline": {
      "date": "2027-01-15",
      "displayDate": "15 Januari 2027",
      "scheme": "Stipendium Hungaricum DreamApply",
      "description": "Batas akhir submit aplikasi online & portofolio MOME (Pukul 14:00 CET)"
    }
  },
  {
    "id": "hu-bme-hci",
    "country": "Hungaria",
    "countryCode": "HU",
    "countryFlag": "🇭🇺",
    "scholarshipName": "Stipendium Hungaricum Scholarship",
    "scholarshipType": "Fully Funded",
    "coverageLevel": "Full Ride",
    "university": "Budapest University of Technology and Economics (BME)",
    "city": "Budapest",
    "campus": "Danube River Campus (Budapest)",
    "department": "Faculty of Electrical Engineering and Informatics",
    "programName": "MSc in Computer Science Engineering (Human-Computer Interaction & Ergonomics Specialization)",
    "degree": "Master of Science (MSc)",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Fall 2027 (1 September 2027)",
    "deadline": {
      "stipendiumHungaricumPortal": "15 Januari 2027 (Pukul 14:00 CET via DreamApply)",
      "bmeEntranceExam": "April - Mei 2027 (Tes Online Algoritma & Desain Interaksi)"
    },
    "fundingBenefits": [
      "100% Bebas Biaya Kuliah",
      "Uang saku bulanan HUF 43,700/bulan + Subsidi tempat tinggal HUF 40,000/bulan",
      "Akomodasi asrama universitas",
      "Asuransi kesehatan menyeluruh"
    ],
    "requirements": {
      "gpa": "IPK min. 3.0/4.0",
      "language": "IELTS min. 6.0 / TOEFL iBT 75+",
      "background": "S1 Teknik Informatika, Ilmu Komputer, Sistem Informasi, atau Rekayasa Desain",
      "documents": [
        "Aplikasi Online DreamApply Stipendium Hungaricum",
        "Motivation Letter",
        "Transkrip Nilai & Ijazah S1",
        "Surat Rekomendasi",
        "Medical Certificate & Paspor"
      ],
      "portfolioRequirement": {
        "isMandatory": false,
        "specs": "Opsional tetapi sangat direkomendasikan jika memiliki proyek antarmuka perangkat lunak, sistem usability, atau frontend engineering.",
        "tips": "BME lebih condong ke sisi rekayasa teknologi dan ergonomi perangkat lunak. Persiapkan pemahaman tentang teori usability dan arsitektur software antarmuka."
      }
    },
    "curriculumHighlights": [
      "Human-Computer Interface Ergonomics",
      "Cognitive Infocommunications & UX Analytics",
      "Interactive 3D Graphics & Virtual Environments",
      "Software Usability Testing Methodologies"
    ],
    "officialUrl": "https://www.bme.hu/?language=en",
    "portalUrl": "https://apply.stipendiumhungaricum.hu",
    "notes": "Salah satu universitas teknik tertua di dunia (berdiri 1782) dengan reputasi riset teknologi yang sangat kuat di Eropa.",
    "nearestDeadline": {
      "date": "2027-01-15",
      "displayDate": "15 Januari 2027",
      "scheme": "Stipendium Hungaricum DreamApply",
      "description": "Batas submit beasiswa Stipendium Hungaricum untuk Computer Science & HCI BME"
    }
  },
  {
    "id": "hu-elte-cs-ux",
    "country": "Hungaria",
    "countryCode": "HU",
    "countryFlag": "🇭🇺",
    "scholarshipName": "Stipendium Hungaricum Scholarship",
    "scholarshipType": "Fully Funded",
    "coverageLevel": "Full Ride",
    "university": "Eötvös Loránd University (ELTE)",
    "city": "Budapest",
    "campus": "Lágymányosi Campus (Budapest)",
    "department": "Faculty of Informatics",
    "programName": "MSc in Computer Science (Software Usability, UX & Media Technology Track)",
    "degree": "Master of Science (MSc)",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Fall 2027 (1 September 2027)",
    "deadline": {
      "stipendiumHungaricumPortal": "15 Januari 2027 (Pukul 14:00 CET via DreamApply)",
      "elteOralInterview": "Maret - April 2027 (Wawancara Online Akademik Komputer & UX)"
    },
    "fundingBenefits": [
      "Bebas 100% biaya kuliah",
      "Uang saku bulanan + Subsidi asrama",
      "Asuransi kesehatan",
      "Akses ke EIT Digital Master School network"
    ],
    "requirements": {
      "gpa": "IPK min. 3.0/4.0",
      "language": "IELTS 6.0+ / CEFR B2",
      "background": "Ilmu Komputer, Teknik Perangkat Lunak, Multimedia",
      "documents": [
        "Dokumen lengkap via portal Stipendium Hungaricum",
        "Motivation Letter",
        "Transkrip & Ijazah"
      ],
      "portfolioRequirement": {
        "isMandatory": false,
        "specs": "Daftar repositori GitHub, prototipe web/mobile, atau studi kasus interaksi pengguna.",
        "tips": "Pelajari konsep user experience design patterns dan software engineering fundamentals untuk wawancara teknis."
      }
    },
    "curriculumHighlights": [
      "User Interface Design & Usability Metrics",
      "Modern Web & Mobile UX Engineering",
      "Data Visualization & Media Processing",
      "User-Centered Software Development"
    ],
    "officialUrl": "https://www.elte.hu/en",
    "portalUrl": "https://apply.stipendiumhungaricum.hu",
    "notes": "Universitas riset terbesar di Hungaria dan rumah bagi beberapa peraih Nobel.",
    "nearestDeadline": {
      "date": "2027-01-15",
      "displayDate": "15 Januari 2027",
      "scheme": "Stipendium Hungaricum DreamApply",
      "description": "Submit pendaftaran beasiswa penuh pemerintah Hungaria di portal DreamApply"
    }
  },
  {
    "id": "eu-erasmus-sdsi",
    "country": "Europe",
    "countryCode": "EU",
    "countryFlag": "🇪🇺",
    "scholarshipName": "Erasmus Mundus Joint Masters Scholarship (EMJM) - SDSI",
    "scholarshipType": "Fully Funded (Komisi Uni Eropa)",
    "coverageLevel": "Tanpa Beasiswa (Tuition €10.000/tahun non-EU)",
    "university": "Konsorsium SDSI (Art Academy of Latvia + University of Lapland + Estonian Academy of Arts)",
    "city": "Kuldīga / Rovaniemi / Tallinn",
    "campus": "Multi-campus di Latvia, Finlandia, dan Estonia",
    "department": "Service Design Strategies and Innovations Consortium",
    "programName": "Erasmus Mundus Joint Master in Service Design Strategies and Innovations (SDSI)",
    "degree": "Joint Master of Arts (MA)",
    "duration": "2 Tahun (Belajar di minimal 2 negara Uni Eropa)",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Fall 2027 (September 2027)",
    "deadline": {
      "applicationWindowOpens": "November 2026 (Portal apply.sdsi.ma Dibuka)",
      "erasmusScholarshipDeadline": "28 Februari 2027 (Batas Akhir Beasiswa Penuh Erasmus Mundus)",
      "interviewPeriod": "Maret - April 2027 (Wawancara Panel Daring)"
    },
    "fundingBenefits": [
      "100% Bebas Biaya Kuliah untuk seluruh program (Tuition Fee Waived)",
      "Uang saku bulanan biaya hidup fantastis: €0 (Beasiswa EMJM Tidak Tersedia untuk 2027–2029)/bulan (~Rp 24 Juta/bulan) selama 24 bulan penuh!",
      "Asuransi kesehatan dan perjalanan internasional komprehensif di seluruh Eropa",
      "Subsidi mobilitas perpindahan antar negara anggota konsorsium",
      "Gelar ganda/bersama (Joint Degree) yang diakui secara global"
    ],
    "requirements": {
      "gpa": "IPK S1 min. 3.0/4.0 (Lebih mengutamakan portfolio dan pengalaman praktis)",
      "language": "IELTS min. 6.5 / TOEFL iBT 90+ / Duolingo English Test 115+",
      "background": "Sangat terbuka: Desain, Bisnis, Manajemen, IT, Humaniora, Psikologi, atau Ilmu Sosial",
      "documents": [
        "Aplikasi Online di apply.sdsi.ma",
        "Curriculum Vitae (CV) format Europass",
        "Transkrip Nilai & Ijazah S1 (Terjemahan Inggris Tersumpah)",
        "Sertifikat Kemampuan Bahasa Inggris",
        "Copy Paspor Aktif",
        "Video Motivation Letter (2 menit, menjelaskan motivasi dan visi desain)",
        "Admission Practical Assignment (Tugas desain studi kasus yang dirilis di portal saat pendaftaran)"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portfolio Studi Kasus Desain: Maksimal 5 proyek terbaik. Wajib mencakup alur Service & Experience Design: Stakeholder mapping, User interview, Persona, Service Blueprint, Customer Journey, dan Pengujian Prototipe Solusi.",
        "tips": "SDSI bukan program grafis murni; mereka mencari desainer pemecah masalah sistemik (kesehatan, layanan publik, perbankan, platform digital). Sorot kontribusi strategismu dalam tim!"
      }
    },
    "curriculumHighlights": [
      "Strategic Service Design & Value Proposition",
      "User Experience Ecosystems & System Dynamics",
      "Organizational Transformation & Change Design",
      "Speculative & Planet-Centric Design",
      "Digital Service Prototyping & Business Modeling"
    ],
    "officialUrl": "https://www.sdsi.ma",
    "portalUrl": "https://apply.sdsi.ma",
    "notes": "Salah satu program Master Desain Pengalaman & Layanan paling prestisius di dunia yang didanai penuh oleh Uni Eropa.",
    "nearestDeadline": {
      "date": "2027-02-28",
      "displayDate": "28 Februari 2027",
      "scheme": "Beasiswa Penuh Erasmus Mundus",
      "description": "Batas akhir aplikasi beasiswa penuh EMJM SDSI (Service Design) di apply.sdsi.ma"
    }
  },
  {
    "id": "eu-tudelft-dfi",
    "country": "Europe",
    "countryCode": "NL",
    "countryFlag": "🇳🇱",
    "scholarshipName": "TU Delft Justus & Louise van Effen Excellence Scholarship & NL Scholarship",
    "scholarshipType": "Fully Funded / High Merit",
    "coverageLevel": "Tanpa Beasiswa (Self-Funded)",
    "university": "Delft University of Technology (TU Delft)",
    "city": "Delft",
    "campus": "Faculty of Industrial Design Engineering (IDE)",
    "department": "Department of Human-Centered Design",
    "programName": "MSc Design for Interaction (DfI)",
    "degree": "Master of Science (MSc)",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Fall 2027 (Awal September 2027)",
    "deadline": {
      "justusScholarship": "1 Desember 2026 (Sudah Lewat untuk Intake 2027) 2026 (Justus & Louise van Effen Full Scholarship)",
      "nonEuDeadline": "15 Januari 2027 (Batas Akhir Mutlak Pelamar Non-EU/Internasional)",
      "euRollingDeadline": "1 April 2027 (Khusus Pelamar Warga Negara EU/EFTA)"
    },
    "fundingBenefits": [
      "100% Biaya kuliah ditanggung (€21,500/tahun untuk non-EU)",
      "Biaya hidup: Sekitar €30,000 untuk 2 tahun masa studi",
      "Akses ke lab prototipe interaksi terdepan di Eropa",
      "Keanggotaan alumni bergengsi TU Delft"
    ],
    "requirements": {
      "gpa": "IPK S1 kumulatif minimal 80% dari skala maksimum (setara IPK >= 3.2 - 3.4/4.0) dari universitas terakreditasi baik",
      "language": "IELTS minimal 7.0 (dengan nilai sub-komponen minimal 6.5) ATAU TOEFL iBT 100 (sub-komponen min. 22)",
      "background": "S1 Desain Industri, Rekayasa Desain, Interaksi Manusia-Komputer, atau bidang desain teknologi sejenis",
      "documents": [
        "Aplikasi Online Studielink & TU Delft Osiaan Portal",
        "Transkrip Nilai Akademik Lengkap & Ijazah S1",
        "Surat Rekomendasi 2 Dosen",
        "Motivation Letter Terstruktur",
        "Esai Aplikasi Beasiswa van Effen",
        "Curriculum Vitae (CV) & Ringkasan Skripsi S1"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Digital Portfolio dengan panduan ketat TU Delft: Maksimal 30 halaman (format PDF, maks. 20MB). Wajib menampilkan minimal 3-5 proyek interaksi yang detail: Mulai dari problem framing, observasi pengguna, eksplorasi ide, pembuatan prototipe interaktif (fisik/digital), hingga hasil evaluasi pengujian pengguna (user testing).",
        "tips": "TU Delft DfI fokus pada 'How people interact with products and systems'. Jangan hanya tampilkan hasil akhir render yang indah; tampilkan logika berpikir di balik interaksi pengguna!"
      }
    },
    "curriculumHighlights": [
      "Design Theory & User Interaction Models",
      "Context and Conceptualization (UX Research)",
      "Interactive Technology Prototyping Lab",
      "Emotion & Aesthetic Experience in Design",
      "Intelligent Interactive Systems & AI UX"
    ],
    "officialUrl": "https://www.tudelft.nl/en/ide",
    "portalUrl": "https://www.tudelft.nl/onderwijs/opleidingen/masters/dfi/msc-design-for-interaction",
    "notes": "TU Delft secara konsisten bertengger di Top 2 Dunia bidang Art & Design Engineering menurut QS World University Rankings.",
    "nearestDeadline": {
      "date": "2026-12-01",
      "displayDate": "1 Desember 2026 (Sudah Lewat untuk Intake 2027) 2026",
      "scheme": "Justus & Louise van Effen Full Scholarship",
      "description": "Batas submit lengkap di Osiaan untuk beasiswa penuh TU Delft Excellence"
    }
  },
  {
    "id": "eu-umea-uid-ixd",
    "country": "Europe",
    "countryCode": "SE",
    "countryFlag": "🇸🇪",
    "scholarshipName": "Swedish Institute (SI) Scholarship for Global Professionals & Umeå Tuition Waiver",
    "scholarshipType": "Fully Funded (Pemerintah Swedia SI)",
    "coverageLevel": "Full Ride",
    "university": "Umeå University (Umeå Institute of Design - UID)",
    "city": "Umeå",
    "campus": "Arts Campus Umeå",
    "department": "Umeå Institute of Design (UID)",
    "programName": "MFA in Interaction Design (IxD)",
    "degree": "Master of Fine Arts (MFA)",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Autumn 2027 (September 2027)",
    "deadline": {
      "universityAdmissionsSweden": "15 Januari 2027 (Portal Nasional UniversityAdmissions.se)",
      "uidPortfolioSubmission": "26 Januari 2027 (Upload Portofolio Desain di SlideRoom)",
      "siScholarshipApplication": "10 - 20 Februari 2027 (Swedish Institute Scholarship Portal)"
    },
    "fundingBenefits": [
      "100% Pembebasan Biaya Kuliah (Tuition Fee Covered)",
      "Uang saku biaya hidup SI: SEK 12,000/bulan (~Rp 18 Juta/bulan)",
      "Tunjangan perjalanan (Travel Grant) SEK 15,000",
      "Asuransi kesehatan dan kecelakaan komprehensif di Swedia",
      "Keanggotaan SI Network for Future Global Leaders (NFGL)"
    ],
    "requirements": {
      "gpa": "IPK min. 3.0/4.0",
      "language": "IELTS Academic min. 6.5 (tidak ada subscore di bawah 5.5) / TOEFL iBT 90",
      "background": "S1 Desain Industri, DKV, Desain Interaksi, Informatika, atau media relevan",
      "documents": [
        "Pendaftaran akun portal resmi UniversityAdmissions.se",
        "Pengunggahan portofolio terpisah ke sistem UID Portal",
        "Transkrip Nilai & Ijazah S1 Terlegalisir",
        "Bukti pengalaman kerja / kepemimpinan (untuk syarat Beasiswa SI min. 3,000 jam kerja)",
        "Surat Rekomendasi & Motivation Letter"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portfolio UID yang legendaris: Proyek yang mencerminkan pemikiran kritis, empati mendalam terhadap pengguna, prototipe digital interaktif, serta narasi visual yang luar biasa kuat.",
        "tips": "UID dinobatkan sebagai 'The Most Successful Design School' oleh Red Dot Design Ranking selama lebih dari 10 tahun berturut-turut. Lulusannya langsung direkrut Apple, Google, IDEO, dan Volvo."
      }
    },
    "curriculumHighlights": [
      "Design for Extreme Environments & Emerging Contexts",
      "Interactive Storytelling & Sensory Prototyping",
      "Human-Agent & Autonomous Experience Design",
      "Tangible Interaction & Spatial Interfaces",
      "Degree Project in Collaboration with Global Tech Leaders"
    ],
    "officialUrl": "https://www.uid.umu.se/en",
    "portalUrl": "https://www.universityadmissions.se",
    "notes": "Umeå Institute of Design adalah sekolah desain interaksi paling bergengsi dan diakui di Skandinavia dan dunia internasional.",
    "nearestDeadline": {
      "date": "2027-01-15",
      "displayDate": "15 Januari 2027",
      "scheme": "UniversityAdmissions.se Round",
      "description": "Batas pendaftaran online sistem nasional Swedia untuk MFA Interaction Design UID"
    }
  },
  {
    "id": "eu-polimi-did",
    "country": "Europe",
    "countryCode": "IT",
    "countryFlag": "🇮🇹",
    "scholarshipName": "PoliMi Merit Scholarships (Platinum/Gold) & DSU Regional Scholarship",
    "scholarshipType": "Tuition Waiver + Living Grant",
    "coverageLevel": "Partial to Full",
    "university": "Politecnico di Milano (PoliMi)",
    "city": "Milan",
    "campus": "Bovisa Candiani Campus (Milan)",
    "department": "School of Design",
    "programName": "Laurea Magistrale (MSc) in Digital and Interaction Design (DID)",
    "degree": "Master of Science (MSc)",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Semester 1 (September 2027) & Semester 2 (Februari 2027)",
    "deadline": {
      "round1Fall": "25 November 2026 (Round 1 Fall Non-EEA Intake)",
      "round2Fall": "Januari - Februari 2027 (Round 2 Fall Non-EEA)",
      "dsuScholarshipDeadline": "Juli - Agustus 2027 (Beasiswa DSU Regione Lombardia)"
    },
    "fundingBenefits": [
      "Platinum Scholarship: Pembebasan uang kuliah 100% + Hibah €10,000/tahun",
      "Gold Scholarship: Pembebasan uang kuliah 100% + Hibah €5,000/tahun",
      "DSU Regional Scholarship: Bantuan tunai hingga €7,000/tahun + Makanan gratis di kantin kampus + Asrama bersubsidi",
      "Iuran kuliah reguler di PoliMi hanya berbasis ISEE (tingkat pendapatan keluarga)"
    ],
    "requirements": {
      "gpa": "IPK min. 3.0/4.0 (rata-rata pelamar sukses >3.3/4.0)",
      "language": "IELTS min. 6.5 / TOEFL iBT 78+",
      "background": "S1 Desain Komunikasi, Desain Produk, Multimedia, CS, Arsitektur",
      "documents": [
        "Aplikasi Akun PoliMi Online Services",
        "Motivation Letter terperinci",
        "Curriculum Vitae",
        "2 Surat Rekomendasi",
        "Ijazah S1 & Transkrip Nilai Akademik",
        "Portofolio Digital (PDF maks. 20MB)"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio digital yang menyajikan eksplorasi antarmuka digital, desain aplikasi, pengalaman layanan, dan prototipe interaktif.",
        "tips": "Milan adalah ibukota desain dunia. PoliMi sangat menghargai sintesis antara keanggunan estetika visual Italia dengan metodologi UX yang terstruktur."
      }
    },
    "curriculumHighlights": [
      "Interactive Environments & Physical Computing",
      "UX Research & AI Interaction Design",
      "Design for Digital Transformation & Services",
      "Virtual Reality & Transmedia Storytelling",
      "Design Strategy & Brand Experience"
    ],
    "officialUrl": "https://www.polimi.it/en",
    "portalUrl": "https://www.polimi.it/en/international-prospective-students",
    "notes": "PoliMi secara konsisten masuk jajaran Top 5-10 di dunia untuk bidang Art & Design (QS World University Rankings).",
    "nearestDeadline": {
      "date": "2026-11-25",
      "displayDate": "25 November 2026",
      "scheme": "Round 1 Fall Non-EEA Intake",
      "description": "Batas pendaftaran Round 1 Fall untuk pelamar internasional non-Eropa di PoliMi"
    }
  },
  {
    "id": "eu-aalto-coid-hci",
    "country": "Europe",
    "countryCode": "FI",
    "countryFlag": "🇫🇮",
    "scholarshipName": "Aalto University Scholarship (100% Tuition Waiver) & Finland Scholarship",
    "scholarshipType": "Fully Funded / Tuition Waiver + Relocation Grant",
    "coverageLevel": "Full Ride",
    "university": "Aalto University",
    "city": "Espoo / Helsinki",
    "campus": "Otaniemi Campus",
    "department": "School of Arts, Design and Architecture & Department of Computer Science",
    "programName": "MA in Collaborative and Industrial Design (CoID) / MSc Human-Computer Interaction (HCI)",
    "degree": "Master of Arts (MA) / Master of Science (MSc)",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Fall 2027 (September 2027)",
    "deadline": {
      "admissionApplication": "4 Januari 2027 (Batas Pendaftaran Studyinfo.fi & Aalto Scholarship)",
      "portfolioEvaluation": "Februari - Maret 2027 (Tahap Review Portofolio Departemen Desain)"
    },
    "fundingBenefits": [
      "100% Pembebasan Biaya Kuliah (100% Tuition Fee Waiver)",
      "Finland Scholarship: Tambahan dana relokasi €5,000 untuk tahun pertama",
      "Kesempatan bekerja part-time 30 jam/minggu di ekosistem startup Helsinki",
      "Akses tak terbatas ke Design Factory Aalto dan workshop prototyping kelas dunia"
    ],
    "requirements": {
      "gpa": "IPK min. 3.2/4.0",
      "language": "IELTS min. 6.5 (writing min. 5.5) / TOEFL iBT 92",
      "background": "Desain, HCI, Ilmu Komputer, atau Rekayasa Produk",
      "documents": [
        "Aplikasi Online Studyinfo.fi",
        "Motivation Letter & Study Plan",
        "Curriculum Vitae",
        "Portofolio Digital Resmi Aalto",
        "Ijazah S1 & Transkrip Terjemahan Resmi"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio digital (maks. 50MB, maks. 20 halaman). Wajib menampilkan proyek kolaboratif, metode riset empati pengguna, prototipe fungsional, dan refleksi desainer.",
        "tips": "Aalto adalah kiblat Nordic Design yang mengedepankan keberlanjutan, desain partisipatif, dan kolaborasi antara desainer, insinyur, dan pelaku bisnis."
      }
    },
    "curriculumHighlights": [
      "Co-design & Participatory UX Methods",
      "Human-Centered Product and Service Design",
      "Interactive Media & New Media Design",
      "Design Strategy for Complex Systems",
      "Aalto Design Factory Collaborative Project"
    ],
    "officialUrl": "https://www.aalto.fi/en",
    "portalUrl": "https://www.aalto.fi/en/admissions",
    "notes": "Aalto University dibentuk dari penggabungan Helsinki School of Economics, Helsinki University of Technology, dan University of Art and Design Helsinki.",
    "nearestDeadline": {
      "date": "2027-01-04",
      "displayDate": "4 Januari 2027",
      "scheme": "Aalto Scholarship & Studyinfo.fi",
      "description": "Batas submit pendaftaran terpusat Finlandia di Studyinfo.fi (Pukul 15:00 UTC+2)"
    }
  },
  {
    "id": "ru-hse-ux-design",
    "country": "Rusia",
    "countryCode": "RU",
    "countryFlag": "🇷🇺",
    "scholarshipName": "Open Doors: Russian Scholarship Project & Russian Government Quota (Rossotrudnichestvo)",
    "scholarshipType": "Fully Funded (Bebas Biaya Kuliah 100%)",
    "coverageLevel": "Full Ride",
    "university": "HSE University (National Research University Higher School of Economics)",
    "city": "Moskow / Saint Petersburg",
    "campus": "HSE Art and Design School Campus (Moskow)",
    "department": "Faculty of Creative Industries - HSE Art and Design School",
    "programName": "Master in Communication Design (UX/UI & Digital Product Design Track)",
    "degree": "Master of Arts / Master of Science",
    "duration": "2 Tahun",
    "languageOfInstruction": "Bahasa Inggris & Bahasa Rusia (Tersedia jalur English-taught)",
    "intakePeriod": "Fall 2027 (1 September 2027)",
    "deadline": {
      "openDoorsOlympiadStage1": "1 November 2026 (Batas Akhir Upload Portofolio di od.globaluni.ru)",
      "openDoorsOlympiadStage2": "Desember 2026 - Januari 2027 (Ujian Online Terawasi)",
      "rossotrudnichestvoQuota": "Oktober 2026 - Januari 2027 (Via Rumah Rusia di Jakarta)",
      "hseDirectAdmissions": "November 2026 - Mei 2027 (Jalur Mandiri Reguler HSE)"
    },
    "fundingBenefits": [
      "100% Bebas Seluruh Biaya Kuliah selama 2 tahun",
      "Uang saku bulanan dari pemerintah Rusia + HSE Academic Fellowship",
      "Akomodasi asrama universitas yang sangat terjangkau (sekitar 1,500 - 3,000 RUB/bulan)",
      "Jalur masuk Open Doors TANPA perlu tes bahasa resmi IELTS/TOEFL di awal kompetisi!",
      "Ijazah master yang diakui secara internasional"
    ],
    "requirements": {
      "gpa": "IPK S1 min. 3.0/4.0",
      "language": "Bahasa Inggris B2/C1 (Dites melalui tes portofolio/wawancara internal atau sertifikat IELTS 6.0+)",
      "background": "Desain, Komunikasi Visual, Ilmu Komputer, Psikologi, Manajemen Produk",
      "documents": [
        "Pendaftaran online di portal Open Doors (od.globaluni.ru) atau hse.ru",
        "Portofolio Digital Karya UX/UI",
        "Motivation Letter dalam Bahasa Inggris",
        "Transkrip Nilai Akademik & Ijazah S1 (Diterjemahkan notaris)",
        "Salinan Paspor Aktif (Masa berlaku minimal 1.5 tahun ke depan)"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio interaktif: Menampilkan proses perancangan produk digital, riset pengguna (user persona, problem definition), wireframing, UI style guide, dan prototipe interaktif fungsional.",
        "tips": "HSE School of Design adalah salah satu sekolah desain modern terbaik di Eropa Timur yang menduduki peringkat Top 50-100 QS Art & Design. Mereka sangat menyukai desainer yang adaptif terhadap ekosistem digital kontemporer."
      }
    },
    "curriculumHighlights": [
      "User Experience Strategy & Information Architecture",
      "Digital Product Management & Agile Design",
      "Human-Data Interaction & User Research Analytics",
      "Interactive Prototyping for Web and Mobile Ecosystems",
      "Creative Coding & Generative User Experiences"
    ],
    "officialUrl": "https://design.hse.ru/en",
    "portalUrl": "https://od.globaluni.ru",
    "notes": "HSE University adalah pusat intelektual ekonomi dan industri kreatif terkemuka di Rusia dengan hubungan kuat ke industri teknologi (seperti Yandex, VKontakte, Tinkoff).",
    "nearestDeadline": {
      "date": "2026-11-01",
      "displayDate": "1 November 2026",
      "scheme": "Open Doors Olympiad Stage 1",
      "description": "Batas akhir registrasi & upload portofolio online di od.globaluni.ru (Pukul 23:59 UTC+3)"
    }
  },
  {
    "id": "ru-itmo-digitalmedia",
    "country": "Rusia",
    "countryCode": "RU",
    "countryFlag": "🇷🇺",
    "scholarshipName": "Open Doors Olympiad & ITMO Graduate Fellowship",
    "scholarshipType": "Fully Funded (100% Tuition Waiver)",
    "coverageLevel": "Full Ride",
    "university": "ITMO University",
    "city": "Saint Petersburg",
    "campus": "Kronverkskiy Campus (St. Petersburg)",
    "department": "School of Computer Technologies and Control",
    "programName": "M.S. in Digital Media & Multimedia Technologies (XR Interaction & UX Systems)",
    "degree": "Master of Science (M.S.)",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Fall 2027 (1 September 2027)",
    "deadline": {
      "openDoorsTrack": "1 November 2026 (Stage 1 Portofolio Online Open Doors)",
      "itmoDirectAdmissions": "Februari - Juli 2027 (Jalur Masuk Mandiri ITMO)"
    },
    "fundingBenefits": [
      "100% Bebas biaya kuliah (Full Tuition Waiver)",
      "Uang saku bulanan dari beasiswa pemerintah dan subsidi lab ITMO",
      "Akomodasi asrama mahasiswa di pusat kota Saint Petersburg",
      "Akses ke lab riset Virtual Reality dan Human-Computer Interaction kelas dunia"
    ],
    "requirements": {
      "gpa": "IPK min. 3.0/4.0",
      "language": "Kemampuan Bahasa Inggris setara IELTS 6.0 / B2 (diuji saat wawancara)",
      "background": "S1 Ilmu Komputer, Desain Interaksi, Teknologi Multimedia, atau Rekayasa Perangkat Lunak",
      "documents": [
        "Aplikasi Portal ITMO / Open Doors",
        "Motivation Letter",
        "Portofolio Proyek Interaksi / Digital Media",
        "Ijazah S1 & Transkrip Terjemahan Notaris"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Dokumentasi antarmuka digital, prototipe XR/AR, aplikasi web/mobile interaktif, atau proyek penelitian multimedia berbasis pengguna.",
        "tips": "ITMO terkenal sebagai universitas nomor satu dunia dalam kompetisi pemrograman ACM ICPC. Jika fokus UX-mu melibatkan teknologi mutakhir (VR/AR, AI, gamification), ini tempat terbaik."
      }
    },
    "curriculumHighlights": [
      "Human-Centered Multimedia Systems",
      "Virtual & Augmented Reality (XR) Interaction Design",
      "User Experience Testing & Cognitive Ergonomics",
      "Real-Time Interactive Systems & Computer Graphics"
    ],
    "officialUrl": "https://en.itmo.ru",
    "portalUrl": "https://int.itmo.ru/en/apply",
    "notes": "Pusat inovasi teknologi tinggi nasional Rusia di kota budaya Saint Petersburg.",
    "nearestDeadline": {
      "date": "2026-11-01",
      "displayDate": "1 November 2026",
      "scheme": "Open Doors Olympiad Stage 1",
      "description": "Upload portofolio beasiswa penuh bebas SPP di portal resmi Open Doors"
    }
  },
  {
    "id": "ru-skoltech-hci",
    "country": "Rusia",
    "countryCode": "RU",
    "countryFlag": "🇷🇺",
    "scholarshipName": "Skoltech Full Fellowship",
    "scholarshipType": "Fully Funded (Gratis Kuliah + Uang Saku Sangat Besar)",
    "coverageLevel": "Full Ride (Super Generous)",
    "university": "Skoltech (Skolkovo Institute of Science and Technology)",
    "city": "Moskow",
    "campus": "Skolkovo Innovation Center (Silicon Valley-nya Rusia)",
    "department": "Computational and Data-Intensive Science and Engineering",
    "programName": "MSc in Information Systems (Human-Centric Computing & Product Experience)",
    "degree": "Master of Science (MSc)",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Fall 2027 (1 September 2027)",
    "deadline": {
      "applicationWave1": "15 Februari - Maret 2027 (Wave 1 Pendaftaran Skoltech)",
      "applicationWave2": "Mei - Juli 2027 (Wave 2 Pendaftaran Skoltech)"
    },
    "fundingBenefits": [
      "100% Bebas Seluruh Biaya Kuliah (Tuition Waived)",
      "Uang saku bulanan sangat tinggi: Mulai dari 40,000 hingga 55,000 RUB/bulan (~Rp 7 - 10 Juta/bln)",
      "Asuransi kesehatan internasional menyeluruh",
      "Kesempatan inkubasi startup dan modal ventura di Skolkovo Technopark"
    ],
    "requirements": {
      "gpa": "IPK min. 3.2/4.0",
      "language": "TOEFL iBT 80+ / IELTS 6.0+ (Atau lulus tes internal bahasa Inggris Skoltech gratis)",
      "background": "Ilmu Komputer, Teknik, Desain Komputasi, Sistem Informasi",
      "documents": [
        "Aplikasi Online Skoltech Portal",
        "CV Format Akademik",
        "Statement of Purpose (SOP)",
        "2 Surat Rekomendasi",
        "Portofolio Produk Digital & Proyek Rekayasa",
        "Transkrip Nilai & Ijazah S1"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio produk digital, studi UX sistem informasi rumit, atau prototipe komputasi berbasis pengguna.",
        "tips": "Skoltech didirikan bekerja sama dengan MIT (Massachusetts Institute of Technology). Standar akademiknya bernuansa Amerika/global dengan fasilitas riset yang sangat mewah."
      }
    },
    "curriculumHighlights": [
      "Human-Centered Computing Architecture",
      "Interactive Intelligent Systems & Machine Learning UX",
      "Product Design & Rapid Prototyping",
      "Entrepreneurship & Innovation Workshop in Silicon Valley-style hub"
    ],
    "officialUrl": "https://www.skoltech.ru/en",
    "portalUrl": "https://apply.skoltech.ru",
    "notes": "Menawarkan salah satu paket beasiswa master paling dermawan di Eropa/Eurasia tanpa ikatan dinas.",
    "nearestDeadline": {
      "date": "2027-02-15",
      "displayDate": "15 Februari 2027",
      "scheme": "Skoltech Wave 1 Admissions",
      "description": "Pendaftaran gelombang 1 beasiswa penuh 100% tuition + tunjangan hidup tinggi"
    }
  },
  {
    "id": "my-um-hci",
    "country": "Malaysia",
    "countryCode": "MY",
    "countryFlag": "🇲🇾",
    "scholarshipName": "Malaysia International Scholarship (MIS) & UM Graduate Research Scheme (GRS)",
    "scholarshipType": "Fully Funded (Pemerintah Malaysia KPT/MOHE) / Research Assistantship",
    "coverageLevel": "Full Ride",
    "university": "Universiti Malaya (UM)",
    "city": "Kuala Lumpur",
    "campus": "Lembah Pantai Main Campus",
    "department": "Faculty of Computer Science and Information Technology & Faculty of Arts and Social Sciences",
    "programName": "Master of Computer Science (Human-Computer Interaction & Usability) / Master of Media Studies",
    "degree": "Master of Computer Science / Master of Media Studies",
    "duration": "1.5 - 2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Semester 2 (Maret 2027) & Semester 1 (Oktober 2027)",
    "deadline": {
      "umSemester2Intake": "31 Desember 2026 (Sudah Lewat untuk Intake 2027) 2026 (Intake Masuk Maret 2027)",
      "misScholarshipPortal": "Maret - Awal April 2027 (Buka Tahunan via KPT Malaysia)",
      "umSemester1Intake": "Januari - Juni 2027 (Intake Masuk Oktober 2027)"
    },
    "fundingBenefits": [
      "100% Bebas Biaya Kuliah (Full Tuition Waiver)",
      "Uang saku bulanan beasiswa MIS: RM 1,500/bulan (~Rp 5.2 - 5.5 Juta/bulan, sangat cukup untuk hidup di KL)",
      "Tunjangan buku dan perjalanan tahunan",
      "Asuransi kesehatan mahasiswa",
      "Biaya hidup dan akomodasi di Kuala Lumpur sangat bersahabat bagi mahasiswa Indonesia"
    ],
    "requirements": {
      "gpa": "IPK S1 min. 3.0 / 4.0 (2nd Class Upper)",
      "language": "IELTS min. 6.0 / TOEFL iBT min. 80 / TOEFL PBT 550",
      "background": "S1 Ilmu Komputer, Sistem Informasi, Desain Multimedia, Komunikasi, atau Psikologi",
      "documents": [
        "Aplikasi Online di portal KPT MIS (biasiswa.mohe.gov.my)",
        "Aplikasi Masuk Pascasarjana UM di maya.um.edu.my",
        "Research Proposal minimal 1,000 kata (wajib bagi jalur riset / mixed-mode)",
        "Curriculum Vitae (CV)",
        "2 Surat Rekomendasi dari Profesor / Pembimbing Akademik",
        "Ijazah S1 & Transkrip Nilai Akademik Terjemahan Resmi",
        "Salinan Paspor Lengkap"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio atau lampiran studi kasus usability/UX: Menampilkan antarmuka yang pernah dirancang, metodologi evaluasi heuristik, persona pengguna, dan wireframing.",
        "tips": "UM adalah universitas nomor 1 di Malaysia (Top 60 Dunia QS). Hubungi dosen di HCI Lab UM sebelum mengirimkan proposal riset untuk mendapatkan dukungan awal."
      }
    },
    "curriculumHighlights": [
      "Human-Computer Interaction Principles & Heuristics",
      "Usability Engineering & UX Evaluation Methods",
      "Interaction Design for Emerging Technologies",
      "Digital Media Experience & User Psychology",
      "Advanced User Interface Development"
    ],
    "officialUrl": "https://www.um.edu.my",
    "portalUrl": "https://maya.um.edu.my",
    "notes": "Universitas tertua dan paling prestisius di Malaysia dengan jaringan riset dan industri internasional terkuat.",
    "nearestDeadline": {
      "date": "2026-12-31",
      "displayDate": "31 Desember 2026 (Sudah Lewat untuk Intake 2027) 2026",
      "scheme": "UM Semester 2 Intake (Masuk Maret 2027)",
      "description": "Batas pendaftaran online portal Maya UM untuk perkuliahan Semester 2"
    }
  },
  {
    "id": "my-usm-art-design",
    "country": "Malaysia",
    "countryCode": "MY",
    "countryFlag": "🇲🇾",
    "scholarshipName": "Malaysia International Scholarship (MIS) & USM Fellowship Scheme",
    "scholarshipType": "Fully Funded / Fellowship",
    "coverageLevel": "Full Ride",
    "university": "Universiti Sains Malaysia (USM)",
    "city": "Penang",
    "campus": "Minden Main Campus (Pulau Pinang)",
    "department": "School of The Arts (Pusat Pengajian Seni)",
    "programName": "Master of Arts (Design - User Experience, New Media & Interaction Design)",
    "degree": "Master of Arts (MA) by Research / Mixed Mode",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Semester 2 (Maret 2027) & Semester 1 (Oktober 2027)",
    "deadline": {
      "usmIntakeMarch": "31 Desember 2026 (Sudah Lewat untuk Intake 2027) 2026 (Batas Intake Maret 2027 Semester 2)",
      "misPortal": "Maret - April 2027 (Malaysia International Scholarship)",
      "usmIntakeOctober": "Paling lambat Juli 2027 (Intake Oktober 2027 Semester 1)"
    },
    "fundingBenefits": [
      "Bebas biaya perkuliahan penuh (MIS)",
      "Uang saku bulanan MIS: RM 1,500/bulan (atau USM Fellowship RM 1,300 - 1,800/bln)",
      "Biaya hidup di Penang sangat terjangkau dengan budaya kuliner dan seni yang dinamis",
      "Asuransi kesehatan mahasiswa"
    ],
    "requirements": {
      "gpa": "IPK min. 2.75 - 3.0/4.0",
      "language": "IELTS 6.0 / TOEFL 550 / MUET Band 4",
      "background": "S1 Desain, Seni Rupa, Multimedia, Komputer, Komunikasi Visual",
      "documents": [
        "Aplikasi Online di admission.usm.my",
        "Research Proposal (Proposal Riset Desain Interaksi & UX)",
        "Portofolio Karya Desain Lengkap",
        "Transkrip Nilai & Ijazah S1",
        "2 Surat Rekomendasi"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio digital yang memuat minimal 5 proyek desain: UX/UI case studies, new media installation, atau digital prototyping yang mengutamakan interaksi manusia.",
        "tips": "School of The Arts USM adalah sekolah seni dan desain terkemuka di Malaysia dengan fasilitas galeri dan studio riset yang sangat asri di Pulau Penang."
      }
    },
    "curriculumHighlights": [
      "User Experience & Interactive Media Theory",
      "Cultural & Contextual Design Informatics",
      "Sustainable & Participatory Experience Design",
      "Digital Prototyping & Visual Communication"
    ],
    "officialUrl": "https://art.usm.my",
    "portalUrl": "https://admission.usm.my",
    "notes": "USM menyandang predikat APEX University (Accelerated Programme for Excellence) di Malaysia.",
    "nearestDeadline": {
      "date": "2026-12-31",
      "displayDate": "31 Desember 2026 (Sudah Lewat untuk Intake 2027) 2026",
      "scheme": "USM Intake Maret 2027 (Semester 2)",
      "description": "Batas submit proposal riset & aplikasi online pascasarjana USM"
    }
  },
  {
    "id": "my-mmu-fcm",
    "country": "Malaysia",
    "countryCode": "MY",
    "countryFlag": "🇲🇾",
    "scholarshipName": "Malaysia International Scholarship (MIS) & MMU Postgraduate Merit Scholarship",
    "scholarshipType": "Fully Funded (MIS) / Partial to Full Tuition Waiver",
    "coverageLevel": "Full Ride to Partial",
    "university": "Multimedia University (MMU)",
    "city": "Cyberjaya",
    "campus": "Cyberjaya Main Campus",
    "department": "Faculty of Creative Multimedia (FCM)",
    "programName": "Master of Science (Creative Multimedia) / Master of Multimedia (Digital Experience Design)",
    "degree": "Master of Science / Master of Multimedia",
    "duration": "1.5 - 2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Intake Maret 2027, Juli 2027, dan Oktober 2027",
    "deadline": {
      "mmuMarchIntake": "31 Januari 2027 (Intake Masuk Maret 2027)",
      "misPortal": "Maret - April 2027 (MIS Scholarship)",
      "mmuJulyIntake": "Mei - Juni 2027 (Intake Masuk Juli 2027)",
      "mmuOctIntake": "Agustus - September 2027 (Intake Masuk Oktober 2027)"
    },
    "fundingBenefits": [
      "Full Tuition Waiver + Uang saku RM 1,500/bulan via MIS (MMU adalah kampus swasta prioritas yang disetujui dalam MIS)",
      "MMU Merit Scholarship: Potongan biaya kuliah 25% - 50% untuk mahasiswa internasional berprestasi",
      "Kesempatan menjadi Graduate Research Assistant (GRA) di lab VR/XR MMU",
      "Lokasi kampus tepat di jantung Silicon Valley Malaysia (Cyberjaya)"
    ],
    "requirements": {
      "gpa": "IPK min. 2.75/4.0",
      "language": "IELTS min. 6.0 / TOEFL iBT 80",
      "background": "S1 Desain Multimedia, DKV, Game Design, CS, Animasi, Interaksi",
      "documents": [
        "Aplikasi Online MMU Postgraduate Portal",
        "Portofolio Digital Karya Multimedia & UX",
        "Research Proposal (untuk jalur by research) atau Statement of Purpose",
        "Transkrip & Ijazah S1 Terlegalisir",
        "Surat Rekomendasi"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio digital komprehensif: Website interaktif, studi kasus mobile UI/UX, simulasi 3D interaktif, virtual reality, atau game experience design.",
        "tips": "MMU FCM adalah pelopor pendidikan multimedia dan desain kreatif digital di Malaysia. Mereka sangat menghargai inovasi interaktif dan implementasi teknologi nyata."
      }
    },
    "curriculumHighlights": [
      "Interactive Experience Design & Ergonomics",
      "Virtual Reality (VR) and Augmented Reality (AR) Environments",
      "Creative Interface Architecture & User Testing",
      "Digital Media Strategy & Interaction Prototyping"
    ],
    "officialUrl": "https://www.mmu.edu.my/creative-multimedia",
    "portalUrl": "https://www.mmu.edu.my/admission",
    "notes": "Kampus pionir industri teknologi digital Malaysia yang didirikan oleh Telekom Malaysia (TM).",
    "nearestDeadline": {
      "date": "2027-01-31",
      "displayDate": "31 Januari 2027",
      "scheme": "MMU March 2027 Intake Registration",
      "description": "Pendaftaran online program Master of Creative Multimedia (FCM MMU)"
    }
  },
  {
    "id": "my-taylors-design",
    "country": "Malaysia",
    "countryCode": "MY",
    "countryFlag": "🇲🇾",
    "scholarshipName": "Taylor's University Postgraduate Merit Scholarship & Research Scholarship",
    "scholarshipType": "Partial to Full Tuition Waiver (50% - 100%)",
    "coverageLevel": "Partial to Full",
    "university": "Taylor's University",
    "city": "Subang Jaya, Selangor",
    "campus": "Lakeside Campus",
    "department": "The Design School at Taylor's",
    "programName": "Master of Design (Specialization: UI/UX & Service Experience Design)",
    "degree": "Master of Design (M.Des) by Research",
    "duration": "2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Intake Januari 2027, Maret 2027, Juni 2027, Agustus 2027, Oktober 2027",
    "deadline": {
      "marchIntake2027": "15 Januari 2027 (Pendaftaran Intake Maret 2027)",
      "juneIntake2027": "Mei 2027 (Pendaftaran Intake Juni 2027)",
      "octoberIntake2027": "Agustus 2027 (Pendaftaran Intake Oktober 2027)"
    },
    "fundingBenefits": [
      "Beasiswa Merit Pascasarjana: Pembebasan biaya kuliah 50% hingga 100%",
      "Akses ke fasilitas studio desain dan lab prototyping kelas dunia di Lakeside Campus",
      "Koneksi industri yang sangat kuat dengan agensi desain dan tech enterprise internasional di Kuala Lumpur"
    ],
    "requirements": {
      "gpa": "IPK min. 2.75 - 3.0/4.0",
      "language": "IELTS 6.0 / TOEFL 550",
      "background": "S1 Desain, Seni Kreatif, Arsitektur, Media Digital, Rekayasa Komputer",
      "documents": [
        "Aplikasi Online Taylor's University",
        "Research Proposal Desain Pengalaman Pengguna",
        "Portofolio Digital",
        "Transkrip Nilai & Ijazah S1",
        "Surat Rekomendasi"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio digital yang rapi: Studi kasus UI/UX berbasis industri, prototype Figma, riset perilaku pengguna, dan konsep desain layanan.",
        "tips": "The Design School at Taylor's adalah sekolah desain swasta nomor 1 di Asia Tenggara versi QS World University Rankings by Subject (Top 50-100 Dunia)."
      }
    },
    "curriculumHighlights": [
      "Advanced UI/UX Methodologies & Prototyping",
      "Service Design & Customer Experience Architecture",
      "Design Research & Human Usability Analytics",
      "Design Leadership & Innovation Ecosystems"
    ],
    "officialUrl": "https://university.taylors.edu.my",
    "portalUrl": "https://university.taylors.edu.my/en/study/postgraduate.html",
    "notes": "Kampus modern bertaraf internasional dengan lingkungan multikultural dan akreditasi prestisius.",
    "nearestDeadline": {
      "date": "2027-01-15",
      "displayDate": "15 Januari 2027",
      "scheme": "Taylor's March 2027 Intake Admissions",
      "description": "Batas pendaftaran & portofolio review intake Maret Taylor's Design School"
    }
  },
  {
    "id": "my-utm-informatics",
    "country": "Malaysia",
    "countryCode": "MY",
    "countryFlag": "🇲🇾",
    "scholarshipName": "Malaysia International Scholarship (MIS) & UTM Young Scholars Scheme",
    "scholarshipType": "Fully Funded / Fellowship",
    "coverageLevel": "Full Ride",
    "university": "Universiti Teknologi Malaysia (UTM)",
    "city": "Kuala Lumpur / Johor Bahru",
    "campus": "Razak Faculty of Technology and Informatics (UTM KL Campus)",
    "department": "Razak Faculty of Technology and Informatics",
    "programName": "Master of Science (Informatics - User Centered Design & Digital Experience)",
    "degree": "Master of Science (M.Sc)",
    "duration": "1.5 - 2 Tahun",
    "languageOfInstruction": "100% Bahasa Inggris",
    "intakePeriod": "Semester 2 (Februari 2027) & Semester 1 (September 2027)",
    "deadline": {
      "utmFebruaryIntake": "15 Desember 2026 (Pendaftaran Intake Februari 2027)",
      "misPortal": "Maret - April 2027 (MIS Scholarship)",
      "utmSeptemberIntake": "Januari - Juni 2027 (Pendaftaran Intake September 2027)"
    },
    "fundingBenefits": [
      "Bebas biaya kuliah penuh via MIS",
      "Uang saku bulanan RM 1,500/bulan (MIS)",
      "Subsidi konferensi dan riset di UTM",
      "Lokasi kampus UTM KL di tengah pusat inovasi Jalan Sultan Yahya Petra"
    ],
    "requirements": {
      "gpa": "IPK min. 3.0/4.0",
      "language": "IELTS 6.0 / TOEFL 550",
      "background": "Teknologi Informasi, Rekayasa Perangkat Lunak, Desain Multimedia",
      "documents": [
        "Aplikasi Online Portal UTM Graduate",
        "Proposal Riset atau Statement of Intent",
        "Portofolio Digital",
        "Ijazah S1 & Transkrip"
      ],
      "portfolioRequirement": {
        "isMandatory": true,
        "specs": "Portofolio sistem antarmuka perangkat lunak, studi kasus User-Centered Design (UCD), atau pengujian usability software.",
        "tips": "UTM adalah universitas teknik terkemuka di Malaysia dengan fokus kuat pada rekayasa teknologi dan implementasi sistem digital."
      }
    },
    "curriculumHighlights": [
      "User-Centered System Design & Cognitive Interaction",
      "Information Architecture & Usability Testing",
      "Digital Transformation Experience",
      "Mobile & Ubiquitous Computing Interfaces"
    ],
    "officialUrl": "https://razak.utm.my",
    "portalUrl": "https://admission.utm.my",
    "notes": "Salah satu dari 5 universitas riset unggulan di Malaysia.",
    "nearestDeadline": {
      "date": "2026-12-15",
      "displayDate": "15 Desember 2026",
      "scheme": "UTM February 2027 Intake Registration",
      "description": "Pendaftaran intake Februari program M.Sc. Informatics (UX System track)"
    }
  }
];

// Masterclass Portofolio UX / Experience Design untuk Jenjang Master (S2)
const UX_PORTFOLIO_GUIDE = [
  {
    step: "01",
    title: "Problem Framing & Real Empathy",
    summary: "Jangan langsung menggambar UI di Figma. Mulai dari masalah manusia yang nyata.",
    detail: "Komite seleksi S2 internasional (seperti KAIST, MOME, TU Delft, Keio) tidak mencari 'dribbble shots' atau estetika visual semata. Mereka mencari bagaimana kamu mengidentifikasi masalah nyata (sosial, kesehatan, mobilitas, kecerdasan buatan, aksesibilitas), siapa pengguna terdampak, dan bagaimana kamu merumuskan pertanyaan riset yang tajam."
  },
  {
    step: "02",
    title: "User Research & Usability Evidence",
    summary: "Tunjukkan bukti bahwa kamu benar-benar berbicara dan menguji dengan pengguna.",
    detail: "Sertakan artefak riset: User Interview quotes, Persona berbasis data nyata, Empathy Map, Customer Journey Map dengan pain points yang terbukti, serta Usability Testing (SUS score, task success rate, time-on-task, heatmap/video testing feedback)."
  },
  {
    step: "03",
    title: "Iterative Prototyping (Lo-Fi to Hi-Fi)",
    summary: "Perlihatkan evolusi ide, kegagalan desain, dan perbaikannya.",
    detail: "Tunjukkan sketsa awal kasar (paper sketches), wireframe lo-fi, arsitektur informasi (sitemap & user flow), lalu transisi menuju high-fidelity interactive prototype. Ceritakan apa yang gagal di versi awal dan bagaimana masukan pengguna mengubah rancangan finalmu."
  },
  {
    step: "04",
    title: "Design Ethics, AI & Critical Impact",
    summary: "Soroti kedewasaan intelektual dalam era AI dan privasi digital.",
    detail: "Untuk studi tingkat S2, universitas Eropa dan Asia sangat menghargai pemahaman etika desain: dark patterns avoidance, data privacy, inclusive/accessible design (WCAG contrast, screen-reader support), dan bagaimana interaksi AI dirancang secara transparan dan bertanggung jawab."
  },
  {
    step: "05",
    title: "Format, Delivery & Video Walkthrough",
    summary: "Kombinasikan PDF ringkas (maks 20-30 halaman) dengan Live Interactive Prototype.",
    detail: "Pastikan portofolio memiliki link Figma / Code demo yang aktif dan mudah dibuka tanpa login password. Sertakan video demo 60-90 detik yang memperlihatkan interaksi mikro atau cuplikan penggunaan prototipe secara dinamis."
  }
];

// Timeline & Kalender Intake Beasiswa Tahunan
const TIMELINE_CALENDAR = [
  {
    quarter: "Q1: JAN - MAR",
    color: "#FFE500",
    events: [
      { month: "Januari 15", tag: "DEADLINE KETAT", name: "Stipendium Hungaricum (MOME Budapest, BME, ELTE) - Tutup pukul 14:00 CET" },
      { month: "Januari 15", tag: "DEADLINE KETAT", name: "University Admissions Sweden (UID Umeå IxD) - Portal Nasional Swedia" },
      { month: "Februari", tag: "SELEKSI KEDUBES", name: "GKS Embassy Track (Korea) - Buka via Kedubes Korea di Jakarta" },
      { month: "Februari", tag: "BEASISWA EROPA", name: "Erasmus Mundus SDSI (Service Design) - Portal pendaftaran beasiswa tutup akhir Februari" },
      { month: "Februari", tag: "BEASISWA SI", name: "Swedish Institute (SI) Scholarship - Aplikasi beasiswa biaya hidup Swedia" },
      { month: "Maret", tag: "BEASISWA MALAYSIA", name: "Malaysia International Scholarship (MIS) - Buka pendaftaran tahunan KPT MOHE" },
      { month: "Maret - April", tag: "JALUR KAMPUS", name: "GKS University Track & KAIST Direct Fall Intake" }
    ]
  },
  {
    quarter: "Q2: APR - JUN",
    color: "#00F0FF",
    events: [
      { month: "April - Mei", tag: "DEADLINE MEXT", name: "MEXT Embassy Track (Jepang) - Pengumpulan berkas ke Kedubes Jepang Jakarta" },
      { month: "April", tag: "DEADLINE REGULER", name: "TU Delft Regular MSc Deadline (Bagi pelamar mandiri non-scholarship)" },
      { month: "Mei", tag: "SELEKSI WAWANCARA", name: "MOME & SDSI Online Interviews & Task Presentation" },
      { month: "Juni", tag: "PENGUMUMAN", name: "Pengumuman hasil akhir Stipendium Hungaricum & Erasmus Mundus SDSI" },
      { month: "Juni", tag: "INTAKE MALAYSIA", name: "Batas pendaftaran program Master UM & USM untuk Semester 1 (Oktober)" }
    ]
  },
  {
    quarter: "Q3: JUL - SEP",
    color: "#05FFA1",
    events: [
      { month: "Juli", tag: "BEASISWA RUSIA", name: "Skoltech MSc Fellowship Final Wave Submission" },
      { month: "Agustus", tag: "OLIMPIADE RUSIA", name: "Open Doors Russian Scholarship Project (Stage 1 Portfolio Registration Dibuka)" },
      { month: "September", tag: "KEBERANGKATAN / INTAKE", name: "Mulai perkuliahan Fall Semester di Korea, Hungaria, Swedia, Belanda, Rusia, Malaysia" },
      { month: "September", tag: "JALUR SPRING", name: "Pembukaan pendaftaran Spring Intake (Maret) untuk KAIST, SNU, dan Hongik" }
    ]
  },
  {
    quarter: "Q4: OKT - DES",
    color: "#FF5376",
    events: [
      { month: "Oktober - November", tag: "JEPANG UNIVERSITY", name: "Keio KMD Round 1 & MEXT University Recommendation Intake" },
      { month: "November", tag: "RUSIA DEADLINE", name: "Open Doors Olympiad Stage 1 Portfolio Submission Ditutup" },
      { month: "November", tag: "HUNGARIA DIBUKA", name: "Stipendium Hungaricum DreamApply Portal Resmi Dibuka" },
      { month: "November", tag: "ERASMUS DIBUKA", name: "Erasmus Mundus SDSI Portal Aplikasi Mulai Menerima Berkas" },
      { month: "Desember 1", tag: "DEADLINE KRUSIAL", name: "TU Delft van Effen Excellence Scholarship & DfI Registration Deadline" },
      { month: "Desember", tag: "FINLANDIA DIBUKA", name: "Aalto University CoID / HCI Scholarship Application Window Opens" }
    ]
  }
];

// Checklist Dokumen & Persiapan Khusus Sasayang
const DEFAULT_SASA_CHECKLIST = [
  {
    category: "📄 Dokumen Akademik & Legalitas",
    categoryKey: "academic",
    items: [
      { id: "c1", text: "Ijazah S1 Asli & Terjemahan Tersumpah Bahasa Inggris", required: true },
      { id: "c2", text: "Transkrip Nilai S1 Asli & Terjemahan Tersumpah (IPK min. 3.0+)", required: true },
      { id: "c3", text: "Apostille / Legalisasi Dokumen Akademik Resmi", required: true },
      { id: "c4", text: "Paspor Aktif (Masa berlaku minimal 18 bulan ke depan)", required: true },
      { id: "c5", text: "Pasfoto Formal Background Putih (Format Paspor Internasional)", required: false },
      { id: "c6", text: "Surat Keterangan Sehat (Medical Checkup) & Bebas TBC/Narkoba", required: false }
    ]
  },
  {
    category: "🗣️ Sertifikasi Bahasa Inggris",
    categoryKey: "language",
    items: [
      { id: "c7", text: "Sertifikat Resmi IELTS Academic (Target min. Band 6.5 - 7.0) / TOEFL iBT (min. 85 - 100)", required: true },
      { id: "c8", text: "Surat Keterangan Pengantar Bahasa Inggris dari Kampus S1 (Medium of Instruction Letter)", required: false },
      { id: "c9", text: "Latihan Mock Interview Bahasa Inggris untuk Wawancara Beasiswa", required: false }
    ]
  },
  {
    category: "🎨 Portofolio UX / Experience Design",
    categoryKey: "portfolio",
    items: [
      { id: "c10", text: "Pilih 3–5 Proyek Desain Terbaik (fokus pada interaksi, UI/UX, atau service design)", required: true },
      { id: "c11", text: "Tulis UX Case Study Lengkap: Masalah, Riset Pengguna, Persona, User Flow, Wireframe", required: true },
      { id: "c12", text: "Buat Interactive Prototype di Figma / Web yang bisa dicoba langsung tanpa login", required: true },
      { id: "c13", text: "Sertakan Bukti Usability Testing: Skor SUS, task completion, dan feedback pengguna nyata", required: true },
      { id: "c14", text: "Rekam Video Walkthrough Portofolio 60–90 detik untuk perkenalan visual", required: false },
      { id: "c15", text: "Ekspor PDF Portofolio Berkualitas Tinggi (maks. 20-30 halaman, ukuran file < 20MB)", required: true }
    ]
  },
  {
    category: "✍️ Esai, Surat Rekomendasi & Akun Portal",
    categoryKey: "motivation",
    items: [
      { id: "c16", text: "Statement of Purpose (SOP) / Motivation Letter yang disesuaikan spesifik untuk tiap kampus", required: true },
      { id: "c17", text: "2 Surat Rekomendasi Akademik dari Dosen Pembimbing S1 / Dosen Jurusan", required: true },
      { id: "c18", text: "Curriculum Vitae (CV) Format Desain / Europass yang rapi dan ringkas (1-2 halaman)", required: true },
      { id: "c19", text: "Study Plan / Research Proposal Desain Pengalaman Pengguna (untuk jalur riset)", required: false },
      { id: "c20", text: "Registrasi Akun Portal Beasiswa (DreamApply Hungaria, StudyinKorea, OpenDoors, MIS)", required: true }
    ]
  }
];


