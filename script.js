/**
 * script.js
 * JavaScript HTML DOM Manipulation
 * Modul Praktikum 10 - Web Design & Development UMY
 */

function kirimData() {
    // Mencegah reloading halaman jika dipicu dari aksi form submit
    if (window.event) {
        window.event.preventDefault();
    }
    
    // Mengakses elemen HTML menggunakan DOM API
    var name = document.getElementById("nama").value.trim();
    var nim = document.getElementById("nim").value.trim();
    var peminatanEl = document.querySelector("input[name=peminatan]:checked");
    var Alamat = document.getElementById("alamat").value.trim();
    var angkatan = document.getElementById("angkatan").value;
    var tanggal = document.getElementById("tanggal").value;
    
    // Validasi sederhana untuk memastikan semua field telah diisi
    if (name === "" || nim === "" || !peminatanEl || Alamat === "" || angkatan === "" || tanggal === "") {
        alert("Mohon lengkapi seluruh formulir terlebih dahulu!");
        return;
    }
    
    var peminatan = peminatanEl.value;
    
    // 1. Menampilkan data menggunakan Alert Dialog sesuai spesifikasi tugas
    alert(
        "Nama : " + name +
        "\nNIM : " + nim +
        "\nPeminatan : " + peminatan +
        "\nAlamat : " + Alamat +
        "\nAngkatan : " + angkatan +
        "\nTanggal : " + tanggal
    );
    
    // 2. Fitur Premium: Update Data Live Preview ke dalam DOM
    document.getElementById("res-nama").innerText = name;
    document.getElementById("res-nim").innerText = nim;
    document.getElementById("res-peminatan").innerText = peminatan;
    document.getElementById("res-alamat").innerText = Alamat;
    document.getElementById("res-angkatan").innerText = angkatan;
    
    // Format tanggal ke format lokal Indonesia (DD/MM/YYYY) untuk tampilan preview yang cantik
    var dateParts = tanggal.split("-");
    var formattedDate = tanggal;
    if (dateParts.length === 3) {
        formattedDate = dateParts[2] + "-" + dateParts[1] + "-" + dateParts[0];
    }
    document.getElementById("res-tanggal").innerText = formattedDate;
    
    // Sembunyikan Form Card dan Tampilkan Summary Card dengan transisi mulus
    var formCard = document.getElementById("formCard");
    var summaryCard = document.getElementById("summaryCard");
    
    if (formCard && summaryCard) {
        formCard.style.display = "none";
        summaryCard.style.display = "block";
        
        // Scroll halus ke atas agar pas di viewport handphone/layar kecil
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function resetForm() {
    // Reset seluruh input form
    var form = document.getElementById("peminatanForm");
    if (form) {
        form.reset();
    }
    
    // Reset character counter text
    var charCounter = document.getElementById("charCounter");
    if (charCounter) {
        charCounter.innerText = "0 / 150 Karakter";
        charCounter.style.color = "";
    }
    
    // Kembalikan tampilan ke Form Card
    var formCard = document.getElementById("formCard");
    var summaryCard = document.getElementById("summaryCard");
    
    if (formCard && summaryCard) {
        formCard.style.display = "block";
        summaryCard.style.display = "none";
        
        // Scroll halus ke atas
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Listener untuk update character counter secara real-time (DOM event manipulation)
document.addEventListener("DOMContentLoaded", function() {
    var alamatInput = document.getElementById("alamat");
    var charCounter = document.getElementById("charCounter");
    
    if (alamatInput && charCounter) {
        alamatInput.addEventListener("input", function() {
            var currentLength = alamatInput.value.length;
            charCounter.innerText = currentLength + " / 150 Karakter";
            
            // Memberikan warna merah neon jika karakter mendekati batas maksimum
            if (currentLength >= 130) {
                charCounter.style.color = "#ff5555";
                charCounter.style.textShadow = "0 0 8px rgba(255, 85, 85, 0.6)";
            } else {
                charCounter.style.color = "";
                charCounter.style.textShadow = "";
            }
        });
    }
});
