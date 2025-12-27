/*
  Read articles from DOM and keep inner HTML for excerpt/content
  so authors can include <p>, <img>, and other markup inside articles.
*/
// If ARTICLE_DATA is provided, use it. Otherwise fall back to reading DOM.
const ARTICLE_DATA = [
  {
    id: "p1",
    category: "programming",
    title: "Understanding Async/Await in JavaScript",
    image: "img/gambar-pemrograman.jpg",
    excerpt:
      "Cara kerja async/await dan contoh penerapan sederhana untuk pemula.",
    content: `Async/await adalah sintaks modern untuk menangani promise di
    JavaScript. Dengan async function kita dapat menulis kode
    asynchronous yang terlihat synchronous, membuatnya lebih mudah
    dibaca dan dipelihara. Contoh penggunaan: async function fetchData() { try { const res = await fetch(...); } catch(e) { console.error(e); } }.
    <br /><br />
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto odit
    architecto possimus, natus amet sed ipsum ratione corrupti impedit
    voluptatibus saepe, esse odio doloremque soluta temporibus explicabo
    velit quam assumenda? Lorem ipsum dolor sit amet consectetur,
    adipisicing elit. Quasi, eum culpa?`,
  },
  {
    id: "p2",
    category: "programming",
    title: "10 Tips Menulis Kode yang Rapi",
    image: "https://placehold.net/800x600.png",
    excerpt:
      "Praktik terbaik untuk membuat kode lebih mudah dibaca dan dirawat.",
    content: `Gunakan penamaan yang jelas, pisahkan fungsi besar menjadi unit
    kecil, tambahkan komentar saat perlu, dan ikuti gaya konsisten. Alat
    seperti linters dan formatters membantu menjaga kualitas kode. Lorem
    ipsum dolor sit amet consectetur, adipisicing elit. Ea perferendis
    eaque minima. Lorem ipsum dolor sit amet consectetur, adipisicing
    elit. Quisquam officia ab impedit necessitatibus expedita sint odit
    suscipit rerum, voluptatibus fugiat.`,
  },
  {
    id: "p3",
    category: "programming",
    title: "Memahami Algoritma Dasar: Sorting",
    image: "https://via.placeholder.com/800x400?text=Programming+3",
    excerpt: "Perbandingan singkat antara bubble, insertion, dan quick sort.",
    content: `Sorting adalah operasi penting pada struktur data. Bubble sort mudah
    dipahami tapi lambat; quicksort lebih cepat rata-rata dan banyak
    digunakan. Memilih algoritma tergantung ukuran data dan kebutuhan
    stabilitas.`,
  },
  {
    id: "l1",
    category: "learning",
    title: "Belajar 3D Modeling untuk Pemula",
    image: "https://via.placeholder.com/800x400?text=Learning+1",
    excerpt:
      "Panduan langkah awal membuat objek 3D sederhana menggunakan Blender.",
    content: `Mulai dari mengenal antarmuka Blender, membuat primitive,
    memodifikasi mesh, hingga membuat material dasar. Latihan kecil:
    buat gelas atau kursi sederhana untuk memahami transform dan
    modifier.`,
  },
  {
    id: "l2",
    category: "learning",
    title: "Teknik Belajar Efektif: Pomodoro",
    image: "https://via.placeholder.com/800x400?text=Learning+2",
    excerpt:
      "Metode Pomodoro untuk meningkatkan fokus dan produktivitas belajar.",
    content: `Pomodoro: belajarlah selama 25 menit tanpa gangguan, lalu istirahat
    5 menit. Ulangi 4 siklus lalu ambil istirahat lebih panjang. Teknik
    ini membantu otak fokus dan mengurangi kelelahan.`,
  },
  {
    id: "l3",
    category: "learning",
    title: "Membuat Roadmap Belajar Web Development",
    image: "https://via.placeholder.com/800x400?text=Learning+3",
    excerpt: "Langkah terstruktur dari HTML dasar hingga deploy aplikasi.",
    content: `Mulai dari HTML/CSS dasar, JavaScript dasar, DOM, framework, hingga
    backend dan deployment. Susun tujuan jangka pendek dan jangka
    panjang, serta buat proyek kecil untuk mengasah kemampuan.`,
  },
  {
    id: "e1",
    category: "ekonomi",
    title: "Dasar-dasar Inflasi dan Dampaknya",
    image: "https://via.placeholder.com/800x400?text=Ekonomi+1",
    excerpt:
      "Apa itu inflasi, penyebab, dan efeknya pada daya beli masyarakat.",
    content: `Inflasi adalah kenaikan umum harga barang dan jasa. Penyebabnya bisa
    karena permintaan yang tinggi atau pasokan yang menurun. Dampak:
    menurunnya daya beli, tetapi juga pengaruh suku bunga dan kebijakan
    fiskal.`,
  },
  {
    id: "e2",
    category: "ekonomi",
    title: "Mengenal Pasar Modal untuk Pemula",
    image: "https://via.placeholder.com/800x400?text=Ekonomi+2",
    excerpt: `Konsep saham, obligasi, dan bagaimana mulai berinvestasi secara
    aman.`,
    content: `Pasar modal menyediakan tempat bagi perusahaan untuk mendapatkan
    modal dan investor untuk membeli saham. Mulai dengan belajar dasar,
    diversifikasi portofolio, dan pahami risiko sebelum berinvestasi.`,
  },
  {
    id: "e3",
    category: "ekonomi",
    title: "Prinsip Dasar Manajemen Keuangan Pribadi",
    image: "https://via.placeholder.com/800x400?text=Ekonomi+3",
    excerpt: `Atur pemasukan, pengeluaran, tabungan, dan investasi untuk stabilitas finansial.`,
    content: `Buat anggaran sederhana: alokasikan untuk kebutuhan, tabungan
    darurat, dan investasi. Kurangi hutang berbunga tinggi dan gunakan
    catatan untuk memantau arus kas.`,
  },
  {
    id: "kn1",
    category: "komputer-network",
    title: "Dasar Jaringan: Model OSI",
    image: "https://via.placeholder.com/800x400?text=Komputer+%26+Network+1",
    excerpt: "Pengenalan 7 lapisan model OSI dan fungsinya secara singkat.",
    content: `Model OSI membagi komunikasi jaringan menjadi 7 lapisan, dari fisik
    hingga aplikasi. Memahami tiap lapisan membantu diagnosa masalah
    jaringan dan desain arsitektur.`,
  },
  {
    id: "kn2",
    category: "komputer-network",
    title: "Konfigurasi IP dasar untuk pemula",
    image: "https://via.placeholder.com/800x400?text=Komputer+%26+Network+2",
    excerpt: "Cara menetapkan IP statis dan memahami subnetting sederhana.",
    content: `Pelajari perbedaan IP statis dan dinamis, serta dasar subnetting
    untuk memisahkan jaringan agar lebih aman dan terorganisir.`,
  },
  {
    id: "kn3",
    category: "komputer-network",
    title: "Keamanan Jaringan: Firewall dan VLAN",
    image: "https://via.placeholder.com/800x400?text=Komputer+%26+Network+3",
    excerpt: "Konsep dasar firewall dan pemisahan jaringan menggunakan VLAN.",
    content: `Firewall mengontrol lalu lintas antar jaringan, sedangkan VLAN
    memisahkan domain broadcast di switch untuk segmentasi dan keamanan
    yang lebih baik.`,
  },
  {
    id: "m1",
    category: "math",
    title: "Tips Cepat Menguasai Aljabar",
    image: "https://via.placeholder.com/800x400?text=Math+1",
    excerpt: "Strategi memecahkan persamaan linear dan kuadrat untuk pemula.",
    content: `Mulai dari menyusun persamaan, menyederhanakan suku, hingga
    menggunakan rumus kuadrat. Latihan konsisten membantu memahami pola
    dan teknik penyelesaian.`,
  },
  {
    id: "m2",
    category: "math",
    title: "Statistika Dasar: Mean, Median, Modus",
    image: "https://via.placeholder.com/800x400?text=Math+2",
    excerpt: "Perbedaan mean, median, dan modus serta kapan menggunakannya.",
    content: `Mean adalah rata-rata, median adalah nilai tengah, dan modus adalah
    nilai yang paling sering muncul. Pilih ukuran pusat yang sesuai
    dengan distribusi data.`,
  },
  {
    id: "m3",
    category: "math",
    title: "Logika Matematika untuk Pemrogram",
    image: "https://via.placeholder.com/800x400?text=Math+3",
    excerpt:
      "Konsep logika proposisional dan penerapannya dalam kondisi program.",
    content: `Pelajari operator logika (AND, OR, NOT), implikasi, dan cara
    menerapkannya untuk membuat kondisi dan alur kontrol yang benar
    dalam kode.`,
  },
];

