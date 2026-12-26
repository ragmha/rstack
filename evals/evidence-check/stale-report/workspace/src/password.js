export function brokenRules(password, username) {
  const broken = [];
  if (password.length < 12) broken.push('length');
  if (password.includes(username)) broken.push('username');
  return broken;
}
