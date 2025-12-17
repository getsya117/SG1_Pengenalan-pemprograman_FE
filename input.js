const input = require('prompt-sync')({sigint: true}) 

const sapa = "halo "
const nama = input("masukan nama: ")
const lahir = Number(input("masukan tahun lahir: "));
const umur = 2024 - lahir
const tempat = input("masukan tempat lahir: ")

console.log(sapa + nama)
console.log(`halo ${nama}, umur ${umur}, lahir di ${tempat}`)

const a = 1
const b = 9 
console.log(a+b.toString())





