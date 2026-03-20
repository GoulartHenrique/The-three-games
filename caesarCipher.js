// Get the phrase and the shift amount from command line arguments
const phrase = process.argv[2];
const shift = parseInt(process.argv[3]);

// Validate input: both a phrase and a numeric shift are required
if (!phrase || isNaN(shift)) {
  console.log("Usage: node caesarCipher.js <phrase> <shift>"); // node caesarCipher.js "how are you" 7
  process.exit();
}

/**
 * Encrypts text using the Caesar Cipher algorithm
 * @param {string} text - The message to encrypt
 * @param {number} n - The number of positions to shift each letter
 */
function caesar(text, n) {
  // Normalize the shift to ensure it stays within the 0-25 range (handling negative numbers too)
  const normalizedShift = ((n % 26) + 26) % 26;

  // Convert text to lowercase and process it character by character
  return text
    .toLowerCase()
    .split("")
    .map((char) => {
      const code = char.charCodeAt(0);

      //0-31: Control commands.
      // 32: The space character.
      // 48-57: The digits 0 through 9.
      // 65-90: UPPERCASE letters (A-Z).
      // 97-122: Lowercase letters (a-z).

      // Check if the character is a lowercase letter (a-z: Unicode 97 to 122)
      if (code >= 97 && code <= 122) {
        // Shift the letter and wrap around the alphabet using the modulo operator (%)
        return String.fromCharCode(((code - 97 + normalizedShift) % 26) + 97);
      }

      // If it's a space, number, or symbol, return it unchanged
      return char;
    })
    .join("");
}

// Execute the function and print the encrypted result
console.log(caesar(phrase, shift));
