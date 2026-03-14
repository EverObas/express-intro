function toTitleCase(text) {

    let words = text.split(" ");
    let result = "";

    for (let i = 0; i < words.length; i++) {

        let word = words[i];
        let firstLetter = word[0].toUpperCase();
        let rest = word.slice(1);

        result += firstLetter + rest + " ";
    }
    return result;
}
console.log(toTitleCase("hello world"));



function countVowels(text) {

  let count = 0;

  for (let i = 0; i < text.length; i++) {

    let letter = text[i].toLowerCase();

    if (
      letter === "a" ||
      letter === "e" ||
      letter === "i" ||
      letter === "o" ||
      letter === "u"
    ) {
      count++;
    }

  }

  return count;
}

console.log(countVowels("javascript"));

function reverseString(text) {

  let reversed = "";

  for (let i = text.length - 1; i >= 0; i--) {

    reversed = reversed + text[i];

  }

  return reversed;
}

console.log(reverseString("hello"));