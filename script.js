function palindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}

palindrome("eye");
console.log(palindrome("eye"));
console.log(palindrome("A man, a plan, a canal. Panama"));
console.log(palindrome("nope"));
console.log(palindrome("My age is 0, 0 si ega ym."));