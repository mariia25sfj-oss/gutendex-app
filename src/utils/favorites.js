export function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

export function addFavorite(book) {
  const current = getFavorites();
  localStorage.setItem("favorites", JSON.stringify([...current, book]));
}

export function removeFavorite(id) {
  const updated = getFavorites().filter((b) => b.id !== id);
  localStorage.setItem("favorites", JSON.stringify(updated));
}