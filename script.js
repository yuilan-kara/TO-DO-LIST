const input = document.querySelector("#input-tugas");
const btnTambah = document.querySelector("#btn-tambah");
const pesanError = document.querySelector("#pesan-error");
const daftar = document.querySelector("#daftar");
const statusSelesai = document.querySelector("#status-selesai");

const tersimpan = JSON.parse(localStorage.getItem("tugas")) || [];
const daftarTugas = tersimpan;

function updateStatus() {
  const total = daftar.children.length;
  const selesai = daftar.querySelectorAll(".selesai").length;

  if (total === 0) {
    statusSelesai.textContent = "";
  } else {
    statusSelesai.textContent = `${selesai} dari ${total} tugas selesai`;
  }
}

tersimpan.forEach((teks) => {
  const item = document.createElement("li");
  item.textContent = teks;
item.addEventListener("click", () => {
  item.classList.toggle("selesai");
  updateStatus();
});

  const btnHapus = document.createElement("button");
  btnHapus.type = "button";
  btnHapus.className = "tombol-hapus"
  btnHapus.textContent = "Hapus";
  btnHapus.addEventListener("click", () => {
    item.remove();
    const index = daftarTugas.indexOf(teks);
    if (index > -1) daftarTugas.splice(index, 1);
    localStorage.setItem("tugas", JSON.stringify(daftarTugas));
  });

  item.appendChild(btnHapus);
  daftar.appendChild(item);
});

btnTambah.addEventListener("click", (e) => {
  e.preventDefault();
  const teks = input.value.trim();
  if (teks === "") {
    pesanError.textContent = "Tugas tidak boleh kosong!";
    return;
  }
  pesanError.textContent = "";
  const item = document.createElement("li");
  item.textContent = teks;
item.addEventListener("click", () => {
  item.classList.toggle("selesai");
  updateStatus();
});

  const btnHapus = document.createElement("button");
  btnHapus.textContent = "Hapus";
  btnHapus.addEventListener("click", () => {
    item.remove();
    const index = daftarTugas.indexOf(teks);
    if (index > -1) daftarTugas.splice(index, 1);
    localStorage.setItem("tugas", JSON.stringify(daftarTugas));
    updateStatus(); 
  });

  item.appendChild(btnHapus);
  daftar.appendChild(item);

    daftarTugas.push(teks);
  localStorage.setItem("tugas", JSON.stringify(daftarTugas));
  input.value = "";
  updateStatus();
});

updateStatus(); 