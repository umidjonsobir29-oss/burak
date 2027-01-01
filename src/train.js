// TASK L 
// Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

function reverseSentence(str) {
    let words = str.split(" ");
    let result = "";

    for (let i = 0; i < words.length; i++) {
        let reversed = "";

        for (let j = words[i].length - 1; j >= 0; j--) {
            if (words[i][j] !== "!") {
                reversed += words[i][j];
            }
        }

        result += reversed;

        if (i < words.length - 1) {
            result += " ";
        }
    }

    return result;
}

console.log(reverseSentence("we like coding!"));


// TASK M: 

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

function getSquareNumbers(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];

        let obj = {
            number: num,
            square: num * num
        };

        result.push(obj);
    }

    return result;
}

console.log(getSquareNumbers([1, 2, 3]));

// TASK N:

// Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

// MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

function palindromCheck(str) {
    let word = str.split("");
    let reverse = word.reverse();
    let result = reverse.join("");

    if (str == result) {
        return true;
    } else {
        return false;
    }
}

console.log(palindromCheck("dad")); // true
console.log(palindromCheck("son")); // false



/* Project Standards:
- Logging standards
- Naming standards
  function ,method, variable => CAMEL 
  class => PASCAL 
  folder => KEBAB
  css => SNAKE 
- Error handling 

*/

/* 
Traditional Api
Rest Api 
GraphQl Api
.....
*/

// TASK O:

// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
// Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

// Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
// Qolganlari nested bo'lib yoki type'lari number emas.


function calculateSumOfNumbers(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] === "number") {
            sum += arr[i];
        }
    }

    return sum;
}
const result = calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]);
console.log("result:", result);
// 45


// TASK P:

// Parametr sifatida yagona object qabul qiladigan function yozing.
// Qabul qilingan objectni nested array sifatida convert qilib qaytarsin


function objectToArray(obj) {
    let result = [];

    for (let key in obj) {
        result.push([key, obj[key]]);
    }

    return result;
}

console.log(objectToArray({ a: 10, b: 20 }));


/*
 Traditional FD => BSSR (Admin) => EJS
 Modern FD      => SPA (Users' application) => REACT
 */

//  TASK Q:

// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin.
// Agar qabul qilinayotgan ikkinchi string, objectning
// biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

function hasProperty(obj, str) {
    for (let key in obj) {
        if (key === str) {
            return true;
        }
    }
    return false;
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));


