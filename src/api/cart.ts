import { supabase } from '../lib/supabase';
import type {Cart} from "../types/cart.ts";

export async function getCart() {
  const { data, error } = await supabase
    .from('cart_items')
    .select('good_id, quantity');

  if (error) throw error;

  return data;
}

export async function addCartItem(goodId: number): Promise<void> {
  const { data: existingItem, error: selectError } = await supabase
    .from('cart_items')
    .select('quantity')
    .eq('good_id', goodId)
    .maybeSingle();

  if (selectError) throw selectError;

  const quantity = (existingItem?.quantity ?? 0) + 1;

  const { error } = await supabase
    .from('cart_items')
    .upsert(
      { good_id: goodId, quantity },
      { onConflict: 'user_id,good_id' }
    );

  if (error) throw error;
}

export async function updateCartQuantity(goodId: number, quantity: number): Promise<void> {
  const { error } = await supabase
    .from('cart_items')
    .update({ quantity })
    .eq('good_id', goodId);

  if (error) throw error;
}

export async function removeCartItem(goodId: number): Promise<void> {
  const { error } = await supabase
    .from('cart_items')
    .delete()
    .eq('good_id', goodId);

  if (error) throw error;
}

export async function clearCartItems(): Promise<void> {
  const { error } = await supabase
    .from('cart_items')
    .delete()
    .neq('good_id', -1);

  if (error) throw error;
}

export async function syncCart(cart: Cart): Promise<void> {
  if (cart.length === 0) return;

  const items = cart.map((item) => ({
    good_id: item.id,
    quantity: item.quantity,
  }));

  const { error } = await supabase
    .from('cart_items')
    .upsert(items, {
      onConflict: 'user_id,good_id',
      ignoreDuplicates: true,
    });

  if (error) throw error;
}