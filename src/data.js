import HeroImage from "/assets/hero-img.webp";
import QuotesImage from "/assets/marc-img.webp"

const Image = {
  HeroImage,
  QuotesImage, 
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/netbeans.png";
import Tools3 from "/assets/tools/intellij.png";
import Tools4 from "/assets/tools/colab.png";
import Tools5 from "/assets/tools/drawio.png";
import Tools6 from "/assets/tools/xampp.png";
import Tools7 from "/assets/tools/jaspersoft.png";
import Tools8 from "/assets/tools/git.png";
import Tools9 from "/assets/tools/github.png";
import Tools10 from "/assets/tools/java.png";
import Tools11 from "/assets/tools/python.png";
import Tools12 from "/assets/tools/mysql.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "Apache Netbeans",
    ket: "Code Editor",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Intellij IDEA",
    ket: "Code Editor",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Google Colab",
    ket: "Code Editor",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Draw IO",
    ket: "Diagramming Software",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "XAMPP",
    ket: "Web Server Lokal",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Jaspersoft studio",
    ket: "Software Report Designer",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Git",
    ket: "Version Control System",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "Github",
    ket: "Repository",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "Java",
    ket: "Programming Language",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Python",
    ket: "Programming Language",
    dad: "1100",
  },
  {
    id: 12,
    gambar: Tools12,
    nama: "MySQL",
    ket: "Query Language",
    dad: "1200",
  },
];

import Proyek1 from "/assets/proyek/proyek1.webp";
import Proyek2 from "/assets/proyek/proyek2.webp";
import Proyek3 from "/assets/proyek/proyek3.webp";
import Proyek4 from "/assets/proyek/proyek4.webp";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Aplikasi SPK AHP",
    desk: "Merancang Sistem Pendukung Keputusan Pemilihan Ransel Pendakian Gunung Berbasis Desktop Menggunakan " +
          "Metode Analytical Hierarchy Process.",
    tools: ["Apache Netbeans", "Jaspersoft Studio", "XAMPP", "Darw IO", "Java", "Mig Layout", "MySQL"],
    link: "https://github.com/Indra-15/SPK-AHP-Ransel-Pendakian", // <-- link menuju proyek
    dad: "200",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Aplikasi Perpustakaan",
    desk: "Merancang Sistem Informasi Perpustakaan berbasis desktop pada SMP Sejahtera 2 Cileungsi yang dapat " +
          "membantu staf dalam mengelola perpustakaan sekolah.",
    tools: ["Apache Netbeans", "Jaspersoft Studio", "XAMPP", "Drwa IO", "Java", "JCalendar", "MySQL"],
    link: "https://github.com/Indra-15/Aplikasi-Perpustakaan",
    dad: "300",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "Model Machine Learning",
    desk: "Memprediksi Juara dunia MotoGP tahun 2025 berdasarkan data historis balapan 2024-2022 " +
          "(training) dan data historis balapan paruh musim 2025 (training) " +
          "dengan model mechine learning logistic regression.",
    tools: ["Google Colab", "Python", "Pandas", "Numpy", "Matplotlib", "Seaborn"],
    link: "https://colab.research.google.com/drive/1RhjkmwmDF1jTOKsYDsfhj6bDUBfYsyCY?usp=sharing",
    dad: "400",
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Landing Page Company Profile",
    desk: "Membuat website landing page sederhana untuk company profile. Dalam website tersebut " +
          "profile singkat perusahaan, client yang menjalin kemitraan, kenis pelayanan, portofolio " +
          "perusahaan, dan form contact.",
    tools: ["Materialize", "HTML", "CSS", "Java Script"],
    link: "https://indra-15.github.io/company-profie/",
    dad: "500",
  },
];
