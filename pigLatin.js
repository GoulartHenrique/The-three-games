// Get the input phrase from command line arguments
const input = process.argv[2];

// Check if an input was provided; if not, show a message and stop execution
if (!input) {
  console.log("Please provide a phrase.");
  process.exit();
}

/**
 * Translates a single word into Pig Latin
 * @param {string} word - The word to be translated
 */
function translateWord(word) {
  const vowels = ["a", "e", "i", "o", "u"];
  const lowerWord = word.toLowerCase();

  // Rule 1: If the word starts with a vowel, add "way" to the end
  if (vowels.includes(lowerWord[0])) {
    return lowerWord + "way";
  }

  // Rule 2: If the word starts with two consonants, move them to the end and add "ay"
  if (!vowels.includes(lowerWord[0]) && !vowels.includes(lowerWord[1])) {
    return lowerWord.slice(2) + lowerWord.slice(0, 2) + "ay";
  }

  // Rule 3: If the word starts with one consonant, move it to the end and add "ay"
  return lowerWord.slice(1) + lowerWord[0] + "ay";
}

// Split the input into words, translate each one, and join them back into a sentence
const translation = input.split(" ").map(translateWord).join(" ");

// Output the final translated phrase
console.log(translation);
