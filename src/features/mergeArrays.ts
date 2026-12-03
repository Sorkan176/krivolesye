import type {Cart} from "../types/cart.ts";

export function mergeCarts(userCart: Cart, guestCart: Cart) {
  const merged = new Map<number, number>();

  [...userCart, ...guestCart].forEach(({ id, quantity }) => {
    merged.set(
      id,
      (merged.get(id) ?? 0) + quantity
    );
  });

  return Array.from(merged, ([id, quantity]) => ({
    id,
    quantity,
  }));
}

export  function mergeFavorites(userFavorites: number[], guestFavorites: number[]) {
  return [...new Set([...userFavorites, ...guestFavorites])];
}