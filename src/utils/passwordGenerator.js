export function generatePassword(length, options) {
  const { upper, lower, numbers, symbols } = options;
  if (!upper && !lower && !numbers && !symbols) {
    return '';
  }

  const charSets = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-=',
  };

  let chars = '';
  if (upper) chars += charSets.upper;
  if (lower) chars += charSets.lower;
  if (numbers) chars += charSets.numbers;
  if (symbols) chars += charSets.symbols;

  let password = '';
  // Ensure at least one of each selected type is included
  const guaranteedChars = [];
  if (upper) guaranteedChars.push(charSets.upper[Math.floor(Math.random() * charSets.upper.length)]);
  if (lower) guaranteedChars.push(charSets.lower[Math.floor(Math.random() * charSets.lower.length)]);
  if (numbers) guaranteedChars.push(charSets.numbers[Math.floor(Math.random() * charSets.numbers.length)]);
  if (symbols) guaranteedChars.push(charSets.symbols[Math.floor(Math.random() * charSets.symbols.length)]);

  for (let i = 0; i < length - guaranteedChars.length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  // Combine and shuffle
  password = password + guaranteedChars.join('');
  return password.split('').sort(() => 0.5 - Math.random()).join('');
}
