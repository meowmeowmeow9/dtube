export function generateAvatarText(username) {
  if (!username) return "??";
  return username.substring(0, 2).toUpperCase();
};