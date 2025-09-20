// Soal 1 --> getElementById
let paragraf = document.getElementById("p1");
paragraf.innerText = "Halo DOM!";

// Soal 2 --> getElementsByClassName
let semuaParagraf = document.getElementsByClassName("paragraf");

for (let p of semuaParagraf) {
  p.style.color = "blue";
}

// Soal 3 --> getElementsByTagName
let list = document.querySelectorAll("#list3 li");
for (let i = 0; i < list.length; i++) {
  list[i].innerText += " - item";
}

// Soal 4 --> querySelector
document.querySelector("#foto").src = "CLI.png";

// Soal 5 --> querySelectorAll + forEach
let teks = document.querySelectorAll(".teks");
teks.forEach((teks, i) => {
  teks.innerText = `Teks ke-${i + 1}`;
});

// Soal 6 --> innerText
let p = document.getElementById("ubahTeks");
p.innerText = "Akhir";

// Soal 7 --> innerHTML
let belajar = document.getElementById("belajar");
belajar.innerHTML = "<strong>Belajar DOM</strong>";

// Soal 8 --> innerText ke dalam div kosong
let div = document.getElementById("kosong");
div.innerText = "Isi baru dari JS";

// Soal 9 --> sembunyikan paragraf
let sembunyi = document.getElementById("Sembunyi");
sembunyi.style.display = "none";

// Soal 10 --> paragraf muncul
let tampil = document.getElementById("muncul");
tampil.style.display = "block";

// Soal 11 --> ubah warna
let ubahWarna = document.querySelectorAll(".warna");
let warna = ["red", "green", "blue"];

ubahWarna.forEach((w, i) => {
  w.style.color = warna[i];
});

// Soal 12 --> mengatur warna dan ukuran box
let box = document.getElementById("box");
box.style.width = "200px";
box.style.height = "200px";
box.style.background = "yellow";

// Soal 13 --> membuat link dan mengubah href
let link = document.getElementById("link");
link.setAttribute("href", "https://google.com");
link.setAttribute("target", "_blank");

// Soal 14 --> ubah jadi huruf kapital
let kapitalParagraf = document.querySelectorAll(".kapital");

kapitalParagraf.forEach((p) => {
  p.innerText = p.innerText.toUpperCase();
});

// Soal 15 --> classList.add
let judul = document.getElementById("judul");
judul.classList.add("highlight");

// Soal 16 --> buat warna selang-seling
let items = document.querySelectorAll(".item");

items.forEach((li, i) => {
  if (i % 2 === 0) {
    li.style.color = "red";
  } else {
    li.style.color = "blue";
  }
});

// Soal 17 --> ganti src jadi placeholder
let gambar = document.querySelectorAll(".jpg");

gambar.forEach((img) => {
  img.src = "https://via.placeholder.com/120";
});

// Soal 18 --> tambah style di tulisan hello
const pHello = document.getElementById("teks");

pHello.style.color = "white";
pHello.style.background = "black";
pHello.style.fontSize = "30px";

// Soal 19 --> ambil data dari API
const pSurat = document.getElementById("surat");

fetch("https://equran.id/api/v2/surat/1")
  .then((res) => res.json())
  .then((data) => {
    pSurat.innerText = data.data.namaLatin;
  })
  .catch((err) => {
    console.error("Error:", err);
    pSurat.innerText = "Gagal mengambil data";
  });

// Soal 20 --> mengambil daftar nama surat di API
const ul = document.getElementById("daftar-surat");

fetch("https://equran.id/api/v2/surat")
  .then((res) => res.json())
  .then((data) => {
    data.data.slice(0, 5).forEach((surat) => {
      const li = document.createElement("li");
      li.innerText = surat.namaLatin;
      ul.appendChild(li);
    });
  })
  .catch((err) => {
    console.error("Error:", err);
    ul.innerHTML = "<li>Gagal mengambil data</li>";
  });
