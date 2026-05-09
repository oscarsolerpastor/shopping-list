export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};

export const filterSuggestions = (
  products: { name: string; category: string }[],
  query: string
): { name: string; category: string }[] => {
  if (!query.trim()) return [];

  const lowerQuery = query.toLowerCase();
  return products
    .filter((product) => product.name.toLowerCase().includes(lowerQuery))
    .slice(0, 5);
};