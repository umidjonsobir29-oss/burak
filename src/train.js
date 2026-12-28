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