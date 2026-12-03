import { createContext } from 'react';
import type {Cart} from "../types/cart.ts";
import type {Good} from "../types/goods.ts";

type ShopContextType = {
  goods: Good[];
  loadingGoods: boolean;
  goodsError: string | null;
  cart: Cart;
  loadingCart: boolean;
  addToCart: (good: Good) => Promise<void>;
  removeFromCart: (id: number) => Promise<void>;
  changeQuantity: (id: number, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  favorites: number[];
  toggleFavorite: (goodId: number) => Promise<void>
  loadingFavorites: boolean;
  favoritesError: string | null;
  theme: string;
  toggleTheme:  () => void
}

const ShopContext = createContext<ShopContextType | null>(null);

export default ShopContext;