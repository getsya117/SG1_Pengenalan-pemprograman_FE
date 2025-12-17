const siswa = {
    nama : "ghitsya",
    kelas : "DS-49-02",
    lulus : true
}

//ternal operator
const lulus =siswa.lulus ? "Selamat anda lulus!" : "Maaf, anda tidak lulus.";

console.log("ada seorang siswa bernama " + siswa.nama + ", kelas " + siswa.kelas + ", " + lulus);
console.log(`ada seorang siswa bernama ${siswa.nama}, kelas ${siswa.kelas}, ${lulus}`);