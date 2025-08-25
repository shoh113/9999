

 let arr = [
];

let newArr = [];

for (let i = 2; i < arr.length; i++) {
  newArr.push(arr[i] + "jon");
}

console.log(newArr);


let sonlar = [2,4,9,10,45,67,8,90];

console.log(sonlar, "boshlangich sonlar ")

let juftsonlar = []


for (let i = 0; i < sonlar.length; i++) {
    if(sonlar[i] % 2 === 0 ){
     juftsonlar.push(sonlar[i]);
    }
}

console.log(juftsonlar, "juft sonlar")