export const reviews = [1, 2, 3, 4, 5].map((i) => ({
  id: i,
  name: "[Name]",
  meta: "[Country] · [Course]",
  rating: 5,
  text: `[Student comment ${i}: paste a review here]`,
}));