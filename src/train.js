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