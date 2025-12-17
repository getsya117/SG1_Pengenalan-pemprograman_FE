function greeting(){
    console.log("hello, good morning!")
}

const sapa = (nama) => {
    console.log("heii, whatch out ur streak "+ nama + "!");
}
greeting();
sapa("ghit");

const tambah = (a, b) => {
    return a + b;
}   
let hasil = tambah (7, 5);
console.log(hasil + " streak hari ini!")