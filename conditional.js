const input = require('prompt-sync')({sigint: true}) 

const nilai = Number(input("masukan nilai: "))

if(nilai <= 70){
    console.log("nilai anda D")
} else if(nilai >70 && nilai <= 80){
    console.log("nilai anda C")
} else if(nilai >80 && nilai <= 90){
     console.log("nilai anda B")
} else if(nilai >90 && nilai <= 100){
    console.log("nilai anda A")
}