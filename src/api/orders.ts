import { supabase } from '../lib/supabase';
import type {Cart} from "../types/cart.ts";
import type {Order, ServerOrder} from "../types/orders.ts";


export async function createOrder(cart: Cart): Promise<void> {
  const items = cart.map((item) => ({
    good_id: item.id,
    quantity: item.quantity,
  }));

  const { error } = await supabase.rpc('create_order', {
    p_items: items,
  });

  if (error) throw error;

  return;
}


export async function getOrders(): Promise<Order[] | null> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id,
      status,
      total,
      created_at,
      order_items (
        id,
        good_id,
        title,
        price,
        quantity,
        image_path
      )
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;

  if (data) return adaptOrders(data);

  return null;
}

export function adaptOrders(orders: ServerOrder[]): Order[] {
  return orders.map((order) => ({
    ...order,

    order_items: order.order_items.map((item) => {
      const { data } = supabase.storage
        .from('goods')
        .getPublicUrl(item.image_path);

      let image = data.publicUrl;

      return {
        ...item,
        image,
      };
    }),
  }));
}