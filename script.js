/* =========================================
   HIMASI CONNECT
   JAVASCRIPT, DOM, EVENT HANDLING, JQUERY
========================================= */

// 1. MENGAMBIL ELEMEN HTML MENGGUNAKAN DOM

const registrationForm = document.getElementById("registrationForm");
const memberTable = document.getElementById("memberTable");
const totalAnggota = document.getElementById("totalAnggota");
const emptyMessage = document.getElementById("emptyMessage");
const notification = document.getElementById("notification");


// 2. ARRAY DAN LOCAL STORAGE

let anggota = JSON.parse(localStorage.getItem("dataAnggota")) || [];


// 3. FUNGSI MENYIMPAN DATA

function simpanData() {
    localStorage.setItem("dataAnggota", JSON.stringify(anggota));
}


// 4. FUNGSI MENAMPILKAN NOTIFIKASI

function tampilkanNotifikasi(pesan, jenis) {
    $("#notification")
        .stop(true, true)
        .removeClass("success error")
        .text(pesan)
        .addClass(jenis)
        .fadeIn(300);

    setTimeout(function () {
        $("#notification").fadeOut(500);
    }, 4000);
}


// 5. FUNGSI MENAMPILKAN DATA ANGGOTA

function tampilkanAnggota(data = anggota) {

    memberTable.innerHTML = "";

    // Percabangan untuk memeriksa data kosong
    if (data.length === 0) {
        emptyMessage.textContent = anggota.length === 0
            ? "Belum ada anggota yang terdaftar."
            : "Anggota tidak ditemukan. Coba nama atau NIM lain.";
        emptyMessage.classList.remove("hidden");
    } else {
        emptyMessage.classList.add("hidden");
    }

    // Perulangan untuk menampilkan anggota
    for (let i = 0; i < data.length; i++) {

        // Contoh penggunaan continue
        if (!data[i]) {
            continue;
        }

        const baris = document.createElement("tr");

        const nomor = document.createElement("td");
        nomor.textContent = i + 1;

        const nama = document.createElement("td");
        nama.textContent = data[i].nama;

        const nim = document.createElement("td");
        nim.textContent = data[i].nim;

        const email = document.createElement("td");
        email.textContent = data[i].email;

        const divisi = document.createElement("td");
        divisi.textContent = data[i].divisi;

        const aksi = document.createElement("td");

        const tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";
        tombolHapus.className = "delete-btn";
        tombolHapus.dataset.id = data[i].id;

        aksi.appendChild(tombolHapus);

        baris.appendChild(nomor);
        baris.appendChild(nama);
        baris.appendChild(nim);
        baris.appendChild(email);
        baris.appendChild(divisi);
        baris.appendChild(aksi);

        // Manipulasi DOM menggunakan jQuery append
        $("#memberTable").append(baris);
    }

    // Mengubah jumlah anggota
    totalAnggota.textContent = anggota.length;
}


// 6. FUNGSI VALIDASI FORMULIR

function validasiForm(data) {

    // Memeriksa kolom kosong
    for (let nilai of Object.values(data)) {
        if (String(nilai).trim() === "") {
            return "Semua kolom wajib diisi!";
        }
    }

    // Validasi nama
    if (data.nama.length < 3) {
        return "Nama minimal terdiri dari 3 karakter.";
    }

    if (!/^[a-zA-Z\s'.-]+$/.test(data.nama)) {
        return "Nama hanya boleh berisi huruf, spasi, titik, tanda petik, atau tanda hubung.";
    }

    // Validasi NIM
    if (!/^[0-9]{5,15}$/.test(data.nim)) {
        return "NIM harus terdiri dari 5 sampai 15 angka.";
    }

    // Validasi email
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!polaEmail.test(data.email)) {
        return "Format email tidak valid.";
    }

    // Validasi nomor HP
    if (!/^08[0-9]{8,13}$/.test(data.telepon)) {
        return "Nomor HP harus diawali 08 dan berisi 10-15 angka.";
    }

    // Validasi alasan
    if (data.alasan.length < 10) {
        return "Alasan bergabung minimal 10 karakter.";
    }

    // Memeriksa NIM yang sudah terdaftar
    const nimTerdaftar = anggota.some(function (item) {
        return item.nim === data.nim;
    });

    if (nimTerdaftar) {
        return "NIM tersebut sudah terdaftar!";
    }

    return null;
}


// 7. EVENT HANDLING FORMULIR

registrationForm.addEventListener("submit", function (event) {

    // Mencegah halaman melakukan reload
    event.preventDefault();

    // Mengambil nilai input menggunakan jQuery val()
    const dataBaru = {
        id: Date.now().toString(),
        nama: $("#nama").val().trim(),
        nim: $("#nim").val().trim(),
        email: $("#email").val().trim(),
        telepon: $("#telepon").val().trim(),
        jenisKelamin: $("#jenisKelamin").val(),
        divisi: $("#divisi").val(),
        alasan: $("#alasan").val().trim()
    };

    // Memanggil fungsi validasi
    const kesalahan = validasiForm(dataBaru);

    // Percabangan jika data tidak valid
    if (kesalahan !== null) {
        tampilkanNotifikasi(kesalahan, "error");
        return;
    }

    // Memasukkan data ke dalam array
    anggota.push(dataBaru);

    // Menyimpan data
    simpanData();

    // Memperbarui tampilan
    tampilkanAnggota();

    // Mengosongkan formulir
    registrationForm.reset();

    // Notifikasi keberhasilan
    tampilkanNotifikasi(
        "Pendaftaran berhasil! Data anggota sudah tersimpan.",
        "success"
    );

    // Mengarahkan pengguna ke daftar anggota
    document.getElementById("anggota").scrollIntoView({
        behavior: "smooth"
    });

});


