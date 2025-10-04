// index.js
const readlineSync = require('readline-sync');

function isValidPassword(password) {
  // Requirement: at least 8 characters
  if (password.length < 8) return false;

  let hasUppercase = false;
  let hasDigit = false;

  // Iterate over each character to check uppercase and digit requirements
  for (let i = 0; i < password.length; i++) {
    const ch = password[i];
    // Check for uppercase A-Z (ASCII)
    if (ch >= 'A' && ch <= 'Z') {
      hasUppercase = true;
    }
    // Check for digit 0-9
    if (ch >= '0' && ch <= '9') {
      hasDigit = true;
    }
    // early exit if both found
    if (hasUppercase && hasDigit) break;
  }

  return hasUppercase && hasDigit;
}

let password;
do {
  password = readlineSync.question('Enter a password: ');
  if (!isValidPassword(password)) {
    console.log('Password does not meet the requirements. Please try again.');
  }
} while (!isValidPassword(password));

console.log('Success! Your password meets all the requirements.');