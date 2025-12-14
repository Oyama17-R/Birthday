// GANTI NAMA PACAR DI SINI
const namaPacar = "Nur Aulia Putri";

const messages = [
  `Selamat ulang tahun ${namaPacar} aku yang cantik ❤️🎂`,
  `Maaf kalau aku belum selalu sempurna 😔`,
  `Terima kasih sudah hadir di hidupku 💕`,
  `Semoga semua doa kamu dikabulkan ✨`,
  `Aku bangga punya kamu 🥰`,
  `Aku sayang kamu selamanya 💖`
];

let index = 0;

// Set nama
const namaSpan = document.getElementById("nama");
const namaBesar = document.getElementById("namaBesar");
namaSpan.textContent = namaPacar;
namaBesar.textContent = namaPacar + " ❤️";

function showMessage() {
  const messageElement = document.getElementById("message");
  messageElement.textContent = messages[index];
  index = (index + 1) % messages.length;
}

function moveBox() {
  const box = document.getElementById("questionBox");
  const x = Math.random() * 80;
  const y = Math.random() * 80;

  box.style.left = x + "%";
  box.style.top = y + "%";
}

function goToMain() {
  document.getElementById("questionBox").style.display = "none";
  document.getElementById("mainPage").classList.remove("hidden");
  document.getElementById("bgm").play();
  startHearts();
}

// Love jatuh
function startHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }, 300);
}

function goToMain() {
  const questionBox = document.getElementById("questionBox");
  const mainPage = document.getElementById("mainPage");
  const bgm = document.getElementById("bgm");

  if (questionBox) {
    questionBox.style.display = "none";
  }

  if (mainPage) {
    mainPage.classList.remove("hidden");
  }

  if (bgm) {
    bgm.play();
  }

  startHearts();
}
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeText(text, container) {
  const p = document.createElement("p");
  container.appendChild(p);

  for (let i = 0; i < text.length; i++) {
    p.textContent += text.charAt(i);
    await sleep(50); // kecepatan mengetik
  }
}

async function showAllMessages() {
  const container = document.getElementById("message");
  const btn = document.getElementById("messageBtn");

  btn.disabled = true;
  btn.textContent = "💖";

  container.innerHTML = "";

  for (let i = 0; i < messages.length; i++) {
    await typeText(messages[i], container);
    await sleep(700); // jeda antar pesan
  }

  document.getElementById("nextBtn").classList.remove("hidden");
}

function startHearts() {
  setInterval(() => {
    // ❤️ LOVE
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }, 300);

  setInterval(() => {
    // 🎂 KUE ULTAH
    const cake = document.createElement("div");
    cake.className = "cake";
    cake.textContent = "🎂";
    cake.style.left = Math.random() * 100 + "vw";
    cake.style.animationDuration = 3 + Math.random() * 3 + "s";
    document.body.appendChild(cake);

    setTimeout(() => {
      cake.remove();
    }, 6000);
  }, 700);
}

const photos = [
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg"
];

let photoIndex = 0;
const photoElement = document.getElementById("photoSlide");

setInterval(() => {
  photoElement.classList.add("fade-out");

  setTimeout(() => {
    photoIndex = (photoIndex + 1) % photos.length;
    photoElement.src = photos[photoIndex];
    photoElement.classList.remove("fade-out");
    photoElement.classList.add("fade-in");
  }, 1000);
}, 4000); // ganti foto tiap 4 detik

```javascript
const messages = [
  "Selamat ulang tahun ya sayangku ❤️🎂",
  "Maaf kalau aku kadang bikin kamu kesel 😔",
  "Terima kasih sudah selalu ada buat aku 💕",
  "Semoga semua harapan kamu tercapai ✨",
  "Aku bangga punya kamu 🥰",
  "Aku sayang kamu selamanya 💖"
];

let index = 0;

function showMessage() {
  const messageElement = document.getElementById("message");
  messageElement.textContent = messages[index];
  index = (index + 1) % messages.length;
}

function moveBox() {
  const box = document.getElementById("questionBox");
  const x = Math.random() * 80;
  const y = Math.random() * 80;

  box.style.left = x + "%";
  box.style.top = y + "%";
}

function goToMain() {
  document.getElementById("questionBox").style.display = "none";
  document.getElementById("mainPage").classList.remove("hidden");
}```;