// 8. JQUERY EVENT UNTUK MENGHAPUS DATA
// Menggunakan event on() untuk elemen dinamis

$("#memberTable").on("click", ".delete-btn", function () {

    const idAnggota = $(this).attr("data-id");

    const konfirmasi = confirm(
        "Apakah kamu yakin ingin menghapus anggota ini?"
    );

    if (konfirmasi) {

        // Mencari data yang akan dihapus
        anggota = anggota.filter(function (item) {
            return item.id !== idAnggota;
        });

        simpanData();

        // Menghapus elemen menggunakan jQuery remove()
        $(this).closest("tr").remove();

        // Memperbarui daftar sesuai kata kunci pencarian
        cariAnggota();

        tampilkanNotifikasi(
            "Data anggota berhasil dihapus.",
            "success"
        );
    }

});


// 9. FITUR PENCARIAN ANGGOTA
// Event jQuery click() dan keyup()

function cariAnggota() {

    const kataKunci = $("#searchMember").val().trim().toLowerCase();

    const hasilPencarian = anggota.filter(function (item) {

        return item.nama.toLowerCase().includes(kataKunci) ||
               item.nim.includes(kataKunci);

    });

    tampilkanAnggota(hasilPencarian);

}

// Menampilkan hasil pencarian, walaupun tabel sedang disembunyikan
function tampilkanHasilPencarian() {
    cariAnggota();
    $("#tableWrapper").stop(true, true).slideDown(400);
    $("#toggleTable").text("Sembunyikan Data");
}

// Mencari saat tombol Cari diklik
$("#searchButton").on("click", tampilkanHasilPencarian);

// Mencari saat mengetik, dan membuka tabel saat menekan Enter
$("#searchMember").on("keyup", function (event) {
    if (event.key === "Enter") {
        tampilkanHasilPencarian();
    } else {
        cariAnggota();
    }
});


// 10. EFEK JQUERY UNTUK MENYEMBUNYIKAN TABEL

$("#toggleTable").click(function () {

    $("#tableWrapper").slideToggle(400);

    // Mengubah tulisan tombol menggunakan text()
    if ($(this).text().trim() === "Sembunyikan Data") {
        $(this).text("Tampilkan Data");
    } else {
        $(this).text("Sembunyikan Data");
    }

});


// 11. EVENT MOUSE MENGGUNAKAN JQUERY

$(".activity-card").mouseenter(function () {
    $(this).css("border-color", "#e99a4a");
});

$(".activity-card").mouseleave(function () {
    $(this).css("border-color", "#e8eaf0");
});


// 12. MENU NAVIGASI RESPONSIF

const menuToggle = document.getElementById("menuToggle");

menuToggle.addEventListener("click", function () {

    $("#navMenu").slideToggle(250);

});

// Menutup menu setelah salah satu navigasi diklik
$("#navMenu a").on("click", function () {

    if (window.innerWidth <= 700) {
        $("#navMenu").slideUp(250);
    }

});


// 13. AJAX UNTUK MENGAMBIL DATA JSON

function ambilDataDivisi() {

    $("#ajaxStatus").text("Sedang mengambil data divisi...");

    $.getJSON("anggota.json")

        .done(function (data) {

            const container = $("#divisionContainer");

            container.empty();

            // Perulangan membaca data JSON
            for (let i = 0; i < data.divisi.length; i++) {

                const item = data.divisi[i];

                if (!item.nama || !item.deskripsi) {
                    continue;
                }

                // Membuat elemen dengan DOM
                const kartu = document.createElement("article");
                kartu.className = "division-card";

                const ikon = document.createElement("span");
                ikon.textContent = item.ikon;

                const judul = document.createElement("h3");
                judul.textContent = item.nama;

                const deskripsi = document.createElement("p");
                deskripsi.textContent = item.deskripsi;

                kartu.appendChild(ikon);
                kartu.appendChild(judul);
                kartu.appendChild(deskripsi);

                // Memasukkan kartu menggunakan jQuery append()
                container.append(kartu);
            }

            // Mengubah informasi menggunakan html()
            $("#ajaxStatus").html(
                "<strong>✓ Data divisi berhasil dimuat dari JSON.</strong>"
            );

        })

        .fail(function () {

            $("#ajaxStatus").text(
                "Gagal memuat data. Pastikan file JSON tersedia dan website dijalankan melalui Live Server."
            );

        });

}


// 14. EVENT SAAT DOKUMEN SELESAI DIMUAT

$(document).ready(function () {

    // Menampilkan data dari localStorage
    tampilkanAnggota();

    // Memanggil AJAX
    ambilDataDivisi();

});