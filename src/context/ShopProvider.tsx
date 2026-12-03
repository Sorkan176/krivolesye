import ShopContext from "./ShopContext.ts";
import { getGoods } from "../api/goods.ts";
import useAuth from "./useAuth.ts";
import { addFavorite, getFavorites, removeFavorite, syncFavorites } from "../api/favorites.ts";
import { addCartItem, clearCartItems, getCart, removeCartItem, syncCart, updateCartQuantity } from "../api/cart.ts";
import { mergeCarts, mergeFavorites } from "../features/mergeArrays.ts";
import { type ReactNode, useEffect, useState } from 'react';
import type { Good } from "../types/goods.ts";
import type { Cart } from "../types/cart.ts";


export function ShopProvider({ children } : { children: ReactNode }) {
  const { user, loadingAuth } = useAuth();

  const [goods, setGoods] = useState<Good[]>([]);
  const [loadingGoods, setLoadingGoods] = useState<boolean>(true);
  const [goodsError, setGoodsError] = useState<string | null>(null);

  const [cart, setCart] = useState<Cart>([]);
  const [loadingCart, setLoadingCart] = useState<boolean>(true);

  const [favorites, setFavorites] = useState<number[]>([]);
  const [loadingFavorites, setLoadingFavorites] = useState<boolean>(false);
  const [favoritesError, setFavoritesError] = useState<string | null>(null);

  const [theme, setTheme] = useState<string>(() => {
    const currentTheme= localStorage.getItem("theme") ?? "light"
    document.documentElement.dataset.theme = currentTheme
    return currentTheme;
  });


  useEffect(() => {
    async function loadGoods() {
      try {
        setLoadingGoods(true);
        setGoodsError(null);
        setGoods(await getGoods());
      } catch (error) {
        console.error('Failed to load goods:', error);
        setGoodsError(String(error));
      } finally {
        setLoadingGoods(false);
      }
    }

    loadGoods();
  }, []);


  useEffect(() => {
    if (loadingAuth || user) return;

    localStorage.setItem('guest-cart', JSON.stringify(cart));
  }, [cart, user, loadingAuth]);


  useEffect(() => {
    if (loadingAuth || user) return;

    localStorage.setItem('guest-favorites', JSON.stringify(favorites));
  }, [favorites, user, loadingAuth]);


  useEffect(() => {
    if (loadingAuth) return;

    let cancelled = false;

    const syncData = async () => {
      setLoadingCart(true);
      setLoadingFavorites(true);

      try {
        const guestCart = JSON.parse(
          localStorage.getItem('guest-cart') || '[]'
        );

        const guestFavorites = JSON.parse(
          localStorage.getItem('guest-favorites') || '[]'
        );

        if (!user) {
          if (!cancelled) {
            setCart(guestCart);
            setFavorites(guestFavorites);
          }
          return;
        }

        const [userCart = [], userFavorites = []] = await Promise.all([
          getCart(),
          getFavorites(),
        ]);

        const normalizedUserCart = userCart.map((item) => ({
          id: item.good_id,
          quantity: item.quantity,
        }));

        const mergedCart = mergeCarts(
          normalizedUserCart,
          guestCart
        );

        const mergedFavorites = mergeFavorites(
          userFavorites,
          guestFavorites
        );

        await Promise.all([
          syncCart(mergedCart),
          syncFavorites(mergedFavorites),
        ]);

        if (!cancelled) {
          setCart(mergedCart);
          setFavorites(mergedFavorites);

          localStorage.removeItem('guest-cart');
          localStorage.removeItem('guest-favorites');
        }
      } catch (error) {
        console.error('Failed to synchronize shop data:', error);
      } finally {
        if (!cancelled) {
          setLoadingCart(false);
          setLoadingFavorites(false);
        }
      }
    };

    syncData();

    return () => {
      cancelled = true;
    };
  }, [user, loadingAuth]);

  useEffect(() => {
    if (loadingAuth) return;

    if (!user) {
      setCart([]);
      setFavorites([]);
    }
  }, [user, loadingAuth]);

  const addToCart = async (good: Good) => {
    const id = good.id;

    if (user) {
      await addCartItem(id);
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);

      if (existing) {
        return prev.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { id, quantity: 1 }];
    });
  };

  const removeFromCart = async (id: number) => {
    if (user) {
      await removeCartItem(id);
    }

    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const changeQuantity = async (id: number, quantity: number) => {
    if (quantity < 1) {
      await removeFromCart(id);
      return;
    }

    if (user) {
      await updateCartQuantity(id, quantity);
    }

    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = async () => {
    if (cart.length === 0) return;

    if (user) {
      await clearCartItems();
    }

    setCart([]);
  };


  const toggleFavorite = async (goodId: number) => {
    if (loadingFavorites) return;

    setFavoritesError(null);
    const isFavorite = favorites.includes(goodId);

    if (!user) {
      setFavorites((prev) =>
        isFavorite
          ? prev.filter((id) => id !== goodId)
          : [...prev, goodId]
      );
      return;
    }

    try {
      if (isFavorite) {
        await removeFavorite(goodId);
        setFavorites((prev) => prev.filter((id) => id !== goodId));
      } else {
        await addFavorite(goodId);
        setFavorites((prev) => [...prev, goodId]);
      }
    } catch (error) {
      console.error('Failed to update favorites:', error);
      throw error;
    }
  };

  const toggleTheme = ()=> {
    setTheme((current) => {
        current === "light" ? current = "dark" : current = "light";
        document.documentElement.dataset.theme = current;
        localStorage.setItem("theme", current);
        return current;
      }
    );
  }

  return (
    <ShopContext
      value={{
        goods,
        loadingGoods,
        goodsError,
        cart,
        loadingCart,
        addToCart,
        removeFromCart,
        changeQuantity,
        clearCart,
        favorites,
        toggleFavorite,
        loadingFavorites,
        favoritesError,
        theme,
        toggleTheme
      }}
    >
      {children}
    </ShopContext>
  );
}