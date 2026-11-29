// 1. Toggle Menu Navigasi Mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// 2. Filter Kategori Modul Materi
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.getAttribute('data-filter');
    cards.forEach((card) => {
      if (category === 'all' || card.getAttribute('data-category') === category) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// 3. Konten Ringkasan Materi (Modal Pop-up)
const materiDetails = {
  modal1: {
    title: '4 Prinsip Dasar Geografi',
    body: `
      <p style="margin: 12px 0;">Prinsip geografi menjadi dasar dalam menjelaskan fenomena geosfer:</p>
      <ul style="padding-left: 20px; line-height: 1.8;">
        <li><strong>Prinsip Distribusi (Persebaran):</strong> Fenomena alam dan manusia tersebar tidak merata di permukaan bumi, misalnya persebaran gunung api aktif di Indonesia.</li>
        <li><strong>Prinsip Interelasi:</strong> Hubungan sebab-akibat antarfenomena dalam satu ruang, seperti alih fungsi lahan hulu dengan banjir di hilir.</li>
        <li><strong>Prinsip Deskripsi:</strong> Penjelasan karakteristik fenomena menggunakan peta, grafik, tabel, atau data kuantitatif.</li>
        <li><strong>Prinsip Korologi:</strong> Gabungan analisis persebaran, interelasi, dan interaksi dalam suatu wilayah tertentu secara komprehensif.</li>
      </ul>
    `
  },
  modal2: {
    title: 'Mitigasi Bencana & Perencanaan Tata Ruang',
    body: `
      <p style="margin: 12px 0;">Pengurangan risiko bencana dilakukan melalui pendekatan struktural dan non-struktural:</p>
      <ul style="padding-left: 20px; line-height: 1.8;">
        <li><strong>Mitigasi Struktural:</strong> Pembangunan fisik seperti tanggul penahan banjir, terasering lereng, dan sistem peringatan dini (EWS).</li>
        <li><strong>Mitigasi Non-Struktural:</strong> Penyusunan peta rawan bencana, penetapan zona lindung dalam RTRW/RDTR, serta edukasi kesiapsiagaan masyarakat.</li>
      </ul>
    `
  },
  modal3: {
    title: 'Penginderaan Jauh & Overlay SIG',
    body: `
      <p style="margin: 12px 0;">Teknologi geospasial mempermudah analisis keruangan secara akurat:</p>
      <ul style="padding-left: 20px; line-height: 1.8;">
        <li><strong>Interpretasi Citra:</strong> Mengenali objek permukaan bumi berdasarkan rona, warna, tekstur, pola, dan asosiasi.</li>
        <li><strong>Analisis Overlay:</strong> Menggabungkan beberapa layer peta (misalnya kemiringan lereng, curah hujan, dan jenis tanah) untuk memetakan tingkat kerawanan longsor.</li>
      </ul>
    `
  }
};

const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.btn-detail').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-modal');
    const data = materiDetails[key];
    modalContent.innerHTML = `<h3 style="color:#0f4c5c; margin-bottom:8px;">${data.title}</h3>${data.body}`;
    modalOverlay.classList.add('open');
  });
});

modalClose.addEventListener('click', () => modalOverlay.classList.remove('open'));
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.remove('open');
});

// 4. Kuis Evaluasi Geografi Interaktif
const quizData = [
  {
    question: '1. Curah hujan tinggi di wilayah hulu yang gundul menyebabkan banjir bandang di wilayah hilir. Prinsip geografi yang paling tepat untuk mengkaji keterkaitan tersebut adalah...',
    options: ['Prinsip Distribusi', 'Prinsip Interelasi', 'Prinsip Deskripsi', 'Prinsip Korologi'],
    answer: 1,
    explanation: 'Prinsip interelasi menelaah hubungan sebab-akibat antara dua fenomena (penggundulan hulu dan banjir di hilir) dalam satu ruang.'
  },
  {
    question: '2. Untuk menentukan zona rawan tanah longsor menggunakan Sistem Informasi Geografis (SIG), teknik analisis spasial yang menggabungkan parameter lereng, curah hujan, dan jenis tanah disebut...',
    options: ['Buffering', 'Scoring', 'Overlay (Tumpang Susun)', 'Networking'],
    answer: 2,
    explanation: 'Overlay adalah proses menumpangsusunkan beberapa layer peta tematik untuk menghasilkan informasi keruangan baru.'
  },
  {
    question: '3. Penetapan kawasan sempadan sungai sebagai zona larangan mendirikan permukiman dalam dokumen RTRW termasuk bentuk mitigasi bencana...',
    options: ['Struktural', 'Non-Struktural', 'Tanggap Darurat', 'Rehabilitasi'],
    answer: 1,
    explanation: 'Kebijakan tata ruang, regulasi zonasi, dan edukasi merupakan upaya mitigasi non-struktural untuk mengurangi kerentanan.'
  }
];

const quizContainer = document.getElementById('quizContainer');
let userAnswers = new Array(quizData.length).fill(null);

function renderQuiz() {
  let html = '';
  quizData.forEach((item, qIndex) => {
    html += `<div class="quiz-item" id="qItem-${qIndex}">
      <p class="quiz-question">${item.question}</p>`;
    item.options.forEach((opt, oIndex) => {
      html += `<button class="quiz-option" onclick="selectOption(${qIndex}, ${oIndex})">${opt}</button>`;
    });
    html += `<div class="quiz-explanation" id="exp-${qIndex}">${item.explanation}</div></div>`;
  });
  html += `<button class="btn btn-primary" onclick="checkQuiz()">Periksa Jawaban</button>
           <div class="quiz-score" id="quizScore"></div>`;
  quizContainer.innerHTML = html;
}

window.selectOption = function (qIndex, oIndex) {
  userAnswers[qIndex] = oIndex;
  const buttons = document.querySelectorAll(`#qItem-${qIndex} .quiz-option`);
  buttons.forEach((btn, idx) => {
    btn.classList.toggle('selected', idx === oIndex);
  });
};

window.checkQuiz = function () {
  let score = 0;
  quizData.forEach((item, qIndex) => {
    const buttons = document.querySelectorAll(`#qItem-${qIndex} .quiz-option`);
    const exp = document.getElementById(`exp-${qIndex}`);
    exp.style.display = 'block';

    buttons.forEach((btn, idx) => {
      btn.classList.remove('selected');
      if (idx === item.answer) {
        btn.classList.add('correct');
      } else if (userAnswers[qIndex] === idx) {
        btn.classList.add('wrong');
      }
    });

    if (userAnswers[qIndex] === item.answer) score++;
  });

  const finalScore = Math.round((score / quizData.length) * 100);
  const scoreBox = document.getElementById('quizScore');
  scoreBox.style.display = 'block';
  scoreBox.textContent = `Skor Anda: ${finalScore} (${score} dari ${quizData.length} soal benar)`;
};

renderQuiz();