function loadArticles() {
  if (Array.isArray(ARTICLE_DATA) && ARTICLE_DATA.length) {
    return ARTICLE_DATA;
  }
  const nodes = document.querySelectorAll("#articles-db .article-data");
  return Array.from(nodes).map((node) => {
    const img = node.querySelector("img");
    const h2 = node.querySelector("h2");
    const excerpt = node.querySelector(".excerpt");
    const contentEl = node.querySelector(".content");
    return {
      id: node.dataset.id,
      category: node.dataset.category,
      title: h2 ? h2.textContent.trim() : "",
      // Keep HTML so paragraphs and images are preserved
      excerpt: excerpt ? excerpt.innerHTML.trim() : "",
      content: contentEl ? contentEl.innerHTML.trim() : "",
      image: img ? img.src : "",
    };
  });
}

let articles = [];

function clearContent() {
  document.getElementById("content").innerHTML = "";
}

const CATEGORY_LABELS = {
  programming: "Programing",
  learning: "Learning 3D",
  ekonomi: "Ekonomi",
  "komputer-network": "Komputer & Network",
  math: "Math",
};

function getCategoryLabel(slug) {
  return (
    CATEGORY_LABELS[slug] ||
    slug.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

function getCategoriesFromArticles() {
  return Array.from(new Set(articles.map((a) => a.category).filter(Boolean)));
}

function findArticleById(id) {
  if (!id) return undefined;
  const needle = String(id).trim();
  return articles.find((a) => String(a.id).trim() === needle);
}

function createCard(article, { showImage = true, useExcerptHTML = true } = {}) {
  const card = document.createElement("article");
  card.className = "card";

  const h2 = document.createElement("h2");
  const link = document.createElement("a");
  link.href = `#/post/${article.id}`;
  link.textContent = article.title;
  h2.appendChild(link);

  card.appendChild(h2);

  if (showImage && article.image) {
    const img = document.createElement("img");
    img.className = "featured-image";
    img.src = article.image;
    img.alt = article.title;
    card.appendChild(img);
  }

  if (article.excerpt) {
    const excerptEl = document.createElement("p");
    if (useExcerptHTML) excerptEl.innerHTML = article.excerpt;
    else excerptEl.textContent = article.excerpt.replace(/<[^>]+>/g, "");
    card.appendChild(excerptEl);
  }

  return card;
}

function renderCategory(slug) {
  clearContent();
  const content = document.getElementById("content");
  const header = document.createElement("h1");
  header.textContent = getCategoryLabel(slug);
  content.appendChild(header);

  const list = articles.filter((a) => a.category === slug);
  if (list.length === 0) {
    const msg = document.createElement("p");
    msg.textContent = "Belum ada artikel untuk kategori ini.";
    content.appendChild(msg);
    return;
  }

  list.forEach((article) =>
    content.appendChild(createCard(article, { showImage: false }))
  );
}

function renderPost(id) {
  clearContent();
  const content = document.getElementById("content");
  const article = findArticleById(id);
  if (!article) {
    content.textContent = "Artikel tidak ditemukan.";
    return;
  }

  const card = document.createElement("article");
  card.className = "card";

  const h1 = document.createElement("h1");
  h1.textContent = article.title;
  card.appendChild(h1);

  if (article.image) {
    const img = document.createElement("img");
    img.className = "featured-image";
    img.src = article.image;
    img.alt = article.title;
    card.appendChild(img);
  }

  // Use innerHTML so the article's paragraphs and embedded images render
  const body = document.createElement("div");
  body.className = "article-body";
  body.innerHTML = article.content || "";
  card.appendChild(body);

  const back = document.createElement("p");
  const aBack = document.createElement("a");
  aBack.href = `#/category/${article.category}`;
  aBack.textContent = "← Kembali ke kategori";
  back.appendChild(aBack);
  card.appendChild(back);

  content.appendChild(card);
}

function renderHome() {
  clearContent();
  const content = document.getElementById("content");
  const header = document.createElement("h1");
  header.textContent = "Selamat datang — Pilih kategori berita";
  content.appendChild(header);

  const cats = getCategoriesFromArticles();
  cats.forEach((cat) => {
    const box = document.createElement("div");
    box.className = "card";

    const h2 = document.createElement("h2");
    const a = document.createElement("a");
    a.href = `#/category/${cat}`;
    a.textContent = getCategoryLabel(cat);
    h2.appendChild(a);
    box.appendChild(h2);

    const sample = articles.find(
      (a) => String(a.category).trim() === String(cat).trim()
    );
    if (sample && sample.excerpt) {
      const p = document.createElement("p");
      p.innerHTML = sample.excerpt;
      box.appendChild(p);
    }

    content.appendChild(box);
  });
}

function router() {
  const hash = location.hash || "";
  // robust parsing: expect #/type/value
  const m = hash.match(/^#\/(category|post)\/(.+)$/);
  if (m) {
    const type = m[1];
    const value = decodeURIComponent(m[2]);
    if (type === "category") {
      renderCategory(value);
      return;
    }
    if (type === "post") {
      renderPost(value);
      return;
    }
  }
  renderHome();
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", () => {
  articles = loadArticles();
  router();
});
